import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { FlowDiagram } from "@/components/flow-diagram";
import { CtaBand } from "@/components/cta-band";
import {
  COMPANY,
  CONTACT_HREF,
  EXTERNAL_LINKS,
  PARTNER_CONTACT_HREF,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SERVICES = [
  {
    no: "01",
    title: "AI導入支援・AI社員くん",
    body: "チャットに配属して定型業務の下書きや報告を担う、会社専用のAIエージェントを設計・構築します。導入後の研修と運用改善まで一貫して支援します。",
    priceNote: "AI社員くん：初期構築 100万円〜／運用 月5万円〜（税別）",
    href: "/ai-shain",
    linkLabel: "AI社員くんの詳細を見る",
  },
  {
    no: "02",
    title: "業務自動化・システム連携",
    body: "広告レポートの集計、問い合わせ対応の下書き、フォームから台帳・チャットへの連携など、日々の繰り返し作業をn8n・GAS・APIで自動化します。",
    priceNote: "対象業務・連携先に応じて個別お見積もり",
    href: "/n8n",
    linkLabel: "n8n構築支援を見る",
  },
  {
    no: "03",
    title: "Webアプリ・業務システム開発",
    body: "予約・回数券管理、顧客管理、社内申請ツールなど、スプレッドシートでは扱いにくくなった業務をWebアプリとして設計・開発します。",
    priceNote: "対象範囲・仕様に応じて個別お見積もり",
    href: CONTACT_HREF,
    linkLabel: "開発について相談する",
  },
] as const;

const PARTNER_CASES = [
  {
    title: "LP・フォーム連携の実装",
    body: "制作中のLPや問い合わせフォームから、予約台帳・CRM・Slack通知までをつなぐバックエンド連携をスポットで実装します。",
  },
  {
    title: "広告・解析レポートの自動化",
    body: "複数の広告媒体やアクセス解析の数字を集約し、週次・月次レポートの下書きを自動生成する仕組みを構築します。",
  },
  {
    title: "クライアント向け業務アプリ開発",
    body: "予約管理や会員マイページなど、デザイン・フロント以外の業務システム部分を外部開発パートナーとして担当します。",
  },
] as const;

const EXAMPLES = [
  {
    kind: "対応イメージ",
    title: "広告・アクセス解析の週次レポート自動化",
    body: "広告管理画面とGA4の数字を自動取得し、変化の大きい項目を抽出してレポート下書きをチャットへ共有。担当者の確認後に送付する構成です。",
  },
  {
    kind: "代表の公開テンプレート（n8n公式）",
    title: "AI実装案のSlack承認・台帳保存",
    body: "タスクメモからAIが実装手順を生成し、Slackで承認された案だけをスプレッドシートに記録するワークフローです。",
    href: "https://n8n.io/workflows/11362-convert-task-ideas-to-implementation-plans-with-gpt-4o-slack-and-google-sheets/",
  },
  {
    kind: "代表の公開テンプレート（n8n公式）",
    title: "検索流入低下ページの自動分析・通知",
    body: "Search Consoleから順位・クリック低下ページを抽出し、本文と比較した改善案を週次でSlackへ通知します。",
    href: "https://n8n.io/workflows/11401-auto-audit-seo-traffic-drops-with-ai-and-google-search-console-to-slack/",
  },
] as const;

const PROCESS = [
  { no: "01", title: "相談・業務整理", body: "対象業務・ツール・確認点を整理" },
  { no: "02", title: "範囲と見積もり", body: "実装範囲・受入条件・費用を合意" },
  { no: "03", title: "設計・実装・検証", body: "実務に近い条件で動作を確認" },
  { no: "04", title: "引き渡し・運用", body: "手順書の共有と必要に応じた保守" },
] as const;

const COMPANY_ROWS = [
  ["会社名", COMPANY.name],
  ["代表者", COMPANY.representative],
  ["事業内容", COMPANY.business],
  [
    "ご相談・契約",
    "このサイトからのご相談は、当社が窓口となり、当社が契約の当事者としてお引き受けします。秘密保持契約（NDA）にも対応します。",
  ],
  [
    "AI社員くんについて",
    "AI社員くんは、当社代表の中山と協業パートナーが共同で運営するサービスです。構築と運用は中山が担当します。",
  ],
  ["行っていないこと", "常駐、24時間対応、成果や削減率の保証、無制限の修正"],
] as const;

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    alternateName: COMPANY.nameEn,
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.png`,
    description:
      "企業の業務自動化と、制作会社・広告代理店の顧客案件の開発を支援します。AI導入、業務自動化、Webアプリ開発を設計から運用まで対応。",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main id="main">
        {/* ヒーロー */}
        <section className="border-b border-line">
          <div className="wrap grid gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
            <div className="space-y-7">
              <p className="kicker">AI &amp; Automation Engineering</p>
              <h1 className="text-[2.15rem] font-bold leading-[1.32] tracking-[-0.02em] text-ink sm:text-[2.85rem] xl:text-[3.25rem]">
                AIとシステム開発で、
                <br />
                企業の業務を自動化する。
              </h1>
              <p className="max-w-xl text-[16px] leading-[1.9] text-muted-ink sm:text-[17px]">
                企業の業務自動化と、制作会社・広告代理店の顧客案件の開発を支援します。業務の整理から設計・実装・運用まで、必要な範囲を明確にしてお引き受けします。
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={CONTACT_HREF} className="btn-primary">
                  自社の業務を相談する
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
                <Link href={PARTNER_CONTACT_HREF} className="btn-secondary">
                  協業・開発を相談する
                </Link>
              </div>
              <ul className="flex flex-col gap-2 text-[14px] text-ink-soft sm:flex-row sm:flex-wrap sm:gap-x-6">
                <li className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ai" />
                  スポット案件から相談可能
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-human" />
                  送信・変更は人が確認する設計
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ink" />
                  秘密保持契約（NDA）対応
                </li>
              </ul>
            </div>
            <FlowDiagram />
          </div>
        </section>

        {/* 事業内容 */}
        <section
          id="services"
          aria-labelledby="services-title"
          className="border-b border-line bg-surface py-16 lg:py-24"
        >
          <div className="wrap space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="kicker">Services</p>
              <h2 id="services-title" className="section-title">
                事業内容
              </h2>
              <p className="lead">
                自社導入から小規模な業務自動化、Webアプリ開発まで、課題の大きさに合わせてご支援します。
              </p>
            </div>

            <ol className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((s) => (
                <li key={s.no} className="card flex flex-col justify-between bg-paper p-7">
                  <div>
                    <p className="font-mono text-[13px] font-semibold text-ai">{s.no}</p>
                    <h3 className="mt-2 text-[20px] font-bold text-ink">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-[1.85] text-muted-ink">{s.body}</p>
                  </div>
                  <div className="mt-6 space-y-3 border-t border-line pt-4">
                    <p className="text-[13px] font-medium text-ink-soft">{s.priceNote}</p>
                    <Link
                      href={s.href}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ai underline-offset-4 hover:underline"
                    >
                      {s.linkLabel}
                      <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 制作会社・広告代理店向け協業案内 */}
        <section
          id="partner"
          aria-labelledby="partner-title"
          className="border-b border-line py-16 lg:py-24"
        >
          <div className="wrap space-y-10">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className="space-y-3">
                <p className="kicker">For Partners</p>
                <h2 id="partner-title" className="section-title">
                  制作会社・広告代理店の方へ
                </h2>
                <p className="lead">
                  クライアント案件の業務自動化、フォーム連携、広告集計、Webアプリ開発を外部パートナーとして支援します。
                </p>
              </div>
              <div className="flex lg:justify-end">
                <Link href={PARTNER_CONTACT_HREF} className="btn-primary">
                  顧客案件の開発を相談する
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <ul className="grid gap-5 md:grid-cols-3">
              {PARTNER_CASES.map((item) => (
                <li key={item.title} className="card p-6">
                  <h3 className="text-[17px] font-bold text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-[1.85] text-muted-ink">{item.body}</p>
                </li>
              ))}
            </ul>

            <div className="rounded-lg border border-line bg-surface px-6 py-5 text-[14px] leading-[1.85] text-ink-soft">
              <p className="font-semibold text-ink">協業の前提について</p>
              <p className="mt-1">
                スポット・案件単位でご相談いただけます。顧客窓口の分担、実装範囲、引き渡し方法、保守の有無は案件ごとに事前に合意します。常駐・24時間対応は行っていません。
              </p>
            </div>
          </div>
        </section>

        {/* 対応例・公開制作物 */}
        <section
          id="works"
          aria-labelledby="works-title"
          className="border-b border-line bg-surface py-16 lg:py-24"
        >
          <div className="wrap space-y-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="kicker">Examples</p>
                <h2 id="works-title" className="section-title">
                  対応例・公開制作物
                </h2>
                <p className="lead">
                  仕組みの対応イメージと、代表の中山がn8n公式サイトで公開しているワークフローです。顧客への納入実績とは明確に区別して掲載しています。
                </p>
              </div>
              <a
                href={EXTERNAL_LINKS.n8nCreator}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-ai underline-offset-4 hover:underline"
              >
                n8n公式公開テンプレート一覧
                <ArrowUpRight aria-hidden className="h-4 w-4" />
                <span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </div>

            <ul className="grid gap-6 md:grid-cols-3">
              {EXAMPLES.map((ex) => (
                <li key={ex.title} className="card flex flex-col justify-between bg-paper p-6">
                  <div>
                    <span className={ex.kind === "対応イメージ" ? "tag-human" : "tag-ai"}>
                      {ex.kind}
                    </span>
                    <h3 className="mt-3 text-[17px] font-bold leading-[1.5] text-ink">
                      {ex.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.85] text-muted-ink">{ex.body}</p>
                  </div>
                  {"href" in ex && ex.href ? (
                    <a
                      href={ex.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-ai underline-offset-4 hover:underline"
                    >
                      n8n.io で見る
                      <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                      <span className="sr-only">（新しいタブで開きます）</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 進め方（コンパクト1段） */}
        <section id="process" aria-labelledby="process-title" className="border-b border-line py-14 lg:py-20">
          <div className="wrap space-y-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="kicker">Process</p>
                <h2 id="process-title" className="section-title">
                  進め方
                </h2>
              </div>
              <p className="text-[14px] text-muted-ink">
                範囲と受入条件を合意してから構築に進みます。
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p) => (
                <li key={p.no} className="card p-5">
                  <p className="font-mono text-[12px] font-semibold text-ai">{p.no}</p>
                  <h3 className="mt-1.5 text-[16px] font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 text-[14px] leading-[1.7] text-muted-ink">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 会社と提供体制 */}
        <section
          id="company"
          aria-labelledby="company-title"
          className="bg-surface py-16 lg:py-24"
        >
          <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-4">
              <p className="kicker">Company</p>
              <h2 id="company-title" className="section-title">
                会社概要
              </h2>
              <p className="lead">
                品質を保つため、同時にお引き受けする構築案件の数を限っています。既製ツールの方が合う場合は、その旨を正直にお伝えします。
              </p>
            </div>
            <dl className="divide-y divide-line border-y border-line text-[15px] leading-[1.85]">
              {COMPANY_ROWS.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-ink">{k}</dt>
                  <dd className="text-ink-soft">{v}</dd>
                </div>
              ))}
              <div className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink">代表の公開作品</dt>
                <dd className="text-ink-soft">
                  n8n公式テンプレート集に、代表の中山が作成したワークフローを公開しています。
                  <a
                    href={EXTERNAL_LINKS.n8nCreator}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 inline-flex items-center gap-0.5 text-ai underline underline-offset-4"
                  >
                    n8n.io で見る
                    <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                    <span className="sr-only">（新しいタブで開きます）</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <CtaBand
          title="自社の自動化も、顧客案件の開発も。"
          body="対象業務や連携したいツールを伺い、対応できる範囲と費用の目安をご案内します。要件が固まる前の段階でもご相談いただけます。"
          primaryLabel="自社の業務を相談する"
          href={CONTACT_HREF}
          secondaryLabel="協業・開発を相談する"
          secondaryHref={PARTNER_CONTACT_HREF}
        />
      </main>
      <SiteFooter />
    </>
  );
}
