import { useEffect, useState, useRef, KeyboardEvent } from "react";
import { PRACTICE_LANGUAGES } from "@/config/practiceLanguage";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { DOMAINS, DURATIONS, type Domain, type Difficulty } from "@/config/modes";
import { useApiKey, useGeminiApiKey, type SessionRecord, type WhisperModelId } from "@/hooks/useSessionStore";
import { testApiKey } from "@/hooks/useGroqAI";
import { loadWhisper, type WhisperLoadProgress } from "@/hooks/useWhisperSTT";
import { APP_NAME } from "@/config/brand";
import { UI_LANGUAGES, tx, useT, useUiLanguage } from "@/i18n";

const PRESET_INTERESTS: string[] = [
  tx("Philosophy"), tx("Technology"), tx("Current Affairs"), tx("Science"), tx("Sports"),
  tx("Business"), tx("History"), tx("Psychology"), tx("Cinema"), tx("Health"),
  tx("Career"), tx("Politics"), tx("Space"), tx("Environment"), tx("Art"),
  tx("Economics"), tx("Literature"), tx("Travel"),
];

import type { Settings } from "@/hooks/useSessionStore";

interface Props {
  open: boolean;
  onClose: () => void;
  settings: Settings;
  setSettings: (s: Partial<Settings>) => void;
  /** The app's live session list, so export and clear always match what the user sees. */
  sessions: SessionRecord[];
  onClearSessions: () => void;
  signedIn: boolean;
}

export function SettingsDrawer({
  open,
  onClose,
  settings,
  setSettings,
  sessions,
  onClearSessions,
  signedIn,
}: Props) {
  const t = useT();
  const [uiLanguage, setUiLanguage] = useUiLanguage();
  const { apiKey, setApiKey } = useApiKey();
  const { geminiApiKey, setGeminiApiKey } = useGeminiApiKey();
  
  const [draftGroqKey, setDraftGroqKey] = useState(apiKey);
  const [draftGeminiKey, setDraftGeminiKey] = useState(geminiApiKey);
  
  // Saved keys load after the first render, so refresh the fields whenever the drawer opens.
  useEffect(() => {
    if (!open) return;
    setDraftGroqKey(apiKey);
    setDraftGeminiKey(geminiApiKey);
  }, [open, apiKey, geminiApiKey]);
  const [testingGemini, setTestingGemini] = useState<"idle" | "ok" | "fail" | "loading">("idle");
  const [whisperLoad, setWhisperLoad] = useState<WhisperLoadProgress>({ status: "idle", progress: 0, message: "" });

  const testGemini = async () => {
    setTestingGemini("loading");
    const result = await testApiKey(draftGeminiKey || geminiApiKey);
    setTestingGemini(result.ok ? "ok" : "fail");
  };

  const downloadWhisper = async () => {
    try {
      await loadWhisper(settings.whisperModel, setWhisperLoad);
    } catch (e: any) {
      setWhisperLoad({ status: "error", progress: 0, message: e?.message || t("Failed") });
    }
  };

  const save = () => {
    setApiKey(draftGroqKey.trim());
    setGeminiApiKey(draftGeminiKey.trim());
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(sessions, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mock-interview-sessions-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!open) return null;

  return (
    <Sheet open={open} onOpenChange={(next) => !next && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md p-0 gap-0 overflow-y-auto bg-card border-border [&>button]:hidden"
      >
        <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10">
          <SheetTitle className="text-warm text-lg font-medium">{t("Settings")}</SheetTitle>
          <SheetDescription className="sr-only">{t("API keys, defaults, speech recognition and your data.")}</SheetDescription>
          <button
            onClick={onClose}
            aria-label={t("Close")}
            className="text-warm-muted hover:text-warm transition text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* API key */}
          <Section title={t("Gemini API Key (Questions & AI)")}>
            <input
              type="password"
              value={draftGeminiKey}
              onChange={(e) => setDraftGeminiKey(e.target.value)}
              placeholder="AIza..."
              className="w-full bg-input/60 border border-border rounded-lg px-3 py-2.5 text-sm text-warm placeholder:text-warm-muted/50 focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <div className="flex gap-2 mt-2">
              <button onClick={save} className="flex-1 bg-primary text-primary-foreground rounded-lg py-2 text-sm font-medium hover:opacity-90 transition">
                {t("Save Keys")}
              </button>
              <button onClick={testGemini} disabled={testingGemini === "loading"} className="px-3 bg-secondary text-warm rounded-lg py-2 text-sm hover:bg-accent transition">
                {testingGemini === "loading" ? t("Testing…") : testingGemini === "ok" ? t("✓ Working") : testingGemini === "fail" ? t("✗ Invalid") : t("Test")}
              </button>
            </div>
          </Section>

          <Section title={t("Groq API Key (Fast Speech-to-Text)")}>
            <input
              type="password"
              value={draftGroqKey}
              onChange={(e) => setDraftGroqKey(e.target.value)}
              placeholder="gsk_..."
              className="w-full bg-input/60 border border-border rounded-lg px-3 py-2.5 text-sm text-warm placeholder:text-warm-muted/50 focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <div className="flex gap-2 mt-2">
              <button onClick={save} className="w-full bg-secondary text-warm rounded-lg py-2 text-sm hover:bg-accent transition">
                {t("Save Keys")}
              </button>
            </div>
          </Section>

          <Section title={t("Default difficulty")}>
            <Segmented
              value={settings.difficulty}
              options={["Beginner", "Intermediate", "Advanced"]}
              labels={[t("Beginner"), t("Intermediate"), t("Advanced")]}
              onChange={(v) => setSettings({ difficulty: v as Difficulty })}
            />
          </Section>

          <Section title={t("Interface language")}>
            <select
              value={uiLanguage}
              onChange={(e) => setUiLanguage(e.target.value)}
              className="w-full bg-input/60 border border-border rounded-lg px-3 py-2.5 text-sm text-warm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {UI_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native}
                </option>
              ))}
            </select>
            <p className="mt-3 text-xs text-warm-muted">
              {t("The language of buttons and labels. Practice language is set separately below.")}
            </p>
          </Section>

          <Section title={t("Practice language")}>
            <select
              value={settings.practiceLanguage ?? "en"}
              onChange={(e) => setSettings({ practiceLanguage: e.target.value })}
              className="w-full bg-input/60 border border-border rounded-lg px-3 py-2.5 text-sm text-warm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {PRACTICE_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native === l.name ? l.name : `${l.native} (${l.name})`}
                </option>
              ))}
            </select>
            <p className="mt-3 text-xs text-warm-muted">
              {(settings.practiceLanguage ?? "en") === "en"
                ? t("The interviewer speaks its questions aloud.")
                : t("Questions and feedback are written in this language and your answers are transcribed in it. The interviewer's voice is English only, so its questions appear as text for you to read.")}
            </p>
          </Section>

          <Section title={t("Technical domain")}>
            <select
              value={settings.domain}
              onChange={(e) => setSettings({ domain: e.target.value as Domain })}
              className="w-full bg-input/60 border border-border rounded-lg px-3 py-2.5 text-sm text-warm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {DOMAINS.map((d) => (
                <option key={d} value={d}>{t(d)}</option>
              ))}
            </select>
          </Section>

          <Section title={t("Impromptu topic interests")}>
            <InterestTagPicker
              value={settings.extemporeInterests}
              onChange={(v) => setSettings({ extemporeInterests: v })}
            />
          </Section>

          <Section title={t("Speech recognition engine")}>
            <Segmented
              value={settings.sttEngine}
              options={["groq", "whisper", "browser"]}
              labels={[t("Groq Whisper (cloud)"), t("Local Whisper (offline)"), t("Browser (native)")]}
              onChange={(v) => setSettings({ sttEngine: v as "groq" | "whisper" | "browser" })}
            />
            {settings.sttEngine === "groq" && (
              <div className="mt-3 text-xs text-warm-muted">
                {t("Uses Groq's cloud Whisper API (whisper-large-v3-turbo) for lightning-fast, highly accurate transcription.")}
              </div>
            )}
            {settings.sttEngine === "whisper" && (
              <div className="mt-3 space-y-2">
                <div className="text-xs text-warm-muted">
                  {t("Runs locally in your browser via WebAssembly. First use downloads the model and caches it offline.")}
                </div>
                <Segmented
                  value={settings.whisperModel}
                  options={["tiny", "base"]}
                  labels={[t("Tiny · ~40MB"), t("Base · ~80MB")]}
                  onChange={(v) => {
                    setSettings({ whisperModel: v as WhisperModelId });
                    setWhisperLoad({ status: "idle", progress: 0, message: "" });
                  }}
                />
                <button
                  onClick={downloadWhisper}
                  disabled={whisperLoad.status === "downloading"}
                  className="w-full bg-secondary text-warm rounded-lg py-2 text-sm hover:bg-accent transition disabled:opacity-50"
                >
                  {whisperLoad.status === "ready"
                    ? t("✓ Model downloaded & cached")
                    : whisperLoad.status === "downloading"
                    ? t("Downloading… {percent}%", { percent: Math.round((whisperLoad.progress || 0) * 100) })
                    : whisperLoad.status === "error"
                    ? t("Retry ({message})", { message: whisperLoad.message })
                    : t("Download model now")}
                </button>
                {whisperLoad.status === "downloading" && (
                  <div className="h-1 bg-input rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${Math.round((whisperLoad.progress || 0) * 100)}%` }}
                    />
                  </div>
                )}
              </div>
            )}
            {settings.sttEngine === "browser" && (
              <div className="mt-3 text-xs text-warm-muted">
                {t("Uses your browser's built-in speech recognition API. Fast but depends on browser support (best in Chrome/Edge).")}
              </div>
            )}
          </Section>

          <Section title={t("Session length")}>
            <Segmented
              value={String(settings.duration)}
              options={DURATIONS.map((d) => String(d))}
              labels={DURATIONS.map((d) => (d >= 60 ? t("{count} min", { count: d / 60 }) : t("{count}s", { count: d })))}
              onChange={(v) => setSettings({ duration: Number(v) })}
            />
          </Section>

          <Section title={t("Preferences")}>
            <Toggle label={t("Highlight filler words")} value={settings.showFillers} onChange={(v) => setSettings({ showFillers: v })} />
          </Section>

          <Section title={t("Data")}>
            <button onClick={exportData} className="w-full text-left bg-secondary text-warm rounded-lg px-3 py-2.5 text-sm hover:bg-accent transition mb-2">
              {t("Export sessions ({count}) as JSON", { count: sessions.length })}
            </button>
            <button
              onClick={() => {
                const message = signedIn
                  ? t("Delete all session history, on this device and in your account? This cannot be undone.")
                  : t("Delete all session history on this device? This cannot be undone.");
                if (confirm(message)) onClearSessions();
              }}
              className="w-full text-left bg-destructive/20 text-destructive rounded-lg px-3 py-2.5 text-sm hover:bg-destructive/30 transition"
            >
              {t("Delete session history")}
            </button>
          </Section>

          <div className="border-t border-border pt-6">
            <div className="text-xs uppercase tracking-widest text-warm-muted mb-2">{t("About")}</div>
            <p className="text-sm text-warm-muted leading-relaxed">
              {t(
                "{app} is a voice-first mock interviewer for tech job-seekers that also works for everyday conversation practice. You speak your answers, the AI asks follow-up questions, and the feedback quotes what you said.",
                { app: APP_NAME },
              )}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-warm-muted mb-3">{title}</div>
      {children}
    </div>
  );
}

function Segmented({
  value,
  options,
  labels,
  onChange,
}: {
  value: string;
  options: string[];
  labels?: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex bg-input/40 rounded-lg p-1 border border-border">
      {options.map((o, i) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`flex-1 py-2 text-xs rounded-md transition ${
            value === o ? "bg-primary text-primary-foreground font-medium" : "text-warm-muted hover:text-warm"
          }`}
        >
          {labels?.[i] ?? o}
        </button>
      ))}
    </div>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="w-full flex items-center justify-between py-2.5 text-sm text-warm hover:text-warm transition"
    >
      <span>{label}</span>
      <span
        className={`relative w-10 h-5 rounded-full transition ${value ? "bg-primary" : "bg-input"}`}
      >
        <span
          className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-warm transition-transform"
          style={{ transform: value ? "translateX(20px)" : "translateX(0)" }}
        />
      </span>
    </button>
  );
}

function InterestTagPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const t = useT();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");

  // Parse the comma-separated string into a set
  const selected = new Set(
    value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  );

  const toggle = (tag: string) => {
    const next = new Set(selected);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    onChange([...next].join(", "));
  };

  const addCustom = () => {
    const tag = draft.trim();
    if (!tag) return;
    const next = new Set(selected);
    next.add(tag);
    onChange([...next].join(", "));
    setDraft("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustom();
    } else if (e.key === "Backspace" && draft === "") {
      // Remove the last tag on backspace in empty input
      const tags = [...selected];
      if (tags.length > 0) {
        const next = new Set(selected);
        next.delete(tags[tags.length - 1]);
        onChange([...next].join(", "));
      }
    }
  };

  return (
    <div className="space-y-3">
      {/* Preset tags */}
      <div className="flex flex-wrap gap-1.5">
        {PRESET_INTERESTS.map((tag) => {
          const active = selected.has(tag);
          return (
            <button
              key={tag}
              onClick={() => toggle(tag)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-150 border ${
                active
                  ? "bg-primary text-primary-foreground border-primary shadow-sm scale-105"
                  : "bg-input/40 text-warm-muted border-border hover:border-primary/50 hover:text-warm"
              }`}
            >
              {active && <span className="mr-1 opacity-80">✓</span>}
              {t(tag)}
            </button>
          );
        })}
      </div>

      {/* Selected custom tags (not in presets) */}
      {[...selected].filter((t) => !PRESET_INTERESTS.includes(t)).length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {[...selected]
            .filter((t) => !PRESET_INTERESTS.includes(t))
            .map((tag) => (
              <button
                key={tag}
                onClick={() => toggle(tag)}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground border border-primary shadow-sm transition-all"
              >
                ✓ {tag} ×
              </button>
            ))}
        </div>
      )}

      {/* Custom input */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t("Add custom interest…")}
          className="flex-1 bg-input/60 border border-border rounded-lg px-3 py-2 text-sm text-warm placeholder:text-warm-muted/50 focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          onClick={addCustom}
          disabled={!draft.trim()}
          className="px-3 py-2 bg-secondary text-warm rounded-lg text-sm hover:bg-accent transition disabled:opacity-40"
        >
          {t("Add")}
        </button>
      </div>

      {/* Helper / clear */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-warm-muted">
          {selected.size === 0
            ? t("No filter — fully random topics each session.")
            : selected.size > 1
            ? t("{count} interests active — questions will rotate through them.", { count: selected.size })
            : t("{count} interest active — questions will rotate through them.", { count: selected.size })}
        </p>
        {selected.size > 0 && (
          <button
            onClick={() => onChange("")}
            className="text-xs text-warm-muted hover:text-destructive transition ml-3 shrink-0"
          >
            {t("Clear all")}
          </button>
        )}
      </div>
    </div>
  );
}
