import {
  BookOpen,
  Coffee,
  Hammer,
  Hand,
  JapaneseYen,
  MonitorSmartphone,
  Scissors,
  Smartphone,
  Sparkles,
  Utensils,
  type LucideIcon,
} from "lucide-react";

// data/site.ts の icon 名 → アイコン
export const icons: Record<string, LucideIcon> = {
  cafe: Coffee,
  restaurant: Utensils,
  salon: Scissors,
  nail: Sparkles,
  body: Hand,
  school: BookOpen,
  builder: Hammer,
  yen: JapaneseYen,
  demo: MonitorSmartphone,
  phone: Smartphone,
};

// lucide にはブランドのアイコンがないため、Instagram だけ SVG で用意
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
