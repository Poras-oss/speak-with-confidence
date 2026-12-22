// A microphone check for the briefing screen: asks for access before the session
// starts, lets the user see their own voice move the orb, and explains what to do
// when access is blocked.
import { useCallback, useEffect, useRef, useState } from "react";
import { VoiceOrb } from "./VoiceOrb";
import { useT } from "@/i18n";

type Status = "idle" | "asking" | "ok" | "blocked" | "missing" | "busy" | "error";

const HEARD_LEVEL = 0.08;

export function isMicBlockedMessage(message: string | null | undefined) {
  return !!message && /blocked|denied|not allowed/i.test(message);
}

/** A microphone error with the steps to fix it, for use wherever a session fails to start. */
export function MicHelp({ message, className = "" }: { message: string; className?: string }) {
  const t = useT();
  return (
    <div
      role="alert"
      className={`text-left bg-card border border-destructive/40 rounded-xl p-4 ${className}`}
    >
      <p className="text-sm text-destructive">{message}</p>
      {isMicBlockedMessage(message) && (
        <ol className="mt-2 space-y-1 text-xs text-warm-muted list-decimal list-inside">
          <li>{t("Click the lock or microphone icon in your browser's address bar.")}</li>
          <li>{t("Set Microphone to Allow for this site.")}</li>
          <li>{t("Come back here and try again. You may need to reload the page.")}</li>
        </ol>
      )}
    </div>
  );
}

export function MicCheck() {
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");
  const levelRef = useRef(0);
  const getLevel = useCallback(() => levelRef.current, []);
  const [heard, setHeard] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const release = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    ctxRef.current?.close().catch(() => {});
    ctxRef.current = null;
  }, []);

  const check = useCallback(async () => {
    release();
    setHeard(false);
    levelRef.current = 0;
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      return;
    }
    setStatus("asking");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx: AudioContext = new Ctx();
      ctxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      const tick = () => {
        analyser.getByteTimeDomainData(data);
        let peak = 0;
        for (const v of data) peak = Math.max(peak, Math.abs(v - 128) / 128);
        levelRef.current = peak;
        if (peak > HEARD_LEVEL) setHeard(true);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
      setStatus("ok");
    } catch (err: any) {
      release();
      if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError")
        setStatus("blocked");
      else if (err?.name === "NotFoundError" || err?.name === "DevicesNotFoundError")
        setStatus("missing");
      else if (err?.name === "NotReadableError" || err?.name === "TrackStartError")
        setStatus("busy");
      else setStatus("error");
    }
  }, [release]);

  // If access was already decided, show the result without making the user click.
  useEffect(() => {
    let cancelled = false;
    navigator.permissions
      ?.query({ name: "microphone" as PermissionName })
      .then((result) => {
        if (cancelled) return;
        if (result.state === "granted") void check();
        else if (result.state === "denied") setStatus("blocked");
      })
      .catch(() => {
        // The browser cannot report this; the user can still run the check by hand.
      });
    return () => {
      cancelled = true;
      release();
    };
  }, [check, release]);

  const problem: Partial<Record<Status, string>> = {
    blocked: t("Microphone access is blocked for this site."),
    missing: t("No microphone found. Connect one and check again."),
    busy: t("Another app is using your microphone. Close it and check again."),
    error: t("We couldn't reach your microphone in this browser."),
  };

  return (
    <div className="flex flex-col items-center text-center">
      <VoiceOrb
        mode={status === "ok" ? "you" : "paused"}
        getLevel={getLevel}
        className="w-36 h-36 sm:w-44 sm:h-44"
      />
      <p
        className="text-sm min-h-5"
        style={{
          color: problem[status]
            ? "var(--color-destructive)"
            : status === "ok" && heard
              ? "var(--color-success)"
              : "var(--color-warm-muted)",
        }}
        aria-live="polite"
      >
        {problem[status] ??
          (status === "idle"
            ? t("Let's check your microphone first.")
            : status === "asking"
              ? t("Waiting for permission…")
              : heard
                ? t("We can hear you. You're ready.")
                : t("Say hello. This should move when you talk."))}
      </p>
      {status !== "asking" && status !== "ok" && (
        <button
          type="button"
          onClick={check}
          className="mt-3 text-sm px-4 py-2 rounded-full bg-secondary text-warm hover:bg-accent transition"
        >
          {status === "idle" ? t("Check microphone") : t("Check again")}
        </button>
      )}
      {status === "blocked" && (
        <ol className="mt-3 space-y-1 text-xs text-warm-muted list-decimal list-inside text-left">
          <li>{t("Click the lock or microphone icon in your browser's address bar.")}</li>
          <li>{t("Set Microphone to Allow for this site.")}</li>
          <li>{t('Press "Check again". You may need to reload the page.')}</li>
        </ol>
      )}
    </div>
  );
}
