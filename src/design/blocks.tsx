import type { CSSProperties, ReactNode } from "react";
import { SlideArrow } from "./arrow";
import type { MenuLink, NavLink } from "./header";
import { InView } from "./in-view";
import { Mini, Picture, type MiniName, type PictureName } from "./pictures";

type Tone = "ground" | "sub" | "ink" | "tint";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

/** 外部サイトは新しいタブで開き、そのことを読み上げでも伝える */
export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (!href.startsWith("http")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="d-sr">（新しいタブで開きます）</span>
    </a>
  );
}

/** 冒頭。画面いっぱいの色の面に、見出しと動く場面を重ねる */
export function Hero({ lines, lead, actions, scene }: { lines: readonly string[]; lead: string; actions: ReactNode; scene: ReactNode }) {
  return (
    <section className="d-hero d-mesh">
      {scene}
      <div className="d-hero__text">
        <h1 className="d-display">
          {lines.map((line, i) => (
            <span key={line} className="d-line" style={index(i)}>
              {line}
            </span>
          ))}
        </h1>
        <p className="d-lead">{lead}</p>
        <div className="d-actions">{actions}</div>
      </div>
    </section>
  );
}

/** 区画の見出し。en を渡すと、英字を大きく、日本語を小さく見せる */
export function SectionHead({ id, title, en, children, as: Tag = "h2" }: { id: string; title: string; en?: string; children?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <div className="d-head">
      <Title id={id} title={title} en={en} as={Tag} />
      {children ? <div className="d-head__side">{children}</div> : null}
    </div>
  );
}

function Title({ id, title, en, as: Tag = "h2" }: { id: string; title: string; en?: string; as?: "h1" | "h2" }) {
  return (
    <Tag id={id} className={en ? "d-title d-title--en" : "d-title"}>
      {en ? (
        <span className="d-en" lang="en">
          {en}
        </span>
      ) : null}
      <span>{title}</span>
    </Tag>
  );
}

export type GalleryItem = {
  title: string;
  kind?: string;
  body: readonly string[];
  meta?: string;
  picture: PictureName;
  tone: Tone;
  href?: string;
  linkLabel?: string;
};

/** 事業内容・制作例。広い画面では、次のカードが前のカードの上に重なっていく。指すとカード全体の色が変わり、どこを押しても開く */
export function Gallery({ items }: { items: readonly GalleryItem[] }) {
  return (
    <ul className="d-gallery">
      {items.map((item, i) => (
        <li key={item.title} className={`d-item d-tone--${item.tone}`} style={index(i)}>
          <div className="d-item__text">
            {item.kind ? <p className="d-tag">{item.kind}</p> : null}
            <h3 className="d-heading">{item.title}</h3>
            {item.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {item.meta ? <p className="d-item__meta">{item.meta}</p> : null}
            {item.href ? (
              <p className="d-item__link">
                <SmartLink href={item.href} className="d-btn d-btn--line">
                  {item.linkLabel}
                </SmartLink>
              </p>
            ) : null}
          </div>
          <InView className={`d-pic d-pic--${item.tone}`}>
            <Picture name={item.picture} />
          </InView>
          {item.href ? (
            <>
              {/* カード全体を押せるようにする面。読み上げとキー操作は上のボタンに任せる */}
              <a href={item.href} className="d-item__cover" tabIndex={-1} aria-hidden="true" {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} />
              <span className="d-item__arrow">
                <SlideArrow />
              </span>
            </>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export type MiniItem = { title: string; kind: string; body: string; picture: MiniName; tone: Tone; href: string };

export function MiniList({ items }: { items: readonly MiniItem[] }) {
  return (
    <ul className="d-minis">
      {items.map((item) => (
        <li key={item.title}>
          <SmartLink href={item.href} className={`d-mini d-tone--${item.tone}`}>
            <InView className={`d-pic d-pic--${item.tone}`}>
              <Mini name={item.picture} />
            </InView>
            <span className="d-mini__text">
              <span className="d-small">{item.kind}</span>
              <span className="d-mini__title">{item.title}</span>
              <span className="d-small">{item.body}</span>
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

export type RowItem = { mark: string; unit?: string; title: string; text: string };

/** 数字か手順を横に並べる区画。単位があれば実績の数字、なければ線でつないだ手順として見せる */
export function Figures({ id, title, en, lead, items }: { id: string; title: string; en?: string; lead?: string | readonly string[]; items: readonly RowItem[] }) {
  const steps = !items.some((item) => item.unit);
  return (
    <section id={id} className="d-section" aria-labelledby={`${id}-title`}>
      <div className="d-wrap">
        <SectionHead id={`${id}-title`} title={title} en={en}>
          {lead
            ? [lead].flat().map((text) => (
                <p key={text} className="d-lead">
                  {text}
                </p>
              ))
            : null}
        </SectionHead>
        <InView className={steps ? "d-figures d-figures--steps" : "d-figures"}>
          <ol>
            {items.map((item, i) => (
              <li key={item.title} className="d-figure" style={index(i)}>
                <p className="d-figure__mark">
                  {item.mark}
                  {item.unit ? <small>{item.unit}</small> : null}
                </p>
                <h3 className="d-figure__title">{item.title}</h3>
                <p className="d-figure__text">{item.text}</p>
              </li>
            ))}
          </ol>
        </InView>
      </div>
    </section>
  );
}

export type DayItem = { time: string; title: string; text: string; human?: string };

/** 時刻順の流れ。人が確認する場面には印を付ける */
export function DayRow({ id, title, lead, items }: { id: string; title: string; lead: string; items: readonly DayItem[] }) {
  return (
    <section id={id} className="d-section" aria-labelledby={`${id}-title`}>
      <div className="d-wrap">
        <SectionHead id={`${id}-title`} title={title}>
          <p className="d-lead">{lead}</p>
        </SectionHead>
        <ol className="d-day">
          {items.map((item) => (
            <li key={item.time}>
              <p className="d-day__time">{item.time}</p>
              <h3 className="d-heading">{item.title}</h3>
              <p>{item.text}</p>
              {item.human ? <p className="d-day__human">{item.human}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Facts({ id, title, en, side, rows }: { id: string; title: string; en?: string; side?: ReactNode; rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <section id={id} className="d-section" aria-labelledby={`${id}-title`}>
      <div className="d-wrap d-facts">
        <div className="d-facts__side">
          <Title id={`${id}-title`} title={title} en={en} />
          {side}
        </div>
        <dl>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** トップの最後に置く問い合わせ。フォームは白い紙に載せる */
export function ContactSection({ lead, children }: { lead: string; children: ReactNode }) {
  return (
    <section id="contact" className="d-closing d-mesh" aria-labelledby="contact-title">
      <div className="d-wrap d-section">
        <SectionHead id="contact-title" title="お問い合わせ" en="Contact">
          <p>{lead}</p>
        </SectionHead>
        <div className="d-panel">{children}</div>
      </div>
    </section>
  );
}

/** 最後の案内。冒頭と同じ色の面で締める */
export function Closing({ title, body, children, as: Tag = "h2" }: { title: string; body: string; children?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <section className="d-closing d-mesh" aria-labelledby="closing-title">
      <div className="d-wrap d-closing__text">
        <Tag id="closing-title" className="d-title">
          {title}
        </Tag>
        <p className="d-lead">{body}</p>
        {children}
      </div>
    </section>
  );
}

export type Social = { label: string; href: string; icon: "x" | "note" | "linkedin" | "n8n" | "person" };

const SOCIAL_ICONS: Record<Social["icon"], ReactNode> = {
  x: (
    <path
      fill="currentColor"
      d="M13.9 10.5 21.3 2h-1.8l-6.4 7.3L8 2H2.1l7.8 11.1L2.1 22h1.8l6.8-7.7 5.4 7.7H22l-8.1-11.5Zm-2.4 2.7-.8-1.1L4.4 3.3h2.7l5 7.1.8 1.1 6.6 9.3h-2.7l-5.3-7.6Z"
    />
  ),
  note: <path fill="currentColor" d="M6 4h8.1c2.5 0 3.9 1.4 3.9 3.8V20h-3.2V8.3c0-.9-.4-1.3-1.3-1.3H9.2V20H6V4Z" />,
  linkedin: (
    <path
      fill="currentColor"
      d="M5.4 8.6H2.3V20h3.1V8.6ZM3.9 4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm6.7 4.6h-3V20h3v-5.8c0-1.5.7-3 2.4-3 1.6 0 1.6 1.5 1.6 3.1V20h3.1v-6.4c0-3.1-.7-5.4-4.2-5.4-1.7 0-2.8.9-3.2 1.8h-.1l.1-1.4Z"
    />
  ),
  n8n: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="12" r="2.5" />
      <circle cx="19" cy="6" r="2.5" />
      <circle cx="19" cy="18" r="2.5" />
      <path d="M7.5 12h4l5-6M11.5 12l5 6" />
    </g>
  ),
  person: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6" />
    </g>
  ),
};

type FooterProps = {
  name: string;
  wordmark: string;
  tagline: string;
  logo?: { src: string; width: number; height: number };
  homeLabel: string;
  nav: readonly MenuLink[];
  links: readonly NavLink[];
  socials: readonly Social[];
  copyright: string;
};

/** 左に名前、右に大きな英字のメニュー、最下段に細かいリンクと著作権表示 */
export function Footer({ name, wordmark, tagline, logo, homeLabel, nav, links, socials, copyright }: FooterProps) {
  return (
    <footer className="d-footer">
      <div className="d-wrap d-footer__inner">
        <div className="d-footer__brand">
          <a href="/" className="d-footer__logo" aria-label={homeLabel}>
            {logo ? <img {...logo} alt="" /> : null}
            <span lang="en">{wordmark}</span>
          </a>
          <p className="d-footer__name">{name}</p>
          <p>{tagline}</p>
        </div>

        <nav className="d-footer__nav" aria-label="フッターメニュー">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>
                  <span className="d-footer__dot">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                  <span className="d-footer__label">
                    <span className="d-en-light" lang="en">
                      {item.en}
                    </span>
                    <span>{item.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="d-socials" aria-label="公式アカウント">
          {socials.map((s) => (
            <li key={s.href}>
              <SmartLink href={s.href}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {SOCIAL_ICONS[s.icon]}
                </svg>
                {s.label}
              </SmartLink>
            </li>
          ))}
        </ul>

        <div className="d-footer__end">
          <ul>
            {links.map((item) => (
              <li key={item.href}>
                <SmartLink href={item.href}>{item.label}</SmartLink>
              </li>
            ))}
          </ul>
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
