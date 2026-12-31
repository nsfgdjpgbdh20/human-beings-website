import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { Navigation } from "@/components/navigation";
import { NoteFeed } from "@/components/note-feed";
import { SiteFooter } from "@/components/site-footer";
import { Figures, MiniList, SectionHead, SmartLink, type MiniItem, type RowItem } from "@/design/blocks";
import { Picture } from "@/design/pictures";
import { contactHref, EXTERNAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "n8nコンサル・導入/構築支援 | 株式会社Human Beings" },
  alternates: { canonical: "/n8n" },
  description: "n8nで業務自動化を最短で。要件定義〜設計・構築・運用まで支援。セルフホスト/Docker/各種SaaS連携にも対応。法人向け。",
  openGraph: {
    title: "n8nコンサル・導入/構築支援 | Human Beings",
    description: "n8nで業務自動化を最短で。要件定義〜設計・構築・運用まで支援。セルフホスト/Docker/各種SaaS連携にも対応。法人向け。",
    type: "website",
    url: "https://www.humanbeings.co.jp/n8n",
  },
};

const CONTACT_N8N = contactHref("n8n");

const AREAS = [
  ["マーケティング・営業", ["リード獲得後の自動メール配信", "CRM(Salesforce/HubSpot)連携", "SNS投稿・分析の自動化", "フォーム回答のSlack通知"]],
  ["カスタマーサポート", ["問い合わせの一次自動回答", "チケット管理ツールへの起票", "解約予兆のアラート通知", "FAQチャットボット連携"]],
  ["情シス・バックオフィス", ["アカウント発行・削除の自動化", "経費精算フローの自動化", "請求書発行・送付の自動化", "日報・週報の集計"]],
] as const;

const STEPS: RowItem[] = [
  { mark: "1", title: "要件定義", text: "現状の業務フローを可視化し、自動化すべき箇所と人がやるべき箇所を切り分けます。" },
  { mark: "2", title: "設計", text: "拡張性と保守性を考慮したn8nワークフロー設計を行います。エラーハンドリングも考慮します。" },
  { mark: "3", title: "構築・実装", text: "実際のワークフローを構築します。Docker/セルフホスト環境の構築支援も可能です。" },
  { mark: "4", title: "運用・保守", text: "稼働後の監視、エラー対応、仕様変更に伴う改修など、安定稼働をサポートします。" },
];

const TEMPLATES: MiniItem[] = [
  {
    title: "Instagramハッシュタグ最適化",
    kind: "n8n公開テンプレート",
    body: "AIによるエンゲージメント分析でハッシュタグを自動最適化。",
    picture: "carousel",
    tone: "sub",
    href: "https://n8n.io/workflows/11994-optimize-instagram-hashtags-with-gpt-4o-and-real-engagement-data-via-graph-api/",
  },
  {
    title: "SEOトラフィック自動監視",
    kind: "n8n公開テンプレート",
    body: "Search Consoleの急落をAIが検知しSlackへ即座にアラート。",
    picture: "drill",
    tone: "ground",
    href: "https://n8n.io/workflows/11401-auto-audit-seo-traffic-drops-with-ai-and-google-search-console-to-slack/",
  },
  {
    title: "Podcast自動要約・投稿",
    kind: "n8n公開テンプレート",
    body: "Whisperで文字起こし、GPT-4oで要約、Slackで承認後X投稿。",
    picture: "video",
    tone: "sub",
    href: "https://n8n.io/workflows/9710-podcast-to-x-twitter-pipeline-with-openai-whisper-gpt-4o-and-slack-approval/",
  },
  {
    title: "Instagramカルーセル自動作成",
    kind: "n8n公開テンプレート",
    body: "AIリサーチからデザイン生成、承認後に自動投稿まで一貫対応。",
    picture: "carousel",
    tone: "ground",
    href: "https://n8n.io/workflows/11694-create-and-publish-instagram-carousels-with-ai-research-nano-banana-pro-and-slack/",
  },
  {
    title: "アイデア具現化AIアシスタント",
    kind: "n8n公開テンプレート",
    body: "Google Sheetsのメモを実装計画に変換しSlackへ提案通知。",
    picture: "score",
    tone: "ground",
    href: "https://n8n.io/workflows/11362-convert-task-ideas-to-implementation-plans-with-gpt-4o-slack-and-google-sheets/",
  },
  {
    title: "AIプロンプト自動最適化",
    kind: "n8n公開テンプレート",
    body: "OPRO・DSPy手法で評価→改善ループを自動化し最適解を導出。",
    picture: "quiz",
    tone: "sub",
    href: "https://n8n.io/workflows/11495-automatically-optimize-ai-prompts-with-openai-using-opro-and-dspy-methodology/",
  },
  {
    title: "Instagramリール自動制作",
    kind: "n8n公開テンプレート",
    body: "GPTでコンテンツ企画、Creatomateで動画生成、自動投稿。",
    picture: "reel",
    tone: "sub",
    href: "https://n8n.io/workflows/11631-ai-driven-instagram-reels-creation-and-publishing-with-gpt-creatomate-and-slack/",
  },
];

const PLANS = [
  {
    name: "スポット開発",
    amount: "30",
    unit: "万円〜",
    text: "特定の業務フローを単発で自動化したい場合に最適です。要件定義から実装、納品までを行います。",
    items: ["要件定義・設計", "n8nワークフロー構築", "導入マニュアル作成", "納品後1ヶ月間のサポート"],
    label: "見積もりを依頼する",
  },
  {
    name: "月額顧問・内製化支援",
    amount: "5",
    unit: "万円〜／月",
    text: "継続的な改善や、社内メンバーへのレクチャーを通じて、自動化の内製化を支援します。",
    items: ["月次の定例ミーティング", "チャットでのQ&A対応", "エラー監視・修正対応", "スタッフ向けレクチャー"],
    label: "月額支援を相談する",
  },
] as const;

const FAQ = [
  ["n8nとZapierの違いは何ですか？", "n8nはZapierと比較して、より複雑な条件分岐やデータ処理が得意です。また、セルフホスト（自社サーバーでの運用）が可能で、ランニングコストを大幅に抑えられる点が最大の特徴です。"],
  ["セキュリティ面が心配です。", "n8nはオンプレミス（自社サーバー）環境への構築が可能です。データが外部のSaaSを経由せず、自社内ネットワークで完結するため、高いセキュリティ要件にも対応可能です。"],
  ["どのようなツールと連携できますか？", "Google Workspace, Slack, Chatwork, Salesforce, HubSpot, kintoneなど、APIが公開されているツールであれば基本的に何でも連携可能です。"],
  ["契約期間の縛りはありますか？", "スポット開発の場合は納品までとなります。月額支援の場合は最低3ヶ月〜のご契約をお願いしておりますが、柔軟にご相談可能です。"],
] as const;

export default function N8nPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "n8n導入・構築コンサルティング",
    "provider": {
      "@type": "Organization",
      "name": "株式会社Human Beings",
      "url": "https://www.humanbeings.co.jp"
    },
    "description": "n8nを用いた業務自動化の要件定義から設計・構築・運用までを一貫して支援します。",
    "areaServed": "JP",
    "serviceType": "IT Consulting"
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main id="main">
        <section className="d-pagehead d-mesh">
          <div className="d-wrap d-pagehead__inner d-pagehead__inner--split">
            <div className="d-pagehead__text">
              <h1 className="d-title"><span className="inline-block">n8n導入・構築</span><span className="inline-block">コンサルティング</span></h1>
              <p className="d-lead">
                ワークフロー自動化ツール「n8n」を使い、部門をまたぐ業務フローを自動化します。n8n公式認定クリエイターが、要件定義から実装、内製化支援まで伴走します。
              </p>
              <div className="d-actions">
                <Link href={CONTACT_N8N} className="d-btn">
                  n8nについて相談する
                </Link>
                <a href="#works" className="d-btn d-btn--sub">
                  公開テンプレートを見る
                </a>
              </div>
            </div>
            <div className="d-pic d-pic--sub" style={{ aspectRatio: "3 / 2" }}>
              <Picture name="flow" />
            </div>
          </div>
        </section>

        <section className="d-section" aria-labelledby="areas-title">
          <div className="d-wrap">
            <SectionHead id="areas-title" title="こんな作業を自動化します" />
            <ul className="d-points">
              {AREAS.map(([title, items]) => (
                <li key={title}>
                  <h3 className="d-heading">{title}</h3>
                  <ul className="d-list">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Figures
          id="scope"
          title="支援範囲"
          en="Scope"
          lead="ツールの導入だけでなく、業務プロセスの見直しから運用の定着までサポートします。"
          items={STEPS}
        />

        <section id="works" className="d-section" aria-labelledby="works-title">
          <div className="d-wrap">
            <SectionHead id="works-title" title="公開テンプレート" en="Templates">
              <p className="d-lead">
                n8nの公式テンプレート集で、代表の中山が公開している7件のワークフローです。
                <SmartLink href={EXTERNAL_LINKS.n8nCreator} className="d-link">
                  n8n.io で一覧を見る
                </SmartLink>
              </p>
            </SectionHead>
            <MiniList items={TEMPLATES} />
          </div>
        </section>

        <section className="d-section d-section--tint" aria-labelledby="price-title">
          <div className="d-wrap">
            <SectionHead id="price-title" title="料金プラン" en="Pricing">
              <p className="d-lead">課題の規模やフェーズに合わせてご提案します。</p>
            </SectionHead>
            <div className="d-prices">
              {PLANS.map((plan) => (
                <div key={plan.name} className="d-price">
                  <h3 className="d-heading">{plan.name}</h3>
                  <p className="d-price__amount">
                    {plan.amount}
                    <small>{plan.unit}</small>
                  </p>
                  <p>{plan.text}</p>
                  <ul className="d-list">
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p>
                    <Link href={CONTACT_N8N} className="d-link">
                      {plan.label}
                    </Link>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="d-section" aria-labelledby="faq-title">
          <div className="d-wrap">
            <SectionHead id="faq-title" title="よくある質問" en="FAQ" />
            <FaqList items={FAQ} />
          </div>
        </section>

        <section className="d-section d-section--tint" aria-labelledby="note-title">
          <div className="d-wrap">
            <SectionHead id="note-title" title="noteの記事" en="Articles">
              <p>
                <SmartLink href={EXTERNAL_LINKS.note} className="d-link">
                  すべてのコラムを見る
                </SmartLink>
              </p>
            </SectionHead>
            <NoteFeed feedUrl="https://note.com/shunnakayamajp/m/md605f12236e4/rss" />
          </div>
        </section>

        <CtaBand
          title="自動化で、人間らしい仕事に時間を使いましょう。"
          body="まずは現状の課題をお聞かせください。対象の業務に合わせて、自動化の進め方をご提案します。"
          label="n8nについて相談する"
          href={CONTACT_N8N}
        />
      </main>
      <SiteFooter />
    </>
  );
}
