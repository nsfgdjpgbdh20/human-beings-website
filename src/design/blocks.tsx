import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { InView } from "./in-view";
import { Mini, Picture, type MiniName, type PictureName } from "./pictures";

type Tone = "ground" | "sub" | "ink" | "tint";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

/** 外部サイトは新しいタブで開き、そのことを読み上げでも伝える */
export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (!href.startsWith("http")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="d-sr">（新しいタブで開きます）</span>
    </a>
  );
}

export function Hero({ lines, lead, actions, scene }: { lines: readonly string[]; lead: string; actions: ReactNode; scene: ReactNode }) {
  return (
    <section className="d-hero">
      <div className="d-wrap d-hero__text">
        <h1 className="d-display">
          {lines.map((line, i) => (
            <span key={line} className="d-line" style={index(i)}>
              {line}
            </span>
          ))}
        </h1>
        <div className="d-hero__sub">
          <p className="d-lead">{lead}</p>
          <div className="d-actions">{actions}</div>
        </div>
      </div>
      {scene}
    </section>
  );
}

export function SectionHead({ id, title, children, as: Tag = "h2" }: { id: string; title: string; children?: ReactNode; as?: "h1" | "h2" }) {
  const long = title.split("\n").some((line) => line.length > 8);
  return (
    <div className="d-head" data-long={long}>
      <Tag id={id} className="d-title">
        {title}
      </Tag>
      {children}
    </div>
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

export function Gallery({ items }: { items: readonly GalleryItem[] }) {
  return (
    <ul className="d-gallery" data-rest={items.length - 1}>
      {items.map((item) => (
        <li key={item.title} className="d-item">
          <InView className={`d-pic d-pic--${item.tone}`}>
            <Picture name={item.picture} />
          </InView>
          <div className="d-item__text">
            {item.kind ? <p className="d-item__kind">{item.kind}</p> : null}
            <h3 className="d-heading">{item.title}</h3>
            {item.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {item.meta ? <p className="d-item__meta">{item.meta}</p> : null}
            {item.href ? (
              <p>
                <SmartLink href={item.href} className="d-link">
                  {item.linkLabel}
                </SmartLink>
              </p>
            ) : null}
          </div>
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
          <SmartLink href={item.href} className="d-mini">
            <InView className={`d-pic d-pic--${item.tone}`}>
              <Mini name={item.picture} />
            </InView>
            <span>
              <span className="d-small">{item.kind}</span>
              <span className="d-mini__title" style={{ display: "block" }}>
                {item.title}
              </span>
              <span className="d-small" style={{ display: "block" }}>
                {item.body}
              </span>
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

export type RowItem = { mark: string; unit?: string; title: string; text: string };

/** 特大の数字を1件ずつ見せる区画。単位があれば実績の数字、なければ手順として段をずらす */
export function BeltRow({ id, title, lead, items }: { id: string; title: string; lead?: string; items: readonly RowItem[] }) {
  const steps = !items.some((item) => item.unit);
  return (
    <section id={id} className="d-row" aria-labelledby={`${id}-title`}>
      <div className="d-wrap">
        <SectionHead id={`${id}-title`} title={title}>
          {lead ? <p className="d-lead">{lead}</p> : null}
        </SectionHead>
        <ol className={steps ? "d-figures d-figures--steps" : "d-figures"}>
          {items.map((item, i) => (
            <li key={item.title} className="d-figure" style={index(i)}>
              <p className="d-figure__mark">
                {item.mark}
                {item.unit ? <small>{item.unit}</small> : null}
              </p>
              <div>
                <h3 className="d-figure__title">{item.title}</h3>
                <p className="d-figure__text">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="d-belt" aria-hidden="true">
        <div className="d-belt__tread" />
      </div>
    </section>
  );
}

export type DayItem = { time: string; title: string; text: string; human?: string };

/** 時刻順の流れ。人が確認する場面にはハンコの色で印を付ける */
export function DayRow({ id, title, lead, items }: { id: string; title: string; lead: string; items: readonly DayItem[] }) {
  return (
    <section id={id} className="d-section d-section--ground" aria-labelledby={`${id}-title`}>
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

export function Facts({ id, title, side, rows }: { id: string; title: string; side?: ReactNode; rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <section id={id} className="d-section" aria-labelledby={`${id}-title`}>
      <div className="d-wrap d-facts">
        <div className="d-facts__side">
          <h2 id={`${id}-title`} className="d-title">
            {title}
          </h2>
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

export function Closing({ title, body, person, children, as: Tag = "h2" }: { title: string; body: string; person?: ReactNode; children?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <section className="d-closing d-iris" aria-labelledby="closing-title">
      <div className={person ? "d-wrap d-closing__inner" : "d-wrap d-closing__inner d-closing__inner--plain"}>
        <div className="d-closing__text">
          <Tag id="closing-title" className="d-title">
            {title}
          </Tag>
          <p className="d-lead">{body}</p>
          {children}
        </div>
        {person && <div className="d-closing__person" aria-hidden="true">{person}</div>}
      </div>
    </section>
  );
}

export type Social = { label: string; href: string; icon: "x" | "note" | "linkedin" | "n8n" };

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
};

export function Footer({ name, nav, socials, copyright }: { name: string; nav: readonly { label: string; href: string }[]; socials: readonly Social[]; copyright: string }) {
  return (
    <footer className="d-footer">
      <div className="d-wrap d-footer__inner">
        <div className="d-footer__grid">
          <nav aria-label="フッターメニュー">
            <ul className="d-footer__links">
              {nav.map((item) => (
                <li key={item.href}>
                  <SmartLink href={item.href}>{item.label}</SmartLink>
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
        </div>
        <p className="d-footer__name" aria-hidden="true">
          {name}
        </p>
        <p className="d-small">{copyright}</p>
      </div>
    </footer>
  );
}
