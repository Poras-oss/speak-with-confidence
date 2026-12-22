import { tx } from "@/i18n";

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
    name: tx("Code Review"),
    description: tx("Review a PR verbally, explain architectural issues, and suggest refactoring."),
    aiRole: tx("Author of the PR (Senior Software Engineer)"),
    icon: "git-pull-request",
  },
  {
    id: "hld",
    name: tx("High-Level Design"),
    description: tx("Propose and explain a system architecture, databases, cache layers, and scaling strategies."),
    aiRole: tx("System Design Interviewer / Principal Engineer"),
    icon: "network",
  },
  {
    id: "lld",
    name: tx("Low-Level Design"),
    description: tx("Detail class diagrams, API endpoints, design patterns, and database schemas."),
    aiRole: tx("Tech Lead requesting details for implementation"),
    icon: "boxes",
  },
  {
    id: "debugging",
    name: tx("Debugging Session"),
    description: tx("Talk through a production issue report, explain your mental model, and pinpoint solutions."),
    aiRole: tx("Junior Developer asking for debugging guidance"),
    icon: "bug",
  },
];

export const PITCH_TYPES: PitchTypeConfig[] = [
  {
    id: "sales",
    name: tx("Sales Pitch"),
    description: tx("Pitch a product, address pricing and competition concerns, and close the deal."),
    aiRole: tx("Skeptical enterprise decision-maker / VP of Tech"),
    icon: "briefcase",
  },
  {
    id: "startup",
    name: tx("Startup Pitch"),
    description: tx("Pitch your startup idea, market sizing, moat, and business plan."),
    aiRole: tx("Skeptical Venture Capitalist (VC) Investor"),
    icon: "rocket",
  },
  {
    id: "idea",
    name: tx("Idea Pitch"),
    description: tx("Pitch a technical migration, process improvement, or new feature to the team."),
    aiRole: tx("Skeptical Engineering Manager / Peer Developers"),
    icon: "lightbulb",
  },
];

export const INTERVIEW_TYPES: InterviewTypeConfig[] = [
  {
    id: "behavioral",
    name: tx("Behavioral Round"),
    description: tx("Practice STAR answers, conflict stories, ownership, failure, leadership, and follow-up probing."),
    aiRole: tx("Hiring Manager"),
    icon: "users",
  },
  {
    id: "technical-depth",
    name: tx("Technical Round"),
    description: tx("Answer practical engineering questions with trade-offs, constraints, edge cases, and follow-up pressure."),
    aiRole: tx("Senior Technical Interviewer"),
    icon: "cpu",
  },
  {
    id: "resume-deep-dive",
    name: tx("Resume Deep Dive"),
    description: tx("Defend resume claims, explain project decisions, metrics, impact, and what you personally owned."),
    aiRole: tx("Staff Engineer Interviewer"),
    icon: "file-text",
  },
];

export const MODES: ModeConfig[] = [
  {
    id: "extempore",
    name: tx("Impromptu topic"),
    short: tx("Timed answer"),
    tagline: tx("Get a random topic. Talk for one minute."),
    description: tx("Get a random topic and talk about it for a minute. The easiest way to get started."),
    difficulty: tx("Easy"),
    icon: "mic",
    defaultDuration: 60,
  },
  {
    id: "technical",
    name: tx("Explain a concept"),
    short: tx("Timed answer"),
    tagline: tx("Explain one tech idea in two minutes."),
    description: tx("One interview-style technical question. Explain it out loud and get feedback on that answer."),
    difficulty: tx("Core"),
    icon: "code",
    defaultDuration: 120,
  },
  {
    id: "interview",
    name: tx("AI mock interview"),
    short: tx("Two-way conversation"),
    description: tx("A full interview round out loud. Questions come from your resume and the job description, with follow-ups and an answer-by-answer report."),
    difficulty: tx("Challenging"),
    icon: "users",
    defaultDuration: 300,
  },
  {
    id: "conversation",
    name: tx("Everyday conversation"),
    short: tx("Two-way conversation"),
    tagline: tx("A relaxed chat to get comfortable talking."),
    description: tx("A relaxed spoken chat to build fluency. You get a report on grammar, word choice and pace afterwards."),
    difficulty: tx("Easy"),
    icon: "message-circle",
    defaultDuration: 300,
  },
  {
    id: "devsim",
    name: tx("Engineering scenarios"),
    short: tx("Two-way conversation"),
    tagline: tx("Talk through code or a design with a colleague."),
    description: tx("Talk through a code review, a system design or a debugging session with an AI colleague."),
    difficulty: tx("Challenging"),
    icon: "monitor",
    defaultDuration: 300,
  },
  {
    id: "pitch",
    name: tx("Pitch practice"),
    short: tx("Two-way conversation"),
    tagline: tx("Sell an idea to someone hard to convince."),
    description: tx("Pitch a product, a startup or an idea to a skeptical listener who raises objections."),
    difficulty: tx("Core"),
    icon: "presentation",
    defaultDuration: 300,
  },
  {
    id: "story",
    name: tx("Tell a story"),
    short: tx("Timed answer"),
    tagline: tx("Get a prompt. Tell a short story."),
    description: tx("Get a story prompt and tell it out loud. Practise pacing and holding attention."),
    difficulty: tx("Easy"),
    icon: "book-open",
    defaultDuration: 90,
  },
  {
    id: "gd",
    name: tx("Group Discussion"),
    short: tx("Coming Soon"),
    description: tx("Take a position on a statement. Argue with structure."),
    difficulty: tx("Challenging"),
    icon: "users",
    comingSoon: true,
    defaultDuration: 90,
  },
  { id: "debate", name: tx("Debate"), short: tx("Coming Soon"), description: tx("Defend a side under pressure."), difficulty: tx("Challenging"), icon: "users", comingSoon: true, defaultDuration: 90 },
];

/** A short targeted exercise generated from a report. Not shown on the home screen. */
export const DRILL_MODE: ModeConfig = {
  id: "drill",
  name: tx("Drill"),
  short: tx("Targeted practice"),
  description: tx("A short exercise aimed at one weak spot from your last report."),
  difficulty: tx("Core"),
  icon: "target",
  defaultDuration: 90,
};

export const DOMAINS = [
  tx("DSA"),
  tx("System Design"),
  tx("OOP"),
  tx("Frontend"),
  tx("Backend"),
  tx("Databases"),
  tx("Behavioral/HR"),
  tx("General Interview"),
] as const;
export type Domain = (typeof DOMAINS)[number];

export const DURATIONS = [30, 60, 90, 120, 180, 300] as const;
