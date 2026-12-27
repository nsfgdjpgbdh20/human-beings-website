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
    body: "いつものチャットに配属し、定型業務の下書きや定期報告を担う会社専用のAIエージェントを構築します。導入時の研修から運用改善まで一貫して支援します。",
    priceNote: "AI社員くん：初期構築 100万円〜／運用 月5万円〜（税別）",
    href: "/ai-shain",
    linkLabel: "AI社員くんの詳細を見る",
  },
  {
    no: "02",
    title: "業務自動化・システム連携",
    body: "n8n・GAS・各種APIを使い、問い合わせの下書き作成や、フォームと台帳・チャット間の連携など、日々の手作業を自動化します。",
    priceNote: "対象業務・連携先に応じて個別にお見積もり",
    href: "/n8n",
    linkLabel: "n8n構築支援を見る",
  },
  {
    no: "03",
    title: "Webアプリ・業務システム開発",
    body: "予約・回数券管理や顧客台帳、社内申請ツールなど、スプレッドシートでは扱いにくくなった業務をWebアプリとして設計・開発します。",
    priceNote: "対象範囲・仕様に応じて個別にお見積もり",
    href: CONTACT_HREF,
    linkLabel: "開発について問い合わせる",
  },
] as const;

const PARTNER_ITEMS = [
  {
    kind: "協業の対応例",
    title: "LP・フォーム連携のスポット実装",
    body: "制作中のLPや問い合わせフォームから、予約台帳・CRM・Slack通知までをつなぐバックエンド部分を実装します。",
  },
  {
    kind: "協業の対応例",
    title: "クライアント向け業務アプリ開発",
    body: "予約管理や会員マイページなど、デザイン・フロントエンド以外のシステム構築部分を外部パートナーとして担当します。",
  },
  {
    kind: "代表の公開制作物",
    title: "n8n公式公開ワークフロー",
    body: "代表の中山がn8n公式サイトで公開中のテンプレートです。SEO順位低下の自動分析や、Slack承認付きの台帳連携などを公開しています。",
    href: EXTERNAL_LINKS.n8nCreator,
    linkLabel: "n8n.io で公開テンプレートを見る",
  },
] as const;

const PROCESS = [
  {
    no: "01",
    title: "ヒアリング・整理",
    body: "対象の業務や使用ツール、人が確認すべき点を整理します。",
  },
  {
    no: "02",
    title: "範囲とお見積もり",
    body: "実装範囲と受入条件をすり合わせ、費用と期間をご提示します。",
  },
  {
    no: "03",
    title: "実装・動作検証",
    body: "合意した仕様で構築し、実務に近い条件で動作を確かめます。",
  },
  {
    no: "04",
    title: "引き渡し・運用",
    body: "操作手順書をお渡しし、必要に応じて保守や改善を行います。",
  },
] as const;

const COMPANY_ROWS = [
  ["会社名", COMPANY.name],
  ["代表者", COMPANY.representative],
  ["事業内容", COMPANY.business],
  [
    "ご相談・ご契約",
    "ご相談からご契約まで、当社が直接お引き受けします。秘密保持契約（NDA）にも対応しています。",
  ],
  [
    "AI社員くんについて",
    "当社代表の中山と協業パートナーが共同で運営しています。構築と運用は中山が担当します。",
  ],
  ["対応範囲外", "常駐、24時間対応、成果や削減率の保証、無制限の修正"],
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
      "日々の集計や転記の自動化から、制作会社・広告代理店のクライアント案件の開発まで。AI導入、業務自動化、Webアプリ開発を支援します。",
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
                日々の集計や転記の自動化から、制作会社・広告代理店様のクライアント案件の開発まで。業務整理・実装・運用を、必要な範囲に絞ってお引き受けします。
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={CONTACT_HREF} className="btn-primary">
                  自社の業務を相談する
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
                <Link href={PARTNER_CONTACT_HREF} className="btn-secondary">
                  協業・外部開発を相談する
                </Link>
              </div>
              <ul className="flex flex-col gap-2 text-[14px] text-ink-soft sm:flex-row sm:flex-wrap sm:gap-x-6">
                <li className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ai" />
                  スポット案件から対応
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
                AIエージェントの本格導入から、スポットの業務自動化やWebアプリ開発まで、課題の大きさに合わせてご支援します。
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

        {/* 制作会社・広告代理店向け協業案内＋対応例 */}
        <section
          id="partner"
          aria-labelledby="partner-title"
          className="border-b border-line py-16 lg:py-24"
        >
          <div className="wrap space-y-10">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div className="space-y-3">
                <p className="kicker">For Partners</p>
                <h2 id="partner-title" className="section-title">
                  制作会社・広告代理店の方へ
                </h2>
                <p className="lead">
                  クライアント案件のフォーム連携やデータ集計の自動化、業務Webアプリの実装を、外部の開発パートナーとして支援します。
                </p>
              </div>
              <div className="flex lg:justify-end">
                <Link href={PARTNER_CONTACT_HREF} className="btn-primary">
                  協業について問い合わせる
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <ul className="grid gap-5 md:grid-cols-3">
              {PARTNER_ITEMS.map((item) => (
                <li key={item.title} className="card flex flex-col justify-between p-6">
                  <div>
                    <span className={item.kind === "代表の公開制作物" ? "tag-ai" : "tag-human"}>
                      {item.kind}
                    </span>
                    <h3 className="mt-3 text-[17px] font-bold leading-[1.5] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.85] text-muted-ink">{item.body}</p>
                  </div>
                  {"href" in item && item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-ai underline-offset-4 hover:underline"
                    >
                      {item.linkLabel}
                      <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                      <span className="sr-only">（新しいタブで開きます）</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>

            <div className="space-y-2 rounded-lg border border-line bg-surface px-6 py-5 text-[14px] leading-[1.85] text-ink-soft">
              <p className="font-semibold text-ink">協業の進め方について</p>
              <p>
                案件単位のスポット対応が可能です。顧客窓口の分担、実装範囲、引き渡し方法や保守の有無は着手前にすり合わせます（常駐・24時間対応は対象外です）。
              </p>
              <p className="text-[12px] text-muted-ink">
                ※上記は対応イメージおよび代表の公開テンプレートであり、顧客への納入実績とは区別しています。
              </p>
            </div>
          </div>
        </section>

        {/* 進め方（コンパクト1段） */}
        <section
          id="process"
          aria-labelledby="process-title"
          className="border-b border-line bg-surface py-14 lg:py-20"
        >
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
                <li key={p.no} className="card bg-paper p-5">
                  <p className="font-mono text-[12px] font-semibold text-ai">{p.no}</p>
                  <h3 className="mt-1.5 text-[16px] font-bold text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.75] text-muted-ink">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 会社概要 */}
        <section id="company" aria-labelledby="company-title" className="py-16 lg:py-24">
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
                <dt className="font-semibold text-ink">代表の公開制作物</dt>
                <dd className="text-ink-soft">
                  ワークフロー自動化ツールn8nの公式テンプレート集に、代表の中山が作成したワークフローを公開しています。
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
          title="自社の自動化も、クライアント案件の開発も。"
          body="対象業務や連携したいツールを伺い、対応できる範囲と費用の目安をご案内します。要件が固まる前の段階でもお気軽にお問い合わせください。"
          primaryLabel="自社の業務を相談する"
          href={CONTACT_HREF}
          secondaryLabel="協業・外部開発を相談する"
          secondaryHref={PARTNER_CONTACT_HREF}
        />
      </main>
      <SiteFooter />
    </>
  );
}
