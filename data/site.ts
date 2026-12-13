/*
  NamiWorks サイトの文章・リンク・料金はすべてここで編集できます。
  （コンポーネント側を触らなくても、このファイルだけで内容を変えられます）
*/

export const site = {
  name: "NamiWorks",

  // 公開するドメインが決まったらここに入れてください（例: "https://namiworks.jp"）。
  // SNS でシェアされたときの画像（OGP）の URL に使います。
  url: "",

  meta: {
    title: "NamiWorks｜小さなお店のホームページ制作・伊賀から全国対応",
    description:
      "伊賀市を中心に、お店のホームページを制作。スマホで見やすく月額費用0円。まずは無料でデモをお作りします。全国オンライン対応。",
    // SNS でシェアされたときの画像（public/og.png・1200×630）
    ogImage: "/og.png",
  },

  line: {
    href: "https://lin.ee/YQLBibi",
    label: "LINEで無料相談",
  },
  instagram: {
    href: "https://www.instagram.com/namiworks_jp/",
    label: "Instagram",
  },
  phone: {
    display: "080-6052-3721",
    href: "tel:08060523721",
  },

  // ヘッダーのリンク（id は各セクションの id と同じにする）
  nav: [
    { id: "works", label: "制作例" },
    { id: "pricing", label: "料金" },
    { id: "flow", label: "流れ" },
    { id: "faq", label: "よくある質問" },
    { id: "contact", label: "お問い合わせ" },
  ],

  hero: {
    // 文字が順番に浮かび上がる単位で区切っています
    title: ["小さな", "お店の", "ホームページ、", "作ります。"],
    subtitle: ["伊賀から全国へ。", "スマホで見やすく、月額費用0円。", "まずは無料でデモを作ります。"],
    secondaryLabel: "制作例を見る",
    // ボタンの下の小さな一文（デモの保証）
    guarantee: "デモを見て気に入らなければ、費用は一切かかりません。",
    badges: ["月額0円", "無料デモ", "全国オンライン対応"],
  },

  // 流れる帯（icon は components/business-strip.tsx の名前）
  businesses: [
    { label: "カフェ", icon: "cafe" },
    { label: "飲食店", icon: "restaurant" },
    { label: "美容室", icon: "salon" },
    { label: "ネイル", icon: "nail" },
    { label: "整体", icon: "body" },
    { label: "教室", icon: "school" },
    { label: "工務店", icon: "builder" },
  ],

  // eyebrow = 見出しの上の小さな英語ラベル
  reasons: {
    eyebrow: "REASONS",
    title: "選ばれる理由",
    lead: "NamiWorksが選ばれる3つの理由",
    items: [
      {
        icon: "yen",
        title: "月額費用0円",
        text: "サーバー代などの毎月の費用はかかりません。",
      },
      {
        icon: "demo",
        title: "無料でデモを作ります",
        text: "お店用のデモを見てから決められます。",
      },
      {
        icon: "phone",
        title: "スマホで見やすい",
        text: "メニュー・営業時間・アクセスがすぐわかります。",
      },
    ],
  },

  works: {
    eyebrow: "WORKS",
    title: "制作例",
    item: {
      title: "古民家カフェ こもれび（コンセプトサイト）",
      description:
        "古民家カフェをイメージしたコンセプトサイト。メニュー・営業時間・アクセスがスマホでひと目でわかるデザインです。",
      tags: ["カフェ", "スマホ対応", "予約導線"],
      image: "/images/works/komorebi.jpg",
      href: "https://komorebi-demo-pct.pages.dev/",
      urlLabel: "komorebi-demo-pct.pages.dev",
      button: "サイトを見る",
    },
    cta: "あなたのお店のデモも、無料でお作りします。",
  },

  pricing: {
    eyebrow: "PRICE",
    title: "料金プラン",
    lead: "制作費は最初の1回だけ。毎月の費用はかかりません。",
    plans: [
      {
        name: "ライト",
        target: "まずはお店の情報をネットに載せたい方に",
        price: "19,800",
        regular: "29,800",
        featured: false,
        features: [
          "1ページのホームページ",
          "スマホ対応",
          "電話・LINE・地図ボタン",
          "初年度ドメイン込み",
        ],
      },
      {
        name: "スタンダード",
        target: "新しいお客さんを増やしたいお店に",
        price: "29,800",
        regular: "50,000",
        featured: true,
        features: [
          "メニュー・料金・お店紹介など複数ページ",
          "Googleで見つけてもらいやすい設定",
          "お問い合わせフォーム",
          "初年度ドメイン込み",
        ],
      },
      {
        name: "プレミアム",
        target: "しっかり集客したい・お店の魅力を伝えたい方に",
        price: "49,800",
        regular: "80,000",
        featured: false,
        features: [
          "スタンダードの内容すべて",
          "写真・文章づくりのサポート",
          "Googleマップ（ビジネスプロフィール）の設定",
          "予約・お知らせなどの機能",
        ],
      },
    ],
    featuredLabel: "おすすめ",
    note: "すべて税込・月額費用0円・お支払いは着手時50%／納品時50%",
    option: "オプション：更新おまかせ 月3,000円（ご希望の方のみ）",
    cta: "どのプランがいいか、LINEで相談する",
  },

  flow: {
    eyebrow: "FLOW",
    title: "制作の流れ",
    steps: [
      { title: "LINEで相談", note: "無料" },
      { title: "お店用のデモを無料で作成", note: "この時点では費用はかかりません" },
      { title: "内容を決めて制作", note: "目安1〜2週間" },
      { title: "公開・1か月の無料サポート", note: "" },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "よくある質問",
    lead: "ご不明な点はお気軽にご相談ください",
    items: [
      {
        q: "パソコンやネットが苦手でも大丈夫ですか？",
        a: "はい、大丈夫です。必要なことは全部こちらで行います。写真や情報をLINEで送っていただくだけでOKです。",
      },
      {
        q: "毎月の費用はかかりますか？",
        a: "かかりません。2年目からドメイン（ホームページの住所）の更新費用、年1,500〜3,000円程度のみです。",
      },
      {
        q: "デモは本当に無料ですか？",
        a: "はい、無料です。デモを見て気に入っていただけた場合のみ、ご依頼ください。無理な営業はしません。",
      },
      {
        q: "支払いはいつですか？",
        a: "制作を始めるときに50%、完成・公開のときに残りの50%です。お振込みでお願いしています。",
      },
      {
        q: "どのくらいでできますか？",
        a: "写真や情報がそろってから、約1〜2週間が目安です。",
      },
      {
        q: "公開後に修正はできますか？",
        a: "公開後1か月は不具合の修正を無料で対応します。その後の更新は「更新おまかせ（月3,000円）」、または1回ごとのご依頼も可能です。",
      },
      {
        q: "ドメインは誰のものになりますか？",
        a: "お店（お客様）の名義で取得します。",
      },
      {
        q: "伊賀以外でも頼めますか？",
        a: "はい。LINEやビデオ通話で、全国どこでも対応しています。",
      },
    ],
  },

  about: {
    eyebrow: "ABOUT",
    title: "NamiWorksについて",
    image: "/images/namiworks-mark-lg.png",
    text: [
      "NamiWorks代表の小波津（こはつ）です。ペルー出身、伊賀市在住。大学でシステム工学を学びながら、お店のホームページを作っています。",
      "日本語・スペイン語・英語に対応できるので、海外のお客さんや外国人オーナーのお店のホームページもお手伝いできます。",
      "まだまだ勉強中ですが、一つひとつ丁寧に作ります。お気軽にご相談ください。",
    ],
  },

  contact: {
    eyebrow: "CONTACT",
    title: "まずは、無料でご相談ください。",
    text: "お店のデモを無料でお作りします。見るだけでも大丈夫です。",
  },

  footer: {
    copyright: "© 2026 NamiWorks",
  },
} as const;

export type Site = typeof site;
