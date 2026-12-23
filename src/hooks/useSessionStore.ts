import "@/utils/legacyStorage";
import { useCallback, useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { forgetUser, identifyUser } from "@/utils/analytics";
import {
  FREE_PROFILE,
  deleteSessionHistory,
  fetchSessionHistory,
  getUserProfile,
  insertSessionRecord,
  type UserProfile,
} from "@/utils/account";
import type { FeedbackPayload } from "./useGroqAI";
import type { Difficulty, Domain, ModeId } from "@/config/modes";

const KEYS = {
  apiKey: "mockaloud:apiKey",
  geminiApiKey: "mockaloud:geminiApiKey",
  settings: "mockaloud:settings",
  sessions: "mockaloud:sessions",
  streak: "mockaloud:streak",
  resume: "mockaloud:resume",
} as const;

export interface ResumeState {
  text: string;
  fileName: string;
  updatedAt: number;
}

export type STTEngine = "groq" | "whisper" | "browser";
export type WhisperModelId = "tiny" | "base" | "distil-small";

export interface Settings {
  difficulty: Difficulty;
  domain: Domain;
  duration: number;
  showFillers: boolean;
  sttEngine: STTEngine;
  whisperModel: WhisperModelId;
  extemporeInterests: string;
  /** Code of the language practised in. See config/practiceLanguage. Absent means English. */
  practiceLanguage?: string;
}

export const DEFAULT_SETTINGS: Settings = {
  difficulty: "Intermediate",
  domain: "General Interview",
  duration: 60,
  showFillers: true,
  sttEngine: "groq",
  whisperModel: "base",
  extemporeInterests: "",
  practiceLanguage: "en",
};

export interface SessionRecord {
  id: string;
  date: number;
  mode: ModeId | string;
  question: string;
  transcript: string;
  durationSec: number;
  feedback: FeedbackPayload;
  /** True once the session is stored in the signed-in user's account. (An older
   *  `synced` flag meant a database that no longer exists, so it is ignored.) */
  inAccount?: boolean;
}

export interface StreakState {
  count: number;
  lastDay: string; // YYYY-MM-DD
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function useApiKey() {
  const [apiKey, setApiKeyState] = useState<string>("");
  useEffect(() => {
    setApiKeyState(read<string>(KEYS.apiKey, ""));
  }, []);
  const setApiKey = useCallback((v: string) => {
    setApiKeyState(v);
    if (typeof window !== "undefined") {
      if (v) localStorage.setItem(KEYS.apiKey, JSON.stringify(v));
      else localStorage.removeItem(KEYS.apiKey);
    }
  }, []);
  return { apiKey, setApiKey };
}

export function useGeminiApiKey() {
  const [geminiApiKey, setGeminiApiKeyState] = useState<string>("");
  useEffect(() => {
    setGeminiApiKeyState(read<string>(KEYS.geminiApiKey, ""));
  }, []);
  const setGeminiApiKey = useCallback((v: string) => {
    setGeminiApiKeyState(v);
    if (typeof window !== "undefined") {
      if (v) localStorage.setItem(KEYS.geminiApiKey, JSON.stringify(v));
      else localStorage.removeItem(KEYS.geminiApiKey);
    }
  }, []);
  return { geminiApiKey, setGeminiApiKey };
}

export function useSettings() {
  const [settings, setSettingsState] = useState<Settings>(DEFAULT_SETTINGS);
  useEffect(() => {
    setSettingsState(read<Settings>(KEYS.settings, DEFAULT_SETTINGS));
  }, []);
  const setSettings = useCallback((s: Partial<Settings>) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...s };
      write(KEYS.settings, next);
      return next;
    });
  }, []);
  return { settings, setSettings };
}

export function useSessions(userId?: string) {
  const [sessions, setSessions] = useState<SessionRecord[]>([]);

  const saveToAccount = useCallback(async (s: SessionRecord) => {
    if (!(await insertSessionRecord(s))) return;
    setSessions((prev) => {
      const next = prev.map((x) => (x.id === s.id ? { ...x, inAccount: true } : x));
      write(KEYS.sessions, next);
      return next;
    });
  }, []);

  useEffect(() => {
    const local = read<SessionRecord[]>(KEYS.sessions, []);
    setSessions(local);
    if (!userId) return;

    let cancelled = false;
    fetchSessionHistory().then((remote) => {
      // Could not be loaded: keep showing what this browser has.
      if (cancelled || !remote) return;
      const known = new Set(remote.map((s) => s.id));
      // Sessions this account does not have yet are saved to it now.
      const unsaved = local.filter((s) => !s.inAccount && !known.has(s.id)).slice(0, 50);
      const merged = [...remote, ...unsaved].sort((x, y) => y.date - x.date).slice(0, 200);
      setSessions(merged);
      write(KEYS.sessions, merged);
      unsaved.forEach((s) => void saveToAccount(s));
    });
    return () => {
      cancelled = true;
    };
  }, [userId, saveToAccount]);

  const addSession = useCallback(
    (s: SessionRecord) => {
      setSessions((prev) => {
        const next = [s, ...prev].slice(0, 200);
        write(KEYS.sessions, next);
        return next;
      });
      if (userId) void saveToAccount(s);
    },
    [userId, saveToAccount],
  );

  const clearSessions = useCallback(() => {
    setSessions([]);
    write(KEYS.sessions, []);
    // Signed-in history is reloaded from the server, so it has to go there too.
    if (userId) void deleteSessionHistory();
  }, [userId]);
  
  return { sessions, addSession, clearSessions };
}

export function useStreak() {
  const [streak, setStreak] = useState<StreakState>({ count: 0, lastDay: "" });
  useEffect(() => {
    setStreak(read<StreakState>(KEYS.streak, { count: 0, lastDay: "" }));
  }, []);
  const bump = useCallback(() => {
    setStreak((prev) => {
      const today = todayKey();
      if (prev.lastDay === today) return prev;
      const next: StreakState = {
        count: prev.lastDay === yesterdayKey() ? prev.count + 1 : 1,
        lastDay: today,
      };
      write(KEYS.streak, next);
      return next;
    });
  }, []);
  return { streak, bump };
}

export function useResume() {
  const [resume, setResumeState] = useState<ResumeState | null>(null);
  useEffect(() => {
    setResumeState(read<ResumeState | null>(KEYS.resume, null));
  }, []);
  const setResume = useCallback((r: ResumeState | null) => {
    setResumeState(r);
    if (typeof window !== "undefined") {
      if (r) localStorage.setItem(KEYS.resume, JSON.stringify(r));
      else localStorage.removeItem(KEYS.resume);
    }
  }, []);
  return { resume, setResume };
}

export function useUserProfile() {
  const { user, isLoaded } = useUser();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;
    if (!user) {
      forgetUser();
      setProfile(FREE_PROFILE);
      setLoading(false);
      return;
    }

    let cancelled = false;
    identifyUser(user.id, user.createdAt);
    getUserProfile().then((p) => {
      if (cancelled) return;
      setProfile(p);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [user, isLoaded]);

  const refreshProfile = useCallback(async () => {
    const p = user ? await getUserProfile() : FREE_PROFILE;
    setProfile(p);
    return p;
  }, [user]);

  return { profile, loading, refreshProfile, userId: user?.id };
}
