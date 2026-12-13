"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
  Aceternity の infinite-moving-cards を、短いラベル（業種など）用に調整したもの。
  - 複製は JSX で作り、読み上げでは1回だけ読まれるように aria-hidden
  - 「動きを減らす」設定のときは止まって、折り返して並ぶ
*/
export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: readonly { label: string; icon?: ReactNode }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const duration = { fast: "20s", normal: "36s", slow: "70s" }[speed];

  // 項目が少なくても横に広い画面で途切れないよう、1セットを2周分にする
  const set = [...items, ...items];

  const renderItems = (copy: boolean) =>
    set.map((item, i) => {
      const extra = copy || i >= items.length;
      return (
      <li
        key={(copy ? "c-" : "") + item.label + i}
        aria-hidden={extra || undefined}
        className={cn(
          "flex shrink-0 items-center gap-2.5 rounded-full border border-hairline bg-paper px-5 py-2.5 text-[15px] font-medium text-navy shadow-soft",
          extra && "motion-reduce:hidden",
        )}
      >
        {item.icon}
        {item.label}
      </li>
      );
    });

  return (
    <div
      className={cn(
        "relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)] motion-reduce:[mask-image:none]",
        className,
      )}
      style={
        {
          "--animation-duration": duration,
          "--animation-direction": direction === "left" ? "forwards" : "reverse",
        } as CSSProperties
      }
    >
      <ul
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-3 animate-scroll",
          "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {renderItems(false)}
        {renderItems(true)}
      </ul>
    </div>
  );
};
