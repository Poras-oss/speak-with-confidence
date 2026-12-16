export type ModeId = "extempore" | "technical" | "gd" | "conversation" | "devsim" | "pitch" | "story" | "interview" | "drill";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ModeConfig {
  id: ModeId | string;
  name: string;
  short: string;
  /** One plain line for the home screen. */
  tagline?: string;
  description: string;
  difficulty: "Easy" | "Core" | "Challenging";
  /** Key into ModeIcon. */
  icon: string;
  comingSoon?: boolean;
  defaultDuration: number; // seconds
}

export type DevSimSubMode = "code-review" | "hld" | "lld" | "debugging";
export type PitchType = "sales" | "startup" | "idea";
export type InterviewType = "behavioral" | "technical-depth" | "resume-deep-dive";

export interface DevSimSubModeConfig {
  id: DevSimSubMode;
  name: string;
  description: string;
  aiRole: string;
  /** Key into ModeIcon. */
  icon: string;
}

export interface PitchTypeConfig {
  id: PitchType;
  name: string;
  description: string;
  aiRole: string;
  /** Key into ModeIcon. */
  icon: string;
}

export interface InterviewTypeConfig {
  id: InterviewType;
  name: string;
  description: string;
  aiRole: string;
  /** Key into ModeIcon. */
  icon: string;
}

export const DEV_SIM_SUBMODES: DevSimSubModeConfig[] = [
  {
    id: "code-review",
    name: "Code Review",
    description: "Review a PR verbally, explain architectural issues, and suggest refactoring.",
    aiRole: "Author of the PR (Senior Software Engineer)",
    icon: "git-pull-request",
  },
  {
    id: "hld",
    name: "High-Level Design",
    description: "Propose and explain a system architecture, databases, cache layers, and scaling strategies.",
    aiRole: "System Design Interviewer / Principal Engineer",
    icon: "network",
  },
  {
    id: "lld",
    name: "Low-Level Design",
    description: "Detail class diagrams, API endpoints, design patterns, and database schemas.",
    aiRole: "Tech Lead requesting details for implementation",
    icon: "boxes",
  },
  {
    id: "debugging",
    name: "Debugging Session",
    description: "Talk through a production issue report, explain your mental model, and pinpoint solutions.",
    aiRole: "Junior Developer asking for debugging guidance",
    icon: "bug",
  },
];

export const PITCH_TYPES: PitchTypeConfig[] = [
  {
    id: "sales",
    name: "Sales Pitch",
    description: "Pitch a product, address pricing and competition concerns, and close the deal.",
    aiRole: "Skeptical enterprise decision-maker / VP of Tech",
    icon: "briefcase",
  },
  {
    id: "startup",
    name: "Startup Pitch",
    description: "Pitch your startup idea, market sizing, moat, and business plan.",
    aiRole: "Skeptical Venture Capitalist (VC) Investor",
    icon: "rocket",
  },
  {
    id: "idea",
    name: "Idea Pitch",
    description: "Pitch a technical migration, process improvement, or new feature to the team.",
    aiRole: "Skeptical Engineering Manager / Peer Developers",
    icon: "lightbulb",
  },
];

export const INTERVIEW_TYPES: InterviewTypeConfig[] = [
  {
    id: "behavioral",
    name: "Behavioral Round",
    description: "Practice STAR answers, conflict stories, ownership, failure, leadership, and follow-up probing.",
    aiRole: "Hiring Manager",
    icon: "users",
  },
  {
    id: "technical-depth",
    name: "Technical Round",
    description: "Answer practical engineering questions with trade-offs, constraints, edge cases, and follow-up pressure.",
    aiRole: "Senior Technical Interviewer",
    icon: "cpu",
  },
  {
    id: "resume-deep-dive",
    name: "Resume Deep Dive",
    description: "Defend resume claims, explain project decisions, metrics, impact, and what you personally owned.",
    aiRole: "Staff Engineer Interviewer",
    icon: "file-text",
  },
];

export const MODES: ModeConfig[] = [
  {
    id: "extempore",
    name: "Impromptu topic",
    short: "Timed answer",
    tagline: "Get a random topic. Talk for one minute.",
    description: "Get a random topic and talk about it for a minute. The easiest way to get started.",
    difficulty: "Easy",
    icon: "mic",
    defaultDuration: 60,
  },
  {
    id: "technical",
    name: "Explain a concept",
    short: "Timed answer",
    tagline: "Explain one tech idea in two minutes.",
    description: "One interview-style technical question. Explain it out loud and get feedback on that answer.",
    difficulty: "Core",
    icon: "code",
    defaultDuration: 120,
  },
  {
    id: "interview",
    name: "AI mock interview",
    short: "Two-way conversation",
    description: "A full interview round out loud. Questions come from your resume and the job description, with follow-ups and an answer-by-answer report.",
    difficulty: "Challenging",
    icon: "users",
    defaultDuration: 300,
  },
  {
    id: "conversation",
    name: "Everyday conversation",
    short: "Two-way conversation",
    tagline: "A relaxed chat to get comfortable talking.",
    description: "A relaxed spoken chat to build fluency. You get a report on grammar, word choice and pace afterwards.",
    difficulty: "Easy",
    icon: "message-circle",
    defaultDuration: 300,
  },
  {
    id: "devsim",
    name: "Engineering scenarios",
    short: "Two-way conversation",
    tagline: "Talk through code or a design with a colleague.",
    description: "Talk through a code review, a system design or a debugging session with an AI colleague.",
    difficulty: "Challenging",
    icon: "monitor",
    defaultDuration: 300,
  },
  {
    id: "pitch",
    name: "Pitch practice",
    short: "Two-way conversation",
    tagline: "Sell an idea to someone hard to convince.",
    description: "Pitch a product, a startup or an idea to a skeptical listener who raises objections.",
    difficulty: "Core",
    icon: "presentation",
    defaultDuration: 300,
  },
  {
    id: "story",
    name: "Tell a story",
    short: "Timed answer",
    tagline: "Get a prompt. Tell a short story.",
    description: "Get a story prompt and tell it out loud. Practise pacing and holding attention.",
    difficulty: "Easy",
    icon: "book-open",
    defaultDuration: 90,
  },
  {
    id: "gd",
    name: "Group Discussion",
    short: "Coming Soon",
    description: "Take a position on a statement. Argue with structure.",
    difficulty: "Challenging",
    icon: "users",
    comingSoon: true,
    defaultDuration: 90,
  },
  { id: "debate", name: "Debate", short: "Coming Soon", description: "Defend a side under pressure.", difficulty: "Challenging", icon: "users", comingSoon: true, defaultDuration: 90 },
];

/** A short targeted exercise generated from a report. Not shown on the home screen. */
export const DRILL_MODE: ModeConfig = {
  id: "drill",
  name: "Drill",
  short: "Targeted practice",
  description: "A short exercise aimed at one weak spot from your last report.",
  difficulty: "Core",
  icon: "target",
  defaultDuration: 90,
};

export const DOMAINS = [
  "DSA",
  "System Design",
  "OOP",
  "Frontend",
  "Backend",
  "Databases",
  "Behavioral/HR",
  "General Interview",
] as const;
export type Domain = (typeof DOMAINS)[number];

export const DURATIONS = [30, 60, 90, 120, 180, 300] as const;
