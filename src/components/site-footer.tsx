import { Footer } from "@/design/blocks";
import { COMPANY, CONTACT_HREF, EXTERNAL_LINKS } from "@/lib/site";

export function SiteFooter() {
  return (
    <Footer
      name="Human Beings"
      nav={[
        { label: "事業内容", href: "/#services" },
        { label: "n8n導入・構築支援", href: "/n8n" },
        { label: "会社概要", href: "/#company" },
        { label: "プライバシーポリシー", href: "/privacy-policy" },
        { label: "お問い合わせ", href: CONTACT_HREF },
      ]}
      socials={[
        { label: "X", href: EXTERNAL_LINKS.x, icon: "x" },
        { label: "note", href: EXTERNAL_LINKS.note, icon: "note" },
        { label: "代表 中山 舜のサイト", href: EXTERNAL_LINKS.representative, icon: "person" },
      ]}
      copyright={`© ${new Date().getFullYear()} ${COMPANY.name}`}
    />
  );
}
