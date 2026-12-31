// サイト全体で使う会社情報とナビゲーション。
// 未確認の情報（所在地・実績・効果の数値など）は推測で埋めない。

export const SITE_URL = "https://www.humanbeings.co.jp";

export const COMPANY = {
  name: "株式会社Human Beings",
  nameEn: "Human Beings Inc.",
  representative: "中山 舜",
  business: "AI導入支援（AI社員くん）、業務自動化、Webアプリ開発、業務システム開発、広告運用代行",
} as const;

export const NAV_ITEMS = [
  { label: "事業内容", href: "/#services" },
  { label: "会社概要", href: "/#company" },
] as const;

// 問い合わせはトップの最後にある1か所だけ。/contact へのアクセスは next.config.ts でここへ送る
export const CONTACT_HREF = "/#contact";
export const contactHref = (topic: "ai-shain" | "n8n") => `/?topic=${topic}#contact`;

export const EXTERNAL_LINKS = {
  n8nCreator: "https://n8n.io/creators/nakayama/",
  note: "https://note.com/humanbeings_inc",
  representative: "https://shunnakayama.jp/",
  x: "https://x.com/humanbeings_inc",
} as const;
