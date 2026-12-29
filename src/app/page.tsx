import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { Facts, Figures, Gallery, Hero, SectionHead, SmartLink, type GalleryItem, type RowItem } from "@/design/blocks";
import { Scene, type Slip } from "@/design/scene";
import { COMPANY, CONTACT_HREF, EXTERNAL_LINKS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// 冒頭で流れる作業。raw が整える前、done が整ったあと。中身は架空の表示例
const SLIPS: Slip[] = [
  { raw: "広告の数字", done: "週次レポート", view: "report" },
  {
    raw: "問い合わせメール",
    done: "返信の下書き",
    view: "text",
    text: "お問い合わせありがとうございます。\nご希望の日時を確認いたしました。\n14日（水）13時30分からご案内できます。\nご都合はいかがでしょうか。",
  },
  {
    raw: "予約の連絡",
    done: "予約台帳",
    view: "table",
    rows: [["10:00", "初回相談", "確定"], ["11:30", "打ち合わせ", "確定"], ["13:30", "初回相談", "調整中"], ["16:00", "見学", "確定"]],
  },
  {
    raw: "申請のメモ",
    done: "社内の申請書",
    view: "table",
    rows: [["備品の購入", "モニター 2台", "記入済み"], ["出張", "大阪 1泊2日", "記入済み"], ["研修の参加", "オンライン", "記入済み"]],
  },
  {
    raw: "顧客リスト",
    done: "顧客台帳",
    view: "table",
    rows: [["A社", "見積もりを送付", "返信待ち"], ["B社", "初回の打ち合わせ", "日程確定"], ["C社", "契約の更新", "来月"], ["D社", "資料の送付", "完了"]],
  },
];

const SERVICES: GalleryItem[] = [
  {
    title: "AI導入支援・AI社員くん",
    body: [
      "いつものチャットに配属し、定型業務の下書きや定期報告を担う会社専用のAIエージェントを構築します。",
      "導入時の研修から運用改善まで一貫して支援します。",
    ],
    meta: "初期構築 100万円〜、運用 月5万円〜（税別）",
    picture: "chat",
    tone: "sub",
    href: "/ai-shain",
    linkLabel: "AI社員くんの詳細を見る",
  },
  {
    title: "業務自動化・システム連携",
    body: [
      "n8n・GAS・各種APIを使い、問い合わせの下書き作成や、フォームと台帳・チャット間の連携など、日々の手作業を自動化します。",
    ],
    meta: "対象業務・連携先に応じて個別にお見積もり",
    picture: "flow",
    tone: "ground",
    href: "/n8n",
    linkLabel: "n8n構築支援を見る",
  },
  {
    title: "Webアプリ・業務システム開発",
    body: [
      "予約・回数券管理や顧客台帳、社内申請ツールなど、スプレッドシートでは扱いにくくなった業務をWebアプリとして設計・開発します。",
    ],
    meta: "対象範囲・仕様に応じて個別にお見積もり",
    picture: "system",
    tone: "tint",
    href: CONTACT_HREF,
    linkLabel: "開発について問い合わせる",
  },
];

const PROCESS: RowItem[] = [
  { mark: "1", title: "ヒアリング・整理", text: "対象の業務や使用ツール、人が確認すべき点を整理します。" },
  { mark: "2", title: "範囲とお見積もり", text: "実装範囲と受入条件をすり合わせ、費用と期間をご提示します。" },
  { mark: "3", title: "実装・動作検証", text: "合意した仕様で構築し、実務に近い条件で動作を確かめます。" },
  { mark: "4", title: "引き渡し・運用", text: "操作手順書をお渡しし、必要に応じて保守や改善を行います。" },
];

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main id="main">
        <Hero
          lines={["AIとシステム開発で、", "企業の業務を自動化する。"]}
          lead="日々の集計や転記の自動化から、制作会社・広告代理店様のクライアント案件の開発まで。業務整理・実装・運用を、必要な範囲に絞ってお引き受けします。"
          actions={
            <>
              <Link href={CONTACT_HREF} className="d-btn">
                お問い合わせ
              </Link>
              <Link href="/ai-shain" className="d-btn d-btn--sub">
                AI社員くんを見る
              </Link>
            </>
          }
          scene={<Scene slips={SLIPS} />}
        />

        <section id="services" className="d-section" aria-labelledby="services-title">
          <div className="d-wrap">
            <SectionHead id="services-title" title="事業内容" en="Services">
              <p className="d-lead">
                AIエージェントの本格導入から、スポットの業務自動化やWebアプリ開発まで、課題の大きさに合わせてご支援します。
              </p>
            </SectionHead>
            <Gallery items={SERVICES} />

            <div className="d-notice">
              <h3 className="d-heading">制作会社・広告代理店様との協業にも対応しています</h3>
              <div>
                <p>
                  クライアント案件のLP・フォーム連携、レポート集計の自動化、予約・業務Webアプリの実装などを案件単位のスポットでお引き受けします。顧客窓口の分担や保守の有無は着手前にすり合わせます（常駐・24時間対応は対象外です）。
                </p>
                <p style={{ marginTop: "1rem" }}>
                  <Link href={CONTACT_HREF} className="d-link">
                    ご相談窓口へ
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <Figures id="process" title="進め方" en="Process" lead="範囲と受入条件を合意してから構築に進みます。" items={PROCESS} />

        <Facts
          id="company"
          title="会社概要"
          en="Company"
          side={
            <p>
              品質を保つため、同時にお引き受けする構築案件の数を限っています。既製ツールの方が合う場合は、その旨を正直にお伝えします。
            </p>
          }
          rows={[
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
            [
              "代表の公開制作物",
              <div key="n8n">
                <p>
                  ワークフロー自動化ツールn8nの公式テンプレート集に、代表の中山が作成したワークフローを公開しています。
                </p>
                <p>
                  <SmartLink href={EXTERNAL_LINKS.n8nCreator} className="d-link">
                    n8n.io で見る
                  </SmartLink>
                </p>
              </div>,
            ],
          ]}
        />

        <CtaBand
          title="自社の自動化も、クライアント案件の開発も。"
          body="対象業務や連携したいツールを伺い、対応できる範囲と費用の目安をご案内します。要件が固まる前の段階でもお気軽にお問い合わせください。"
        />
      </main>
      <SiteFooter />
    </>
  );
}
