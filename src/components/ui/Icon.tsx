import {
  KeyRound,
  ShieldCheck,
  Search,
  Home,
  Hammer,
  FlaskConical,
  Building2,
  FileText,
  Scale,
  Ruler,
  BadgeCheck,
  Compass,
  Eye,
  Layers,
  RefreshCcw,
  FileSearch,
  BookOpen,
  Lock,
  Palette,
  type LucideIcon,
} from "lucide-react";
import type { ServiceItem, Advantage } from "@/types";

export type IconName = ServiceItem["icon"] | Advantage["icon"];

const icons: Record<IconName, LucideIcon> = {
  key: KeyRound,
  shield: ShieldCheck,
  search: Search,
  home: Home,
  hammer: Hammer,
  flask: FlaskConical,
  building: Building2,
  file: FileText,
  scale: Scale,
  ruler: Ruler,
  badge: BadgeCheck,
  independent: Compass,
  eye: Eye,
  layers: Layers,
  cycle: RefreshCcw,
  transparency: FileSearch,
  book: BookOpen,
  safety: Lock,
  palette: Palette,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component className={className} strokeWidth={1.75} />;
}
