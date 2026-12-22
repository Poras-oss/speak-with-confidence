import { SignedIn, SignedOut, SignInButton, UserButton, useClerk } from "@clerk/clerk-react";
import { useEffect, useState, type ReactNode } from "react";
import { useT } from "@/i18n";

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;
/** False when no Clerk key is configured; the app then runs without accounts. */
export const clerkEnabled = !!CLERK_KEY && !CLERK_KEY.includes("REPLACE_ME");

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/**
 * Renders Clerk auth controls when Clerk is configured.
 * Returns null gracefully if no key is set, so the app stays usable.
 */
export function AuthButton() {
  const t = useT();
  const mounted = useMounted();
  if (!clerkEnabled || !mounted) return null;

  return (
    <>
      <SignedOut>
        <SignInButton mode="modal">
          <button className="text-xs text-warm-muted hover:text-warm transition px-3 py-1.5 rounded-lg hover:bg-accent/40">
            {t("Sign in")}
          </button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <div className="ml-1 flex items-center">
          <UserButton
            appearance={{
              elements: { avatarBox: "h-7 w-7" },
            }}
          />
        </div>
      </SignedIn>
    </>
  );
}

/** Shows its children only to visitors who could sign in but have not. */
export function GuestOnly({ children }: { children: ReactNode }) {
  const mounted = useMounted();
  if (!clerkEnabled || !mounted) return null;
  return <SignedOut>{children}</SignedOut>;
}

function SignInTriggerInner({
  children,
  className,
  onBeforeOpen,
}: {
  children: ReactNode;
  className?: string;
  onBeforeOpen?: () => void;
}) {
  const clerk = useClerk();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        // Close whatever dialog this sits in first, so it cannot block the sign-in window.
        onBeforeOpen?.();
        // Come back to the same page (and the same report) after signing in.
        clerk.openSignIn({ forceRedirectUrl: window.location.href });
      }}
    >
      {children}
    </button>
  );
}

/** A button that opens the sign-in window. Renders nothing when accounts are not configured. */
export function SignInTrigger(props: {
  children: ReactNode;
  className?: string;
  onBeforeOpen?: () => void;
}) {
  if (!clerkEnabled) return null;
  return <SignInTriggerInner {...props} />;
}
