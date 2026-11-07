import {
  Atom,
  Bot,
  BrainCircuit,
  Coins,
  Cog,
  Drone,
  FileBadge,
  HeartPulse,
  Leaf,
  Microscope,
  Satellite,
  ShieldCheck,
  Sprout,
  Sun,
  Wheat,
  Wifi,
  Wrench,
  BriefcaseBusiness,
  Building2,
  Check,
  Compass,
  Cpu,
  Factory,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Heart,
  Lightbulb,
  Mic,
  Presentation,
  Rocket,
  Search,
  Target,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { clsx } from "clsx";
import type { IconName } from "@/content/types";

const icons: Record<IconName, LucideIcon> = {
  lightbulb: Lightbulb,
  rocket: Rocket,
  users: Users,
  factory: Factory,
  briefcase: BriefcaseBusiness,
  globe: Globe,
  cpu: Cpu,
  handshake: Handshake,
  graduation: GraduationCap,
  target: Target,
  compass: Compass,
  flask: FlaskConical,
  building: Building2,
  trophy: Trophy,
  mic: Mic,
  presentation: Presentation,
  search: Search,
  check: Check,
  heart: Heart,
  microscope: Microscope,
  sprout: Sprout,
  brain: BrainCircuit,
  shield: ShieldCheck,
  wifi: Wifi,
  bot: Bot,
  drone: Drone,
  satellite: Satellite,
  atom: Atom,
  wheat: Wheat,
  heartPulse: HeartPulse,
  leaf: Leaf,
  sun: Sun,
  cog: Cog,
  coins: Coins,
  fileBadge: FileBadge,
  wrench: Wrench,
};

type Props = {
  name: IconName;
  className?: string;
  /** Gradient stroke (brand) — default. Set false for currentColor. */
  gradient?: boolean;
  strokeWidth?: number;
};

export function Icon({ name, className, gradient = true, strokeWidth = 1.75 }: Props) {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" strokeWidth={strokeWidth} className={clsx(gradient && "icon-gradient", className)} />;
}

/** Shared SVG gradient definition referenced by `.icon-gradient`. Rendered once in the root layout. */
export function IconGradientDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="asif-icon-gradient" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
          <stop offset="0%" stopColor="#7B2FF7" />
          <stop offset="55%" stopColor="#E5307A" />
          <stop offset="100%" stopColor="#FF8A00" />
        </linearGradient>
      </defs>
    </svg>
  );
}
