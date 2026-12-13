"use client";

import { useEffect, useState } from "react";
import { LineButton } from "@/components/line-button";
import { cn } from "@/lib/utils";

/*
  スマホだけ：画面下に固定の「LINEで無料相談」
  - ヒーローのボタンが見えている間と、お問い合わせ欄が見えている間は隠す（ボタンが重ならないように）
  - body の下に余白を取っているので、フッターの文字にもかぶらない
*/
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    let heroVisible = true;
    let contactVisible = false;
    const update = () => setShow(!heroVisible && !contactVisible);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === hero) heroVisible = e.isIntersecting;
          if (e.target === contact) contactVisible = e.isIntersecting;
        }
        update();
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    if (hero) observer.observe(hero);
    if (contact) observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-paper/90 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md transition-[transform,opacity] duration-300 md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
      aria-hidden={!show}
      inert={!show}
    >
      <LineButton size="md" className="w-full" />
    </div>
  );
}
