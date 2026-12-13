import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Check, Lock, Phone } from "lucide-react";
import { site } from "@/data/site";
import { SiteHeader } from "@/components/site-header";
import { MobileCta } from "@/components/mobile-cta";
import { RevealObserver } from "@/components/reveal-observer";
import { LineButton } from "@/components/line-button";
import { Faq } from "@/components/faq";
import { HeroWaves } from "@/components/hero-waves";
import { icons, InstagramIcon } from "@/components/icons";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { cn } from "@/lib/utils";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-8", className)}>{children}</div>;
}

/** 英語ラベル + 見出し + 短い線 (+ リード文) */
function SectionTitle({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <p
        className={cn(
          "text-[12px] font-bold tracking-[0.28em] uppercase md:text-[13px]",
          dark ? "text-sky" : "text-accent-blue",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-serif text-[26px] leading-[1.4] font-semibold tracking-[0.04em] md:text-[34px]",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      <span
        aria-hidden
        className={cn(
          "mt-5 block h-0.5 w-10 rounded-full",
          align === "center" && "mx-auto",
          dark ? "bg-white/25" : "bg-navy/20",
        )}
      />
      {lead && (
        <p className={cn("mt-5 text-[15px] md:text-[16px]", dark ? "text-ash" : "text-muted")}>{lead}</p>
      )}
    </div>
  );
}

export default function Home() {
  const { hero, reasons, works, pricing, flow, faq, about, contact } = site;
  const work = works.item;

  return (
    <>
      <RevealObserver />
      <SiteHeader />

      {/* overflow-x-clip：横から入るアニメーションで横スクロールが出ないように */}
      <main className="overflow-x-clip bg-paper">
        {/* 1. ヒーロー */}
        <section
          id="top"
          className="hero-bg relative flex min-h-[88svh] items-center overflow-hidden pt-(--header-h) text-ivory md:min-h-[92svh]"
        >
          <HeroWaves />
          <Container className="relative z-10 py-16 text-center md:py-24">
            <h1 className="font-serif text-[clamp(30px,8.4vw,60px)] leading-[1.35] font-semibold tracking-[0.04em] text-white">
              <TextGenerateEffect words={hero.title} />
            </h1>
            <p
              data-reveal
              style={delay(500)}
              className="mx-auto mt-6 max-w-[34em] text-[16px] leading-[1.9] text-ivory/90 md:mt-8 md:text-[19px]"
            >
              {hero.subtitle.map((line) => (
                <span key={line} className="inline-block">
                  {line}
                </span>
              ))}
            </p>

            <div
              data-reveal
              style={delay(700)}
              className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 md:mt-11"
            >
              <LineButton size="lg" className="w-full max-w-[340px] sm:w-auto" />
              <a
                href="#works"
                className="inline-flex h-14 w-full max-w-[340px] items-center justify-center rounded-full border border-ivory/60 px-8 text-[16px] font-medium text-ivory transition-colors hover:bg-white/10 sm:w-auto md:h-16"
              >
                {hero.secondaryLabel}
              </a>
            </div>

            <p data-reveal style={delay(800)} className="mt-5 text-[13px] text-ivory/75 md:text-[14px]">
              {hero.guarantee}
            </p>

            <ul
              data-reveal
              style={delay(900)}
              className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:mt-12"
            >
              {hero.badges.map((b) => (
                <li
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-[13px] text-ivory backdrop-blur-sm md:text-[14px]"
                >
                  <Check aria-hidden className="size-4 text-sky" strokeWidth={2.5} />
                  {b}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* 2. 業種の帯（クリーム） */}
        <section aria-label="対応している業種の例" className="border-b border-hairline bg-cream py-6 md:py-8">
          <InfiniteMovingCards
            speed="slow"
            items={site.businesses.map((b) => {
              const Icon = icons[b.icon];
              return {
                label: b.label,
                icon: Icon ? <Icon aria-hidden className="size-4 text-navy/60" /> : null,
              };
            })}
          />
        </section>

        {/* 3. 選ばれる理由（白）：左に見出し・右に縦のリスト */}
        <section id="reasons" className="bg-paper py-18 md:py-28">
          <Container className="grid items-start gap-10 md:grid-cols-[5fr_7fr] md:gap-16 lg:gap-24">
            <div data-reveal="left" className="md:sticky md:top-28">
              <SectionTitle eyebrow={reasons.eyebrow} title={reasons.title} lead={reasons.lead} />
            </div>

            <ol data-reveal="right" className="divide-y divide-hairline border-y border-hairline">
              {reasons.items.map((r, i) => {
                const Icon = icons[r.icon];
                return (
                  <li key={r.title} className="flex gap-5 py-7 md:gap-7 md:py-9">
                    <span className="grid size-14 shrink-0 place-items-center rounded-card bg-cream text-navy md:size-16">
                      {Icon && <Icon aria-hidden className="size-6 md:size-7" />}
                    </span>
                    <div>
                      <p className="font-serif text-[13px] font-semibold tracking-[0.12em] text-accent-blue">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-0.5 text-[18px] font-bold text-navy md:text-[20px]">{r.title}</h3>
                      <p className="mt-1.5 text-[15px] text-muted md:text-[16px]">{r.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Container>
        </section>

        {/* 4. 制作例（クリーム）：左に大きな画像・右に説明 */}
        <section id="works" className="bg-cream py-18 md:py-28">
          <Container>
            <div className="grid items-center gap-10 md:grid-cols-[7fr_5fr] md:gap-12 lg:gap-16">
              {/* ブラウザ風の枠 */}
              <a
                data-reveal="left"
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${work.title}を新しいタブで開く`}
                className="group block overflow-hidden rounded-card border border-navy/10 bg-paper shadow-lift transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgb(19_32_61/0.06),0_28px_56px_-16px_rgb(19_32_61/0.3)]"
              >
                <div aria-hidden className="flex items-center gap-3 border-b border-hairline bg-[#f3f1ec] px-4 py-2.5">
                  <span className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-navy/15" />
                    <span className="size-2.5 rounded-full bg-navy/15" />
                    <span className="size-2.5 rounded-full bg-navy/15" />
                  </span>
                  <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-paper px-3 py-1 text-[11px] text-muted">
                    <Lock className="size-3 shrink-0" />
                    <span className="truncate">{work.urlLabel}</span>
                  </span>
                  <span className="w-[42px]" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-soft">
                  <Image
                    src={work.image}
                    alt={`${work.title}のトップページ`}
                    fill
                    sizes="(min-width: 1200px) 660px, (min-width: 768px) 58vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </a>

              <div data-reveal="right">
                <SectionTitle eyebrow={works.eyebrow} title={works.title} />
                <h3 className="mt-7 text-[18px] leading-[1.6] font-bold text-navy md:text-[20px]">{work.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.95] text-ink/80 md:text-[16px]">{work.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="特徴">
                  {work.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-navy/15 bg-paper px-3.5 py-1 text-[13px] font-medium text-navy"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-navy px-7 text-[15px] font-bold text-white transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-navy-soft"
                >
                  {work.button}
                  <ArrowUpRight aria-hidden className="size-4.5" />
                  <span className="sr-only">（新しいタブで開きます）</span>
                </a>
              </div>
            </div>

            {/* 無料デモの案内 */}
            <div
              data-reveal
              className="mt-14 flex flex-col items-center gap-6 rounded-card border border-hairline bg-paper px-6 py-8 text-center shadow-soft md:mt-20 md:flex-row md:justify-between md:px-12 md:py-10 md:text-left"
            >
              <p className="text-[17px] leading-[1.7] font-bold text-navy md:text-[21px]">{works.cta}</p>
              <LineButton size="lg" />
            </div>
          </Container>
        </section>

        {/* 5. 料金プラン（白）：中央そろえ */}
        <section id="pricing" className="bg-paper py-18 md:py-28">
          <Container>
            <div data-reveal className="mb-12 md:mb-16">
              <SectionTitle eyebrow={pricing.eyebrow} title={pricing.title} lead={pricing.lead} align="center" />
            </div>

            <ul className="mx-auto grid max-w-[1080px] gap-6 md:grid-cols-3 md:items-center md:gap-5 lg:gap-7">
              {pricing.plans.map((p, i) => (
                <li key={p.name} data-reveal style={delay(i * 120)} className={cn(p.featured && "md:z-10")}>
                  <div
                    className={cn(
                      "relative rounded-card border p-7 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1.5 md:p-8",
                      p.featured
                        ? "plan-glow border-sky/40 bg-navy pt-10 text-ivory hover:border-sky/80 md:scale-[1.05] md:py-11"
                        : "border-hairline bg-paper text-ink shadow-soft hover:border-navy/35 hover:shadow-lift",
                    )}
                  >
                    {p.featured && (
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-line px-4 py-1 text-[13px] font-bold tracking-[0.08em] whitespace-nowrap text-white shadow-[0_4px_12px_-4px_rgb(6_199_85/0.6)]">
                        ★ {pricing.featuredLabel}
                      </span>
                    )}
                    <h3 className={cn("text-[22px] font-bold", p.featured ? "text-white" : "text-navy")}>
                      {p.name}
                    </h3>
                    <p className={cn("mt-1.5 text-[14px] leading-[1.7]", p.featured ? "text-ash" : "text-muted")}>
                      {p.target}
                    </p>

                    <div className={cn("mt-6 border-t pt-5", p.featured ? "border-navy-line" : "border-hairline")}>
                      <p className={cn("text-[13px]", p.featured ? "text-ash" : "text-muted")}>
                        <span className="sr-only">通常価格</span>
                        <span aria-hidden>通常 </span>
                        <s>{p.regular}円</s>
                      </p>
                      <p className="mt-0.5 flex items-baseline gap-1">
                        <span className="sr-only">特別価格</span>
                        <span
                          className={cn(
                            "font-sans text-[40px] leading-none font-bold tracking-[0.01em] md:text-[42px]",
                            p.featured ? "text-white" : "text-navy",
                          )}
                        >
                          {p.price}
                        </span>
                        <span className={cn("text-[16px] font-bold", p.featured ? "text-white" : "text-navy")}>円</span>
                        <span className={cn("ml-1 text-[12px]", p.featured ? "text-ash" : "text-muted")}>（税込）</span>
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-[15px] leading-[1.6]">
                          <Check
                            aria-hidden
                            strokeWidth={2.75}
                            className={cn("mt-0.5 size-[18px] shrink-0", p.featured ? "text-sky" : "text-navy")}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-10 text-center md:mt-14">
              <p className="text-[13px] text-muted md:text-[14px]">{pricing.note}</p>
              <p className="mt-1.5 text-[13px] text-muted md:text-[14px]">{pricing.option}</p>
              <LineButton size="lg" label={pricing.cta} className="mt-8 max-w-full px-6 text-[15px] md:px-10" />
            </div>
          </Container>
        </section>

        {/* 6. 制作の流れ（紺）：左に見出し・PC は横、スマホは縦 */}
        <section id="flow" className="bg-navy py-18 text-ivory md:py-28">
          <Container>
            <div data-reveal="left">
              <SectionTitle eyebrow={flow.eyebrow} title={flow.title} tone="dark" className="mb-12 md:mb-16" />
            </div>

            <div data-reveal className="relative">
              {/* 線（スマホは縦、PC は横）。1番目の丸の中心から4番目の丸の中心まで */}
              <span
                aria-hidden
                className="flow-line absolute top-6 bottom-10 left-[23px] w-0.5 rounded-full bg-white/25 md:top-[23px] md:right-[calc(25%-42px)] md:bottom-auto md:left-6 md:h-0.5 md:w-auto"
              />
              <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
                {flow.steps.map((s, i) => (
                  <li
                    key={s.title}
                    data-reveal
                    style={delay(250 + i * 300)}
                    className="flex items-start gap-5 md:flex-col md:gap-5"
                  >
                    <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-paper font-serif text-[18px] font-semibold text-navy ring-6 ring-navy">
                      {i + 1}
                    </span>
                    <div className="pt-2 md:pt-0 md:pr-4">
                      <p className="text-[12px] font-bold tracking-[0.2em] text-sky">STEP {i + 1}</p>
                      <h3 className="mt-1 text-[16px] leading-[1.6] font-bold text-white md:text-[17px]">{s.title}</h3>
                      {s.note && (
                        <p className="mt-2 inline-block rounded-full bg-white/10 px-3 py-0.5 text-[13px] text-ash">
                          {s.note}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        {/* 7. よくある質問（白）：左に見出しと LINE・右にアコーディオン */}
        <section id="faq" className="bg-paper py-18 md:py-28">
          <Container className="grid items-start gap-10 md:grid-cols-[4fr_7fr] md:gap-14 lg:gap-20">
            <div data-reveal="left" className="md:sticky md:top-28">
              <SectionTitle eyebrow={faq.eyebrow} title={faq.title} lead={faq.lead} />
              {/* スマホは下の固定ボタンがあるので非表示 */}
              <LineButton size="md" className="mt-7 hidden md:inline-flex" />
            </div>
            <div data-reveal="right">
              <Faq items={faq.items} />
            </div>
          </Container>
        </section>

        {/* 8. NamiWorksについて（クリーム）：左に文章・右にロゴ（スマホはロゴが上） */}
        <section id="about" className="bg-cream py-18 md:py-28">
          <Container className="grid items-center gap-10 md:grid-cols-[7fr_5fr] md:gap-16 lg:gap-24">
            <div data-reveal="left">
              <SectionTitle eyebrow={about.eyebrow} title={about.title} />
              <div className="mt-7 space-y-4 text-[15px] leading-[2] text-ink/85 md:text-[16px]">
                {about.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <div data-reveal="right" className="order-first md:order-none">
              <Image
                src={about.image}
                alt="NamiWorks のロゴ（波のマーク）"
                width={608}
                height={608}
                sizes="(min-width: 768px) 400px, 70vw"
                className="mx-auto aspect-square w-[min(70vw,300px)] rounded-card shadow-lift md:mr-0 md:w-full md:max-w-[400px]"
              />
            </div>
          </Container>
        </section>

        {/* 9. お問い合わせ（紺・全幅）：中央そろえ */}
        <section id="contact" className="hero-bg py-20 text-center text-ivory md:py-32">
          <Container>
            <div data-reveal>
              <SectionTitle
                eyebrow={contact.eyebrow}
                title={contact.title}
                tone="dark"
                align="center"
                className="[&_h2]:text-[clamp(24px,6.6vw,40px)]"
              />
              <p className="mx-auto mt-6 max-w-[30em] text-[15px] text-ivory/85 md:text-[17px]">{contact.text}</p>
              <LineButton size="lg" className="mt-9 w-full max-w-[360px] md:mt-11 md:w-auto" />

              <ul className="mt-9 flex flex-col items-center justify-center gap-3 text-[15px] sm:flex-row sm:gap-8">
                <li>
                  <a
                    href={site.instagram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2 text-ivory/90 underline-offset-4 hover:text-white hover:underline"
                  >
                    <InstagramIcon className="size-5" />
                    {site.instagram.label}
                    <span className="sr-only">（新しいタブで開きます）</span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.phone.href}
                    className="inline-flex items-center gap-2 py-2 text-ivory/90 underline-offset-4 hover:text-white hover:underline"
                  >
                    <Phone aria-hidden className="size-5" />
                    <span>
                      <span className="sr-only">電話 </span>
                      {site.phone.display}
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </Container>
        </section>
      </main>

      {/* 10. フッター */}
      <footer className="bg-navy-deep py-8 text-center text-[13px] text-ash">
        <p>
          <a href="#top" className="font-serif text-[15px] font-semibold text-ivory">
            {site.name}
          </a>
          <span aria-hidden className="mx-2">
            ・
          </span>
          <small className="text-[13px]">{site.footer.copyright}</small>
        </p>
      </footer>

      <MobileCta />
    </>
  );
}
