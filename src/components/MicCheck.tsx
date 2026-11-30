// A microphone check for the briefing screen: asks for access before the session
// starts, shows the input level, and explains what to do when access is blocked.
import { useCallback, useEffect, useRef, useState } from "react";
import { MicLevelMeter } from "./MicLevelMeter";

type Status = "idle" | "asking" | "ok" | "blocked" | "missing" | "busy" | "error";

const HEARD_LEVEL = 0.08;

export function isMicBlockedMessage(message: string | null | undefined) {
  return !!message && /blocked|denied|not allowed/i.test(message);
}

/** A microphone error with the steps to fix it, for use wherever a session fails to start. */
export function MicHelp({ message, className = "" }: { message: string; className?: string }) {
  return (
    <div
      role="alert"
      className={`text-left bg-card border border-destructive/40 rounded-xl p-4 ${className}`}
    >
      <p className="text-sm text-destructive">{message}</p>
      {isMicBlockedMessage(message) && (
        <ol className="mt-2 space-y-1 text-xs text-warm-muted list-decimal list-inside">
          <li>Click the lock or microphone icon in your browser's address bar.</li>
          <li>Set Microphone to Allow for this site.</li>
          <li>Come back here and try again. You may need to reload the page.</li>
        </ol>
      )}
    </div>
  );
}

export function MicCheck() {
  const [status, setStatus] = useState<Status>("idle");
  const [level, setLevel] = useState(0);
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
    setLevel(0);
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
        setLevel(peak);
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
    blocked: "Microphone access is blocked for this site.",
    missing: "No microphone found. Connect one and check again.",
    busy: "Another app is using your microphone. Close it and check again.",
    error: "We couldn't reach your microphone in this browser.",
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm text-warm font-medium">Microphone</div>
          <p
            className="text-xs mt-0.5"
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
                ? "Check it before you start. Your browser will ask for permission."
                : status === "asking"
                  ? "Waiting for permission…"
                  : heard
                    ? "We can hear you. You're ready."
                    : "Connected. Say a few words to test the level.")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {status === "ok" && <MicLevelMeter level={level} active />}
          {status !== "asking" && !(status === "ok" && heard) && (
            <button
              type="button"
              onClick={check}
              className="text-xs px-3 py-2 rounded-lg bg-secondary text-warm hover:bg-accent transition"
            >
              {status === "idle" ? "Check microphone" : "Check again"}
            </button>
          )}
        </div>
      </div>
      {status === "blocked" && (
        <ol className="mt-3 space-y-1 text-xs text-warm-muted list-decimal list-inside">
          <li>Click the lock or microphone icon in your browser's address bar.</li>
          <li>Set Microphone to Allow for this site.</li>
          <li>Press "Check again". You may need to reload the page.</li>
        </ol>
      )}
    </div>
  );
}
