"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { LineButton } from "@/components/line-button";
import { cn } from "@/lib/utils";

/*
  固定ヘッダー
  - ヒーローの上では透明・白い文字
  - スクロールすると白の半透明 + ぼかし + やわらかい影
  - 今いるセクションのリンクに印をつける
  - md 未満は ☰ メニュー（リンクを押すと閉じる）
*/
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // スクロールしたかどうか
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 今いるセクション（画面の上から 40% の線にかかっているもの）
  useEffect(() => {
    const sections = site.nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    // 最初のセクションより上に戻ったら印を消す
    const onTop = () => {
      const first = sections[0];
      if (first && window.scrollY + window.innerHeight * 0.4 < first.offsetTop) {
        setActive(null);
      }
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  // Esc でメニューを閉じる
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-(--header-h) transition-[background-color,box-shadow,color] duration-300",
        solid
          ? "bg-paper/85 text-navy shadow-[0_0_0_1px_rgb(19_32_61/0.05),0_6px_24px_rgb(19_32_61/0.08)] backdrop-blur-md"
          : "bg-transparent text-ivory",
      )}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center gap-3 px-4 max-[359px]:gap-2 max-[359px]:px-3 md:px-8">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="mr-auto shrink-0 font-serif text-[19px] font-semibold tracking-[0.03em] max-[359px]:text-[17px] md:text-[21px]"
        >
          {site.name}
        </a>

        {/* PC：セクションへのリンク */}
        <nav aria-label="ページ内リンク" className="hidden md:block">
          <ul className="flex items-center gap-1 text-[14px] lg:gap-2">
            {site.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex h-9 items-center rounded-full px-3 transition-[opacity,background-color] duration-200",
                      isActive ? "font-bold opacity-100" : "opacity-80 hover:opacity-100",
                      isActive && (solid ? "bg-navy/[0.07]" : "bg-white/12"),
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <LineButton
          size="sm"
          className="max-[359px]:px-3 max-[359px]:text-[12px] md:ml-2 lg:h-10 lg:px-5 lg:text-[14px]"
        />

        {/* スマホ：☰ */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full md:hidden"
        >
          <span aria-hidden className="relative block h-3.5 w-5">
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300",
                open ? "top-1.5 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute top-1.5 left-0 h-0.5 w-5 rounded bg-current transition-opacity duration-300",
                open ? "opacity-0" : "opacity-100",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300",
                open ? "top-1.5 -rotate-45" : "top-3",
              )}
            />
          </span>
        </button>
      </div>

      {/* スマホ：開いたメニュー */}
      <nav
        id="mobile-menu"
        aria-label="ページ内リンク"
        hidden={!open}
        className="border-t border-hairline bg-paper shadow-[0_12px_24px_-12px_rgb(19_32_61/0.2)] md:hidden"
      >
        <ul className="px-4 py-1">
          {site.nav.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="border-b border-hairline last:border-b-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "flex items-center justify-between py-4 text-[15px]",
                    isActive ? "font-bold text-navy" : "text-navy/75",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn("size-1.5 rounded-full bg-navy", isActive ? "opacity-100" : "opacity-0")}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
