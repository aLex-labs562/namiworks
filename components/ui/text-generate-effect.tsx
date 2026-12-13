"use client";

import { useEffect } from "react";
import { stagger, useAnimate, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/*
  Aceternity の text-generate-effect を日本語向けに調整したもの。
  日本語には単語の間にスペースがないので、区切りは配列で渡す（例: ["伊賀の", "お店の", …]）。
  - 文字は最初から HTML に入っている（検索エンジン・JS なしでも読める）
  - 「動きを減らす」設定のときはすぐに表示
*/
export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.7,
}: {
  words: readonly string[];
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();

  useEffect(() => {
    animate(
      ".tge-word",
      { opacity: 1, filter: filter ? "blur(0px)" : "none" },
      { duration: reduce ? 0 : duration, delay: reduce ? 0 : stagger(0.18, { startDelay: 0.15 }) },
    );
  }, [animate, duration, filter, reduce]);

  return (
    <span ref={scope} className={cn("block", className)}>
      {words.map((word, idx) => (
        <span key={word + idx} className="tge-word inline-block">
          {word}
        </span>
      ))}
    </span>
  );
};
