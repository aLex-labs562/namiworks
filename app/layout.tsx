import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

// 日本語フォントはサブセットをプリロードできないため preload: false
const sans = Noto_Sans_JP({
  variable: "--font-noto-sans",
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
});

const serif = Noto_Serif_JP({
  variable: "--font-noto-serif",
  weight: ["500", "600"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: site.meta.title,
  description: site.meta.description,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: site.name,
    title: site.meta.title,
    description: site.meta.description,
    images: [{ url: site.meta.ogImage, width: 1200, height: 630, alt: site.meta.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.meta.title,
    description: site.meta.description,
    images: [{ url: site.meta.ogImage, width: 1200, height: 630, alt: site.meta.title }],
  },
};

export const viewport: Viewport = {
  themeColor: "#13203d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* JS が動くときだけフェードインを有効にする（JS なしでも内容は見える） */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
