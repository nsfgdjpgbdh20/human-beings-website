import { Fragment, type ReactNode } from "react";
import {
  ContactSection,
  Facts,
  Figures,
  Footer,
  Gallery,
  Hero,
  SectionHead,
  SmartLink,
  type GalleryItem,
  type RowItem,
  type Social,
} from "./blocks";
import { SweepFace } from "./arrow";
import { Header, type MenuLink, type NavLink } from "./header";
import { Scene, type Slip } from "./scene";

type Section = { id: string; title: string; en: string };

/** 表の1行。body は1つずつ段落になり、最後にリンクを1つ置ける */
export type FactRow = { label: string; body: readonly string[]; link?: NavLink };

/** 両サイトの src/content/site.ts が必ず持つ項目。どちらも同じ名前・同じ並びで書く */
export type SiteContent = {
  name: string;
  nameEn: string;
  /** フッターのロゴの横（ロゴがなければロゴの代わり）に出す英字の名前 */
  wordmark: string;
  /** フッターで名前の下に置く、仕事の内容の短い説明 */
  tagline: string;
  copyright: string;
  url: string;
  title: string;
  description: string;
  logo?: { src: string; width: number; height: number };
  nav: readonly NavLink[];
  contactLink: NavLink;
  /** フッターとスマホのメニューに大きく並べる項目 */
  footerNav: readonly MenuLink[];
  /** フッターの最下段に小さく並べるリンク */
  footerLinks: readonly NavLink[];
  socialLinks: readonly Social[];
  shareImage: string;
  appleIcon: string;
  verification: string;
  hero: { headline: readonly string[]; summary: string; actions: readonly NavLink[]; slips: readonly Slip[] };
  gallery: Section & { lead: string; items: readonly GalleryItem[] };
  figures: Section & { lead?: readonly string[]; items: readonly RowItem[] };
  facts: Section & { rows: readonly FactRow[] };
  /** replyTime のあとに「にメールでご返信します。」と続く */
  contact: { lead: string; example: string; replyTime: string };
};

export function SiteHeader({ site }: { site: Pick<SiteContent, "name" | "logo" | "nav" | "contactLink" | "footerNav" | "footerLinks"> }) {
  return (
      <Header
        brand={
          <>
            {site.logo ? <img {...site.logo} alt="" aria-hidden="true" /> : null}
            {site.name}
          </>
        }
        homeLabel={`${site.name} トップページ`}
        nav={site.nav}
        contact={site.contactLink}
        menu={site.footerNav}
        links={site.footerLinks}
      />
  );
}

export function SiteFooter({ site }: { site: SiteContent }) {
  return (
      <Footer
        name={site.name}
        wordmark={site.wordmark}
        tagline={site.tagline}
        logo={site.logo}
        homeLabel={`${site.name} トップページ`}
        nav={site.footerNav}
        links={site.footerLinks}
        socials={site.socialLinks}
        copyright={`© ${new Date().getFullYear()} ${site.copyright}`}
      />
  );
}

export function SiteFrame({ children }: { site: SiteContent; children: ReactNode }) {
  return <main id="main">{children}</main>;
}

/**
 * トップページ。並びは両サイトとも、冒頭→一覧→数字・手順→表→問い合わせ。
 * 片方にだけある内容は、一覧の下（galleryNote）、一覧の次の区画（extra）、表の横（factsSide）に差し込む。
 */
export function HomePage({
  site,
  form,
  galleryNote,
  extra,
  factsSide,
}: {
  site: SiteContent;
  form: ReactNode;
  galleryNote?: ReactNode;
  extra?: ReactNode;
  factsSide?: ReactNode;
}) {
  const { hero, gallery, figures, facts } = site;
  return (
    <SiteFrame site={site}>
      <Hero
        lines={hero.headline}
        lead={hero.summary}
        actions={hero.actions.map((action, i) => (
          <SmartLink key={action.href} href={action.href} className={i ? "d-btn d-btn--sub d-sweep" : "d-btn d-sweep"}>
            {action.label}
            <SweepFace />
          </SmartLink>
        ))}
        scene={<Scene slips={hero.slips} />}
      />

      <section id={gallery.id} className="d-section" aria-labelledby={`${gallery.id}-title`}>
        <div className="d-wrap">
          <SectionHead id={`${gallery.id}-title`} title={gallery.title} en={gallery.en}>
            <p className="d-lead">{gallery.lead}</p>
          </SectionHead>
          <Gallery items={gallery.items} />
          {galleryNote}
        </div>
      </section>

      {extra}

      <Figures {...figures} />

      <Facts
        id={facts.id}
        title={facts.title}
        en={facts.en}
        side={factsSide}
        rows={facts.rows.map(
          (row) =>
            [
              row.label,
              <Fragment key={row.label}>
                {row.body.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {row.link ? (
                  <p>
                    <SmartLink href={row.link.href} className="d-link">
                      {row.link.label}
                    </SmartLink>
                  </p>
                ) : null}
              </Fragment>,
            ] as const,
        )}
      />

      <ContactSection lead={site.contact.lead}>{form}</ContactSection>
    </SiteFrame>
  );
}
