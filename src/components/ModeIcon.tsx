import {
  BookOpen,
  Boxes,
  Briefcase,
  Bug,
  Code2,
  Cpu,
  FileText,
  GitPullRequest,
  Lightbulb,
  MessageCircle,
  Mic,
  Monitor,
  Network,
  Presentation,
  Rocket,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

// One icon family at one stroke weight for every mode and option.
const ICONS: Record<string, LucideIcon> = {
  mic: Mic,
  code: Code2,
  users: Users,
  "message-circle": MessageCircle,
  monitor: Monitor,
  presentation: Presentation,
  "book-open": BookOpen,
  target: Target,
  "git-pull-request": GitPullRequest,
  network: Network,
  boxes: Boxes,
  bug: Bug,
  briefcase: Briefcase,
  rocket: Rocket,
  lightbulb: Lightbulb,
  cpu: Cpu,
  "file-text": FileText,
};

export function ModeIcon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Target;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
