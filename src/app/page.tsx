import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { FlowDiagram } from "@/components/flow-diagram";
import { CtaBand } from "@/components/cta-band";
import {
  HeroFadeIn,
  HeroLineReveal,
  HeroStage,
  InteractiveCard,
  ProcessSteps,
  RevealBlock,
} from "@/components/motion-primitives";
import { COMPANY, CONTACT_HREF, EXTERNAL_LINKS, SITE_URL } from "@/lib/site";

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
        {/* ヒーロー：文字リビール＋マウス追従スポットライト＋ライブワークフロー図 */}
        <HeroStage>
          <div className="wrap grid gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
            <div className="space-y-7">
              <HeroFadeIn delay={0}>
                <p className="kicker">AI &amp; Automation Engineering</p>
              </HeroFadeIn>

              <h1 className="text-[2.15rem] font-bold leading-[1.32] tracking-[-0.02em] text-ink sm:text-[2.85rem] xl:text-[3.25rem]">
                <HeroLineReveal delay={0.05}>AIとシステム開発で、</HeroLineReveal>
                <HeroLineReveal delay={0.16}>企業の業務を自動化する。</HeroLineReveal>
              </h1>

              <HeroFadeIn delay={0.26}>
                <p className="max-w-xl text-[16px] leading-[1.9] text-muted-ink sm:text-[17px]">
                  日々の集計や転記の自動化から、制作会社・広告代理店様のクライアント案件の開発まで。業務整理・実装・運用を、必要な範囲に絞ってお引き受けします。
                </p>
              </HeroFadeIn>

              <HeroFadeIn delay={0.34}>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link href={CONTACT_HREF} className="btn-primary group">
                    お問い合わせ
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                  <Link href="/ai-shain" className="btn-secondary">
                    主力サービス「AI社員くん」を見る
                  </Link>
                </div>
              </HeroFadeIn>

              <HeroFadeIn delay={0.42}>
                <ul className="flex flex-col gap-2 text-[14px] text-ink-soft sm:flex-row sm:flex-wrap sm:gap-x-6">
                  <li className="flex items-center gap-2">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ai" />
                    スポット案件・協業にも対応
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
              </HeroFadeIn>
            </div>
            <FlowDiagram />
          </div>
        </HeroStage>

        {/* 事業内容 */}
        <section
          id="services"
          aria-labelledby="services-title"
          className="border-b border-line bg-surface py-16 lg:py-24"
        >
          <div className="wrap space-y-12">
            <RevealBlock className="max-w-2xl space-y-3">
              <p className="kicker">Services</p>
              <h2 id="services-title" className="section-title">
                事業内容
              </h2>
              <p className="lead">
                AIエージェントの本格導入から、スポットの業務自動化やWebアプリ開発まで、課題の大きさに合わせてご支援します。
              </p>
            </RevealBlock>

            <ol className="grid gap-6 md:grid-cols-3">
              {SERVICES.map((s, idx) => (
                <InteractiveCard
                  key={s.no}
                  delay={idx * 0.08}
                  className="card flex flex-col justify-between bg-paper p-7"
                >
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
                      <ArrowRight
                        aria-hidden
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </InteractiveCard>
              ))}
            </ol>

            {/* 制作会社・広告代理店向け協業の簡潔な案内 */}
            <RevealBlock delay={0.12}>
              <div className="group rounded-lg border border-line bg-paper p-6 transition-all duration-300 hover:border-ai/40 hover:shadow-[0_14px_30px_-24px_rgba(0,109,150,0.35)] sm:p-7">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-3xl space-y-1.5">
                    <p className="text-[16px] font-bold text-ink">
                      制作会社・広告代理店様との協業にも対応しています
                    </p>
                    <p className="text-[14px] leading-[1.85] text-muted-ink">
                      クライアント案件のLP・フォーム連携、レポート集計の自動化、予約・業務Webアプリの実装などを案件単位のスポットでお引き受けします。顧客窓口の分担や保守の有無は着手前にすり合わせます（常駐・24時間対応は対象外です）。
                    </p>
                  </div>
                  <Link href={CONTACT_HREF} className="btn-secondary group/btn shrink-0">
                    ご相談窓口へ
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* 進め方（スクロール連動ライン＋4ステップ） */}
        <section id="process" aria-labelledby="process-title" className="border-b border-line py-14 lg:py-20">
          <div className="wrap space-y-8">
            <RevealBlock className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="kicker">Process</p>
                <h2 id="process-title" className="section-title">
                  進め方
                </h2>
              </div>
              <p className="text-[14px] text-muted-ink">
                範囲と受入条件を合意してから構築に進みます。
              </p>
            </RevealBlock>
            <ProcessSteps steps={PROCESS} />
          </div>
        </section>

        {/* 会社概要 */}
        <section id="company" aria-labelledby="company-title" className="bg-surface py-16 lg:py-24">
          <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <RevealBlock className="space-y-4">
              <p className="kicker">Company</p>
              <h2 id="company-title" className="section-title">
                会社概要
              </h2>
              <p className="lead">
                品質を保つため、同時にお引き受けする構築案件の数を限っています。既製ツールの方が合う場合は、その旨を正直にお伝えします。
              </p>
            </RevealBlock>
            <RevealBlock delay={0.1}>
              <dl className="divide-y divide-line border-y border-line text-[15px] leading-[1.85]">
                {COMPANY_ROWS.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid gap-1 px-2 py-4 transition-colors duration-150 hover:bg-paper/70 sm:grid-cols-[9.5rem_1fr] sm:gap-6"
                  >
                    <dt className="font-semibold text-ink">{k}</dt>
                    <dd className="text-ink-soft">{v}</dd>
                  </div>
                ))}
                <div className="grid gap-1 px-2 py-4 transition-colors duration-150 hover:bg-paper/70 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-ink">代表の公開制作物</dt>
                  <dd className="text-ink-soft">
                    ワークフロー自動化ツールn8nの公式テンプレート集に、代表の中山が作成したワークフローを公開しています。
                    <a
                      href={EXTERNAL_LINKS.n8nCreator}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 inline-flex items-center gap-0.5 text-ai underline underline-offset-4 transition-opacity hover:opacity-80"
                    >
                      n8n.io で見る
                      <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                      <span className="sr-only">（新しいタブで開きます）</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </RevealBlock>
          </div>
        </section>

        <CtaBand
          title="自社の自動化も、クライアント案件の開発も。"
          body="対象業務や連携したいツールを伺い、対応できる範囲と費用の目安をご案内します。要件が固まる前の段階でもお気軽にお問い合わせください。"
          primaryLabel="お問い合わせ"
          href={CONTACT_HREF}
        />
      </main>
      <SiteFooter />
    </>
  );
}
