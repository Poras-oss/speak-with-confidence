import { useState } from "react";
import { testApiKey } from "@/hooks/useGroqAI";
import { APP_NAME } from "@/config/brand";
import { tx, useT } from "@/i18n";

interface Props {
  onSaved: (key: string) => void;
}

export function SetupScreen({ onSaved }: Props) {
  const t = useT();
  const [key, setKey] = useState("");
  const [status, setStatus] = useState<"idle" | "testing" | "ok" | "fail">("idle");
  const [errMsg, setErrMsg] = useState("");

  const verify = async () => {
    if (!key.trim()) return;
    setStatus("testing");
    setErrMsg("");
    const result = await testApiKey(key.trim());
    if (result.ok) {
      setStatus("ok");
      setTimeout(() => onSaved(key.trim()), 500);
    } else {
      setStatus("fail");
      setErrMsg(result.error || tx("That key didn't work. Double-check and try again."));
    }
  };

  // One sentence for translators; the link sits where {link} is.
  const [beforeLink, afterLink = ""] = t("Visit {link} and sign in.").split("{link}");

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-canvas">
      <div className="w-full max-w-xl animate-fade-up">
        <div className="text-warm-muted text-sm tracking-[0.2em] uppercase mb-3">{APP_NAME}</div>
        <h1 className="text-3xl md:text-4xl font-semibold text-warm mb-3">
          {t("Before we begin.")}
        </h1>
        <p className="text-warm-muted leading-relaxed mb-8">
          {t(
            "{app} uses Gemini 2.5 Flash Lite to generate questions and feedback. You'll need a free Google AI Studio API key. It stays on your device.",
            { app: APP_NAME },
          )}
        </p>

        <ol className="space-y-3 mb-8 text-sm">
          <li className="flex gap-3">
            <span className="text-warm-muted">1.</span>
            <span className="text-warm-muted">
              {beforeLink}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-warm underline underline-offset-4 decoration-border hover:decoration-warm transition"
              >
                aistudio.google.com/apikey
              </a>
              {afterLink}
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-warm-muted">2.</span>
            <span className="text-warm-muted">
              {t('Click "Create API Key" and copy it.')}
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-warm-muted">3.</span>
            <span className="text-warm-muted">{t("Paste it below.")}</span>
          </li>
        </ol>

        <div className="space-y-3">
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="AIza..."
            className="w-full bg-input/60 border border-border rounded-xl px-4 py-3.5 text-warm placeholder:text-warm-muted/50 focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition"
          />
          <button
            onClick={verify}
            disabled={!key.trim() || status === "testing"}
            className="w-full bg-primary text-primary-foreground rounded-xl py-3.5 font-medium hover:opacity-90 disabled:opacity-40 transition"
          >
            {status === "testing"
              ? t("Verifying your key…")
              : status === "ok"
              ? t("All set. Taking you in…")
              : t("Verify & Continue")}
          </button>
          {status === "fail" && (
            <p className="text-destructive text-sm">{t(errMsg)}</p>
          )}
        </div>

        <p className="text-xs text-warm-muted/60 mt-8 leading-relaxed">
          {t(
            "Spoken mock interviews and everyday conversation practice, with feedback on what you said.",
          )}
        </p>
      </div>
    </div>
  );
}
