// Interview setup: who the candidate is interviewing for and how tough the interviewer is.

export type PersonaId = "friendly" | "neutral" | "tough";

export interface Persona {
  id: PersonaId;
  name: string;
  description: string;
  /** Instructions for the interviewer's manner. */
  style: string;
}

export const PERSONAS: Persona[] = [
  {
    id: "friendly",
    name: "Friendly",
    description: "Warm and patient. Good for a first run or to settle nerves.",
    style:
      "Warm, patient and encouraging in tone. You still ask for specifics when an answer is vague, but you phrase it gently and give the candidate room to think.",
  },
  {
    id: "neutral",
    name: "Neutral",
    description: "Professional and even. Closest to a typical real interview.",
    style:
      "Professional, even and matter-of-fact. You neither praise nor criticise. You move on briskly once you have what you need.",
  },
  {
    id: "tough",
    name: "Tough",
    description: "Skeptical and fast. Interrupts rambling and challenges claims.",
    style:
      "Skeptical and time-pressed. You challenge unsupported claims, ask 'why' and 'how do you know', cut off rambling politely but firmly, and do not accept the first answer if it lacks evidence.",
  },
];

export interface InterviewSetup {
  /** Role the candidate is applying for, e.g. "Backend engineer at a fintech". */
  targetRole: string;
  jobDescription: string;
  persona: PersonaId;
  /** YYYY-MM-DD of the real interview, if known. */
  interviewDate: string;
  /** How many planned questions the round has (follow-ups come on top). */
  questionCount: number;
}

export const INTERVIEW_LENGTHS = [
  { count: 3, name: "Short", detail: "3 questions, about 10 min" },
  { count: 5, name: "Standard", detail: "5 questions, about 15 min" },
  { count: 7, name: "Long", detail: "7 questions, about 25 min" },
] as const;

export const DEFAULT_INTERVIEW_SETUP: InterviewSetup = {
  targetRole: "",
  jobDescription: "",
  persona: "neutral",
  interviewDate: "",
  questionCount: 5,
};

const STORAGE_KEY = "voxmind:interviewSetup";

export function loadInterviewSetup(): InterviewSetup {
  if (typeof window === "undefined") return DEFAULT_INTERVIEW_SETUP;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_INTERVIEW_SETUP;
    return { ...DEFAULT_INTERVIEW_SETUP, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_INTERVIEW_SETUP;
  }
}

export function saveInterviewSetup(setup: InterviewSetup) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(setup));
  } catch {
    // Storage full or blocked: the setup simply is not remembered.
  }
}

/** Whole days from today until the interview date, or null if unset, invalid or past. */
export function daysUntilInterview(dateStr: string): number | null {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((target.getTime() - today.getTime()) / 86_400_000);
  return days >= 0 ? days : null;
}
