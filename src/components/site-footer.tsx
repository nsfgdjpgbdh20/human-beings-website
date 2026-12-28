import { Footer } from "@/design/blocks";
import { COMPANY, CONTACT_HREF, EXTERNAL_LINKS, NAV_ITEMS } from "@/lib/site";

export function SiteFooter() {
  return (
    <Footer
      name="Human Beings"
      nav={[
        ...NAV_ITEMS,
        { label: "n8n導入・構築支援", href: "/n8n" },
        { label: "ご相談窓口", href: CONTACT_HREF },
        { label: "プライバシーポリシー", href: "/privacy-policy" },
      ]}
      socials={[
        { label: "X", href: EXTERNAL_LINKS.x, icon: "x" },
        { label: "note", href: EXTERNAL_LINKS.note, icon: "note" },
      ]}
      copyright={`© ${new Date().getFullYear()} ${COMPANY.name}`}
    />
  );
}
