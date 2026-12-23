import { useEffect, useRef, useState } from "react";
import type { Price } from "@/config/pricing";
import { startCheckout } from "@/server/account.functions";
import { visitorPrice } from "@/utils/account";
import { APP_NAME } from "@/config/brand";
import { track } from "@/utils/analytics";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SignInTrigger, clerkEnabled } from "./AuthButton";
import { tx, useT } from "@/i18n";

/** Loads Razorpay's checkout script the first time it is needed (browser only). */
function loadRazorpayCheckout(): Promise<any> {
  const existing = (window as any).Razorpay;
  if (existing) return Promise.resolve(existing);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve((window as any).Razorpay);
    script.onerror = () =>
      reject(new Error(tx("Couldn't load the payment window. Check your connection and try again.")));
    document.body.appendChild(script);
  });
}

interface Props {
  open: boolean;
  onClose: () => void;
  userId?: string;
  /** The signed-in user is already on Premium. */
  isPremium: boolean;
  /** Re-reads the user's plan and resolves true once it is Premium. */
  onVerify: () => Promise<boolean>;
}

/**
 * idle      the offer
 * starting  creating the order
 * paying    Razorpay's window is open (this dialog steps aside so it cannot block it)
 * verifying payment made, waiting for the plan to switch
 * active    Premium is on
 * delayed   payment made, but the plan had not switched when we stopped waiting
 */
type Stage = "idle" | "starting" | "paying" | "verifying" | "active" | "delayed";

const VERIFY_ATTEMPTS = 10;
const VERIFY_INTERVAL_MS = 2000;

export function PremiumModal({ open, onClose, userId, isPremium, onVerify }: Props) {
  const t = useT();
  const [stage, setStage] = useState<Stage>("idle");
  const [error, setError] = useState<string | null>(null);
  const [price, setPrice] = useState<Price | null>(null);
  const aliveRef = useRef(true);
  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (open && !price) visitorPrice().then(setPrice, () => {});
  }, [open, price]);

  // Counted once each time the offer opens, not for people already on Premium.
  useEffect(() => {
    if (open && !isPremium) track("upgrade_viewed", { signed_in: userId ? "yes" : "no" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = () => {
    onClose();
    // A finished or failed attempt should not greet the user next time.
    if (stage !== "paying" && stage !== "verifying") {
      setStage("idle");
      setError(null);
    }
  };

  const verify = async () => {
    setStage("verifying");
    // Each check makes the server ask Razorpay whether the order is paid.
    for (let i = 0; i < VERIFY_ATTEMPTS; i++) {
      await new Promise((r) => setTimeout(r, VERIFY_INTERVAL_MS));
      if (!aliveRef.current) return;
      if (await onVerify().catch(() => false)) {
        track("premium_activated");
        if (aliveRef.current) setStage("active");
        return;
      }
    }
    track("premium_activation_delayed");
    if (aliveRef.current) setStage("delayed");
  };

  const handlePayment = async () => {
    if (!userId) return;
    track("checkout_started");
    setStage("starting");
    setError(null);
    try {
      // 1. Create the order. The server sets the price.
      const order = await startCheckout();
      const Checkout = await loadRazorpayCheckout();
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_mock_key",
        amount: order.amount,
        currency: order.currency as any,
        name: t("{app} Premium", { app: APP_NAME }),
        description: t("30 Days Unlimited Access"),
        order_id: order.orderId,
        handler: () => {
          // Razorpay amounts are in the smallest unit (paise).
          track("payment_completed", { amount: order.amount / 100, currency: order.currency });
          void verify();
        },
        modal: {
          // Closed without paying: bring the offer back.
          ondismiss: () => {
            track("checkout_dismissed");
            if (aliveRef.current) setStage((s) => (s === "paying" ? "idle" : s));
          },
        },
        theme: { color: "#2447D8" },
      };
      // 2. Open Razorpay Checkout
      setStage("paying");
      new Checkout(options).open();
    } catch (err: any) {
      console.error("[PremiumModal] Payment error:", err);
      track("checkout_failed");
      setError(err?.message || tx("Failed to initialize payment. Please try again."));
      setStage("idle");
    }
  };

  const showActive = stage === "active" || (isPremium && stage === "idle");
  const needsSignIn = !userId;

  return (
    <Dialog open={open && stage !== "paying"} onOpenChange={(next) => !next && close()}>
      <DialogContent className="max-w-lg p-0 gap-0 overflow-hidden bg-card border-border rounded-2xl sm:rounded-2xl">
        <div className="h-20 bg-primary flex items-center justify-center p-6">
          <DialogTitle className="text-primary-foreground text-2xl font-semibold tracking-tight">
            {t("Premium")}
          </DialogTitle>
        </div>

        {showActive ? (
          <div className="p-8 space-y-5 text-center">
            <div
              className="mx-auto w-12 h-12 rounded-full flex items-center justify-center text-xl"
              style={{
                background: "color-mix(in oklab, var(--color-success) 18%, transparent)",
                color: "var(--color-success)",
              }}
              aria-hidden="true"
            >
              ✓
            </div>
            <DialogDescription className="text-warm text-lg">
              {stage === "active" ? t("Payment received. Premium is on.") : t("You're on Premium.")}
            </DialogDescription>
            <p className="text-sm text-warm-muted">
              {t("No daily limit for 30 days from your payment. It does not renew automatically.")}
            </p>
            <button onClick={close} className={primaryBtn}>
              {t("Back to practice")}
            </button>
          </div>
        ) : stage === "verifying" ? (
          <div className="p-10 text-center space-y-4" role="status">
            <div className="mx-auto w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <DialogDescription className="text-warm">
              {t("Payment received. Switching on Premium…")}
            </DialogDescription>
            <p className="text-xs text-warm-muted">{t("This usually takes a few seconds.")}</p>
          </div>
        ) : stage === "delayed" ? (
          <div className="p-8 space-y-5 text-center">
            <DialogDescription className="text-warm text-lg">
              {t("Payment received, but Premium isn't showing yet.")}
            </DialogDescription>
            <p className="text-sm text-warm-muted">
              {t("It can take a minute to reach your account. You have not been charged twice. Check again, or reload the page in a moment.")}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button onClick={() => void verify()} className={primaryBtn}>
                {t("Check again")}
              </button>
              <button onClick={close} className={quietBtn}>
                {t("Close")}
              </button>
            </div>
          </div>
        ) : (
          <div className="p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-warm">
                {price?.label ?? "…"} <span className="text-sm font-normal text-warm-muted">{t("/ 30 Days")}</span>
              </div>
              <DialogDescription className="text-sm text-warm-muted">
                {t("One-time payment. No automatic renewal.")}
              </DialogDescription>
            </div>

            <div className="space-y-4 border-t border-b border-border py-6">
              <FeatureItem
                title={t("No daily limit")}
                description={t("The free plan covers about three full mock interviews a day. Premium removes the daily cap.")}
              />
              <FeatureItem
                title={t("Every practice mode")}
                description={t("Mock interviews, everyday conversation, technical walkthroughs, pitches and drills.")}
              />
              <FeatureItem
                title={t("No API key needed")}
                description={t("Or stay on the free plan without limits by adding your own API key in Settings.")}
              />
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-destructive/20 border border-destructive/30 text-destructive text-sm text-center"
              >
                {t(error)}
              </div>
            )}

            <div className="pt-2">
              {needsSignIn ? (
                <>
                  <p className="text-sm text-warm-muted text-center mb-3">
                    {clerkEnabled
                      ? t("Sign in first, so Premium is attached to your account.")
                      : t("Accounts are not set up on this site, so Premium cannot be bought here.")}
                  </p>
                  <SignInTrigger onBeforeOpen={onClose} className={`w-full ${primaryBtn}`}>
                    {t("Sign in to upgrade")}
                  </SignInTrigger>
                </>
              ) : (
                <button
                  onClick={handlePayment}
                  disabled={stage === "starting" || !price}
                  className={`w-full ${primaryBtn} py-4 text-lg disabled:opacity-50`}
                >
                  {stage === "starting" ? t("Opening secure payment…") : t("Upgrade now for {price}", { price: price?.label ?? "…" })}
                </button>
              )}
              <p className="text-center mt-3 text-xs text-warm-muted">
                {t("Payments are processed by Razorpay")}
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

const primaryBtn =
  "px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition";
const quietBtn = "px-6 py-3 rounded-xl text-warm-muted hover:text-warm transition";

function FeatureItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex gap-3">
      <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">
        ✓
      </div>
      <div className="space-y-0.5">
        <div className="text-sm font-medium text-warm">{title}</div>
        <div className="text-xs text-warm-muted leading-relaxed">{description}</div>
      </div>
    </div>
  );
}
