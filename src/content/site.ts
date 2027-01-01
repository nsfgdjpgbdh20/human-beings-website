import type { SiteContent } from "@/design/site";

// 会社サイトの文章と会社情報。項目の名前と並びは個人サイトの src/content/site.ts と同じ（型は src/design/site.tsx）。
// 未確認の情報（所在地・実績・効果の数値など）は推測で埋めない。

// 問い合わせはトップの最後にある1か所だけ。/contact へのアクセスは src/pages/contact.ts でここへ送る
const contactLink = { label: "お問い合わせ", href: "/#contact" };
/** どのページから来た相談かを件名で分かるようにする */
export const contactHref = (topic: "ai-shain" | "n8n") => `/?topic=${topic}#contact`;

const name = "株式会社Human Beings";
const nav = [
  { label: "事業内容", href: "/#services" },
  { label: "会社概要", href: "/#company" },
];

export const company = {
  representative: "中山 舜",
  business: "AI導入支援（AI社員くん）、業務自動化、Webアプリ開発、業務システム開発、広告運用代行",
};
export const n8nCreatorUrl = "https://n8n.io/creators/nakayama/";
export const noteUrl = "https://note.com/humanbeings_inc";

export const site = {
  name,
  nameEn: "Human Beings Inc.",
  wordmark: "Human Beings",
  tagline: "AI導入・業務自動化・システム開発",
  copyright: name,
  url: "https://www.humanbeings.co.jp",
  title: "株式会社Human Beings | AI導入・業務自動化・システム開発",
  description:
    "日々の集計や分析の自動化から、広告運用、業務システム開発まで支援します。企業専用AIエージェント「AI社員くん」、n8n等による業務自動化、Webアプリ開発を設計から運用まで一貫対応。",
  logo: { src: "/hb-logo-mark.png", width: 256, height: 185 },
  nav,
  contactLink,
  footerNav: [
    { en: "Services", label: "事業内容", href: "/#services" },
    { en: "Process", label: "進め方", href: "/#process" },
    { en: "Company", label: "会社概要", href: "/#company" },
    { en: "Contact", ...contactLink },
  ],
  footerLinks: [{ label: "プライバシーポリシー", href: "/privacy-policy" }],
  socialLinks: [
    { label: "X", href: "https://x.com/humanbeings_inc", icon: "x" },
    { label: "note", href: noteUrl, icon: "note" },
    { label: "個人サイト", href: "https://shunnakayama.jp/", icon: "person" },
  ],
  shareImage: "/og-image.png",
  appleIcon: "/apple-icon.png",
  verification: "latX6bY3OPEjCCmdl4OjuwrVW4qRqpB9ybla3Q3nEKM",
  hero: {
    headline: ["AIとシステム開発で、", "企業の業務を自動化する。"],
    summary:
      "日々の集計や分析の自動化から、広告運用、業務システム開発まで。業務整理・実装・運用を、必要な範囲に絞ってお引き受けします。",
    actions: [{ label: "事業内容を見る", href: "/#services" }, contactLink],
    // 冒頭の業務画面に順に出す書類。中身は架空の表示例
    slips: [
      { done: "週次レポート", view: "report" },
      {
        done: "返信の下書き",
        view: "text",
        text: "お問い合わせありがとうございます。\nご希望の日時を確認いたしました。\n14日（水）13時30分からご案内できます。\nご都合はいかがでしょうか。",
      },
      {
        done: "予約台帳",
        view: "table",
        rows: [["10:00", "初回相談", "確定"], ["11:30", "打ち合わせ", "確定"], ["13:30", "初回相談", "調整中"], ["16:00", "見学", "確定"]],
      },
      {
        done: "社内の申請書",
        view: "table",
        rows: [["備品の購入", "モニター 2台", "記入済み"], ["出張", "大阪 1泊2日", "記入済み"], ["研修の参加", "オンライン", "記入済み"]],
      },
      {
        done: "顧客台帳",
        view: "table",
        rows: [["A社", "見積もりを送付", "返信待ち"], ["B社", "初回の打ち合わせ", "日程確定"], ["C社", "契約の更新", "来月"], ["D社", "資料の送付", "完了"]],
      },
    ],
  },
  gallery: {
    id: "services",
    title: "事業内容",
    en: "Services",
    lead: "AIエージェントの本格導入から、スポットの業務自動化やWebアプリ開発まで、課題の大きさに合わせてご支援します。",
    items: [
      {
        title: "AI導入支援・AI社員くん",
        body: [
          "いつものチャットに配属し、定型業務の下書きや定期報告を担う会社専用のAIエージェントを構築します。",
          "導入時の研修から運用改善まで一貫して支援します。",
        ],
        meta: "初期構築 100万円〜、運用 月5万円〜（税別）",
        picture: "chat",
        tone: "sub",
        href: "/ai-shain",
        linkLabel: "AI社員くんの詳細を見る",
      },
      {
        title: "業務自動化・システム連携",
        body: [
          "n8n・Dify・GAS・各種APIなどを使い、問い合わせの下書き作成や、フォームとシートの連携、データの集計と分析など、日々の手作業を自動化します。",
        ],
        meta: "対象業務・連携先に応じて個別にお見積もり",
        picture: "flow",
        tone: "ground",
        href: "/n8n",
        linkLabel: "自動化の詳細を見る",
      },
      {
        title: "Webアプリ・業務システム開発",
        body: [
          "予約・回数券管理や顧客台帳、社内申請ツールなど、スプレッドシートでは扱いにくくなった業務をWebアプリとして設計・開発します。",
        ],
        meta: "対象範囲・仕様に応じて個別にお見積もり",
        picture: "system",
        tone: "tint",
        href: contactLink.href,
        linkLabel: "開発について問い合わせる",
      },
    ],
  },
  figures: {
    id: "process",
    title: "進め方",
    en: "Process",
    lead: [
      "範囲と受入条件を合意してから構築に進みます。",
      "品質を保つため、同時にお引き受けする構築案件の数を限っています。既製ツールの方が合う場合は、その旨を正直にお伝えします。",
    ],
    items: [
      { mark: "1", title: "ヒアリング・整理", text: "対象の業務や使用ツール、人が確認すべき点を整理します。" },
      { mark: "2", title: "範囲とお見積もり", text: "実装範囲と受入条件をすり合わせ、費用と期間をご提示します。" },
      { mark: "3", title: "実装・動作検証", text: "合意した仕様で構築し、実務に近い条件で動作を確かめます。" },
      { mark: "4", title: "引き渡し・運用", text: "操作手順書をお渡しし、必要に応じて保守や改善を行います。" },
    ],
  },
  facts: {
    id: "company",
    title: "会社概要",
    en: "Company",
    rows: [
      { label: "会社名", body: [name] },
      { label: "代表者", body: [company.representative] },
      { label: "事業内容", body: [company.business] },
      {
        label: "ご相談・ご契約",
        body: ["ご相談からご契約まで、当社が直接お引き受けします。秘密保持契約（NDA）にも対応しています。"],
      },
    ],
  },
  contact: {
    lead: "手作業を減らしたい業務を、お聞かせください。対応できる範囲と費用の目安をご案内します。要件が固まる前の段階でもお気軽にお問い合わせください。",
    example: "毎週のレポート集計を自動化したい／予約や顧客の管理をシステムにしたい",
    replyTime: "通常2〜3営業日以内を目安",
  },
} satisfies SiteContent;
