// サイト全体で使う会社情報とナビゲーション。
// 未確認の情報（所在地・実績・効果の数値など）は推測で埋めない。

export const SITE_URL = "https://www.humanbeings.co.jp";

export const COMPANY = {
  name: "株式会社Human Beings",
  nameEn: "Human Beings Inc.",
  representative: "中山 舜",
  business:
    "AI導入支援・AI社員くんの開発運用、業務自動化・システム連携、Webアプリ・業務システム開発、制作会社・広告代理店との協業開発",
} as const;

export const NAV_ITEMS = [
  { name: "事業内容", href: "/#services" },
  { name: "協業パートナー", href: "/#partner" },
  { name: "AI社員くん", href: "/ai-shain" },
  { name: "会社情報", href: "/#company" },
] as const;

export const CONTACT_HREF = "/contact";
export const PARTNER_CONTACT_HREF = "/contact?topic=partner";

export const EXTERNAL_LINKS = {
  n8nCreator: "https://n8n.io/creators/nakayama/",
  note: "https://note.com/humanbeings_ai",
  instagram: "https://www.instagram.com/humanbeings_ai/",
} as const;
