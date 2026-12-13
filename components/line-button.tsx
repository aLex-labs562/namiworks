import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px] gap-1.5 [&_svg]:size-4",
  md: "h-12 px-6 text-[15px] gap-2 [&_svg]:size-5",
  lg: "h-14 px-8 text-[16px] gap-2.5 [&_svg]:size-5 md:h-16 md:px-10 md:text-[17px]",
};

/** LINE で無料相談ボタン（ページで唯一の「緑」のボタン） */
export function LineButton({
  size = "md",
  label = site.line.label,
  className,
}: {
  size?: Size;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={site.line.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-line font-bold tracking-[0.02em] whitespace-nowrap text-white",
        "shadow-[0_6px_18px_-6px_rgb(6_199_85/0.55)] transition-[background-color,transform,box-shadow] duration-200",
        "hover:-translate-y-0.5 hover:bg-line-deep hover:shadow-[0_10px_24px_-8px_rgb(6_199_85/0.6)] active:translate-y-0",
        sizes[size],
        className,
      )}
    >
      <MessageCircle aria-hidden strokeWidth={2.2} />
      <span>{label}</span>
      <span className="sr-only">（LINEが新しいタブで開きます）</span>
    </a>
  );
}
