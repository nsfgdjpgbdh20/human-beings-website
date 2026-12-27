import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { COMPANY, CONTACT_HREF, EXTERNAL_LINKS } from "@/lib/site";

const FOOTER_LINKS = [
  { name: "事業内容", href: "/#services" },
  { name: "AI社員くん", href: "/ai-shain" },
  { name: "n8n導入・構築支援", href: "/n8n" },
  { name: "会社情報", href: "/#company" },
  { name: "ご相談窓口", href: CONTACT_HREF },
  { name: "プライバシーポリシー", href: "/privacy-policy" },
] as const;

function XIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.9 10.5 21.3 2h-1.8l-6.4 7.3L8 2H2.1l7.8 11.1L2.1 22h1.8l6.8-7.7 5.4 7.7H22l-8.1-11.5Zm-2.4 2.7-.8-1.1L4.4 3.3h2.7l5 7.1.8 1.1 6.6 9.3h-2.7l-5.3-7.6Z" />
    </svg>
  );
}

function NoteIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 4h8.1c2.5 0 3.9 1.4 3.9 3.8V20h-3.2V8.3c0-.9-.4-1.3-1.3-1.3H9.2V20H6V4Z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[1.15fr_1fr_auto] lg:items-start">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-auto" />
            <span className="text-[15px] font-bold text-ink">{COMPANY.name}</span>
          </div>
          <p className="max-w-md text-sm leading-[1.9] text-muted-ink">
            AIコンサルティング・エンジニアリング。業務の整理から、AIの設計・開発、現場への導入と運用改善までを支援します。
          </p>
        </div>

        <nav aria-label="フッターメニュー">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 公式SNS（別枠） */}
        <div className="rounded-lg border border-line bg-paper p-4 lg:min-w-[13.5rem]">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-muted-ink">公式アカウント</p>
          <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col">
            <li>
              <a
                href={EXTERNAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-full items-center justify-between gap-3 rounded-md border border-line bg-surface px-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <span className="inline-flex items-center gap-2">
                  <XIcon />
                  X
                </span>
                <ArrowUpRight aria-hidden className="h-3.5 w-3.5 text-muted-ink" />
                <span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </li>
            <li>
              <a
                href={EXTERNAL_LINKS.note}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-full items-center justify-between gap-3 rounded-md border border-line bg-surface px-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <span className="inline-flex items-center gap-2">
                  <NoteIcon />
                  note
                </span>
                <ArrowUpRight aria-hidden className="h-3.5 w-3.5 text-muted-ink" />
                <span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="wrap py-5 text-xs text-muted-ink">
          © {new Date().getFullYear()} {COMPANY.name}
        </p>
      </div>
    </footer>
  );
}
