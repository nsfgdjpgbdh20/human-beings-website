import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { ChatSample } from "@/components/chat-sample";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { DayRow, Facts, SectionHead } from "@/design/blocks";
import { CONTACT_HREF, SITE_URL } from "@/lib/site";

const DESCRIPTION =
  "AI社員くんは、会社ごとに設計・構築し、いつものチャットに配属するAIエージェントです。集計・調査・レポートの下書きなどを任せ、判断と確認は人が行います。株式会社Human Beingsが設計から運用まで支援します。";

export const metadata: Metadata = {
  title: "AI社員くん｜会社専用のAIエージェント",
  description: DESCRIPTION,
  alternates: { canonical: "/ai-shain" },
  openGraph: {
    title: "AI社員くん｜会社専用のAIエージェント | 株式会社Human Beings",
    description: DESCRIPTION,
    url: `${SITE_URL}/ai-shain`,
    type: "website",
  },
};

const CONTACT_AI = `${CONTACT_HREF}?topic=ai-shain`;

// 任せられる仕事の例。ai：AI社員がやること / human：人に残すこと
const TASKS = [
  {
    name: "週次・月次のレポート",
    ai: "広告やアクセス解析の数字を集めてレポートの下書きをつくり、チャットで知らせる",
    human: "内容の確認と、社内・取引先への共有",
  },
  {
    name: "数字の見張り",
    ai: "毎日の数字を確認し、いつもと違う動きがあれば報告。考えられる理由と対応案の下書きを添える",
    human: "配信や予算などを変えるかどうかの判断",
  },
  {
    name: "競合・市場の調査",
    ai: "決めたサイトや情報源の更新を確認し、変化を要約して共有",
    human: "どの情報を次の施策に使うか",
  },
  {
    name: "メールや文章の下書き",
    ai: "問い合わせへの返信や社内向けの文章を、社内の言い回しに合わせて下書き",
    human: "内容の確認と送信",
  },
  {
    name: "入力・集計",
    ai: "スプレッドシートへの転記や集計を、いつものツールから直接処理",
    human: "結果の確認",
  },
] as const;

// AI社員の1日（例）。human がある行は人が確認・判断する場面
const DAY = [
  { time: "7:30", title: "数字を集める", text: "前日の広告とアクセス解析の数字を取り込み、スプレッドシートに記入。" },
  { time: "8:00", title: "朝の報告", text: "前日の要点をチャットに投稿。" },
  { time: "11:20", title: "変化に気づく", text: "広告の1件あたりの費用が急に上がったことを知らせ、確認を依頼。", human: "担当者が配信を止めるか判断" },
  { time: "14:00", title: "競合を調べる", text: "競合サイトの新しいキャンペーンを見つけ、内容をまとめて共有。" },
  { time: "16:30", title: "返信を下書き", text: "問い合わせへの返信を、社内の言い回しで下書き。", human: "担当者が確認して送信" },
  { time: "月曜 8:00", title: "週次レポート", text: "先週分のレポートの下書きを置き、改善案を添える。", human: "担当者が案を選ぶ" },
] as const;

const TOOLS = [
  { group: "チャット", items: ["Slack", "Microsoft Teams", "Chatwork", "LINE WORKS", "Google Chat"] },
  { group: "業務・マーケティング", items: ["GA4", "Googleタグマネージャー", "Microsoft Clarity", "Google広告", "Meta広告", "スプレッドシート"] },
] as const;

const DELIVERABLES = [
  ["業務の整理シート", "AI社員に任せる仕事、人が確認する点、扱うデータの範囲をまとめたもの"],
  ["AI社員の本体と接続設定", "合意した担当業務で動くAI社員と、チャット・業務ツールとの接続"],
  ["権限と通知の設計", "必要な範囲に絞ったアクセス権、報告のタイミング、確認を求める操作の一覧"],
  ["受入の記録", "事前に決めた受入項目を、実際の業務に近い条件で確認した結果"],
  ["手順書と操作説明", "頼み方、確認のしかた、止めたいときの手順"],
  ["説明会・研修", "経営陣向けの説明会と、現場の方向けの使い方の研修"],
] as const;

const POINTS = [
  ["同僚に頼むように", "チャットで「〇〇さん、先週の数字まとめて」と頼めます。AIの使い方を覚える必要はありません。"],
  ["担当が決まっているから、自分から動く", "決まった時間に数字を集め、いつもと違う動きに気づいたら報告します。"],
  ["確認する人がいるから、任せられる", "送信・設定変更・支払いは担当者の確認を経てから。どこまで任せるかは会社ごとに決めます。"],
] as const;

const PRICES = [
  {
    name: "初期構築（最初に一度）",
    amount: "100",
    unit: "万円〜",
    items: ["業務の洗い出し・設計", "AI社員の構築・ツールとの接続", "実際の業務に近い条件での検証", "経営陣向け説明会・現場向け研修"],
  },
  {
    name: "運用・保守（配属後、毎月）",
    amount: "5",
    unit: "万円〜／月",
    items: ["稼働の確認・不具合の対応", "使い方の相談", "月次レポート", "基本1台分の端末・環境の維持費"],
  },
] as const;

const FAQ = [
  [
    "どんな会社に向いていますか？",
    "同じ作業を毎週・毎月くり返していて、その手順がある程度決まっている会社です。作業が月に数回しかない場合や、AIチャットで十分こなせている場合は、既製のツールのほうが早いこともあります。その場合は正直にお伝えします。",
  ],
  [
    "どのチャットツールで使えますか？",
    "Slack・Microsoft Teams・Chatwork・LINE WORKS・Google Chatなど、お使いのツールと必要な権限を確認して、対応できるかをご案内します。",
  ],
  [
    "AI社員に名前をつけられますか？",
    "つけられます。社内で呼びやすい名前をつけてください。名前と担当が決まっていると、仕事を割り振りやすくなります。",
  ],
  [
    "社内のアカウントやデータはどう扱いますか？",
    "必要最小限の権限で接続します。利用する外部のAI、アクセスする情報の範囲、秘密保持の条件を導入前に確認します。",
  ],
  [
    "月額料金には何が含まれますか？",
    "稼働の確認、不具合の対応、使い方の相談、月次レポート、基本1台分の端末・環境の維持費です。AIの利用料は、お客様に直接ご契約・お支払いいただきます。",
  ],
  [
    "任せたい仕事が増えたり、ツールの仕様が変わったりしたら？",
    "すでにある機能の不具合の修正と、新しい仕事・機能・連携の追加は分けて扱い、追加や改善は別にお見積もりします。連携先の仕様変更にどこまで対応するかは、契約前にお伝えします。",
  ],
  [
    "最低契約期間や解約の条件は？",
    "契約前に個別にご案内します。サポートする曜日・時間帯や、最初の対応までの目安も、契約のときに決めます。",
  ],
] as const;

export default function AiShainPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI社員くん",
    serviceType: "AIエージェントの設計・構築・運用支援",
    provider: { "@type": "Organization", name: "株式会社Human Beings", url: SITE_URL },
    areaServed: "JP",
    description: DESCRIPTION,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main id="main">
        <section className="d-pagehead d-mesh">
          <div className="d-wrap d-pagehead__inner d-pagehead__inner--split">
            <div className="d-pagehead__text">
              <h1 className="d-title">
                いつものチャットに、
                <br />
                会社専用のAI社員を。
              </h1>
              <p className="d-lead">
                AI社員くんは、会社ごとに設計・構築するAIエージェントです。名前と担当業務、確認する人を決めてチャットに配属し、集計・調査・レポートの下書きなどの定型業務を任せます。判断と確認は、人が行います。
              </p>
              <div className="d-actions">
                <Link href={CONTACT_AI} className="d-btn">
                  AI社員くんについて相談する
                </Link>
                <a href="#pricing" className="d-btn d-btn--sub">
                  料金の考え方を見る
                </a>
              </div>
            </div>
            <ChatSample />
          </div>
        </section>

        <section className="d-section" aria-labelledby="about-title">
          <div className="d-wrap">
            <SectionHead id="about-title" title="名前と担当と、確認する人がいるAI。">
              <p className="d-lead">
                AIチャットは、人が話しかけて初めて動きます。AI社員は、担当業務と動くタイミングを決めておくことで、頼まれる前に決まった仕事を進め、結果をチャットで報告します。
              </p>
            </SectionHead>
            <ul className="d-points">
              {POINTS.map(([title, text]) => (
                <li key={title}>
                  <h3 className="d-heading">{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="d-section d-section--tint" aria-labelledby="tasks-title">
          <div className="d-wrap">
            <SectionHead id="tasks-title" title={"下書きと集計は\nAI社員が。\n判断と確認は人が。"}>
              <p className="d-lead">
                はじめはマーケティングまわりの集計・調査・レポート作成から検討するのがおすすめです。
              </p>
            </SectionHead>
            <table className="d-table">
              <caption className="d-sr">任せられる仕事の例と、AI社員と人の分担</caption>
              <thead>
                <tr>
                  <th scope="col">仕事</th>
                  <th scope="col">AI社員がやること</th>
                  <th scope="col">人に残すこと</th>
                </tr>
              </thead>
              <tbody>
                {TASKS.map((t) => (
                  <tr key={t.name}>
                    <th scope="row">{t.name}</th>
                    <td data-label="AI社員がやること">{t.ai}</td>
                    <td data-label="人に残すこと">{t.human}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="d-small" style={{ marginTop: "1.5rem" }}>
              掲載は業務の例です。実現の方法と範囲は、業務を確認してからご提案します。
            </p>
          </div>
        </section>

        <DayRow
          id="day"
          title="AI社員の1日（例）"
          lead="朝の数字集めから、気づいたことの報告まで。人は、判断と確認に集中できます。架空の例で、動く時間と担当業務は会社ごとに決めます。"
          items={DAY}
        />

        <section className="d-section" aria-labelledby="tools-title">
          <div className="d-wrap">
            <SectionHead id="tools-title" title="つなげられるツール" en="Tools">
              <p className="d-lead">
                お使いのツールの仕様・契約・権限を確認して、対応できるかをご案内します。下記は検討の多い例です。
              </p>
            </SectionHead>
            <div className="d-prices">
              {TOOLS.map((g) => (
                <div key={g.group}>
                  <h3 className="d-heading">{g.group}</h3>
                  <p style={{ marginTop: "0.5rem" }}>{g.items.join("、")}</p>
                </div>
              ))}
            </div>
            <p className="d-small" style={{ marginTop: "2rem" }}>
              記載のツール名は各社の商標です。各社との提携や認定を示すものではありません。
            </p>
          </div>
        </section>

        <Facts id="delivery" title="お渡しするもの" en="Deliverables" rows={DELIVERABLES} />

        <section id="pricing" className="d-section d-section--tint" aria-labelledby="pricing-title">
          <div className="d-wrap">
            <SectionHead id="pricing-title" title="料金の考え方" en="Pricing">
              <p className="d-lead">
                会社ごとにつくるため、下記は目安です。対象の業務、つなげるツール、承認の流れを確認し、範囲と費用を事前にご案内します。
              </p>
            </SectionHead>
            <div className="d-prices">
              {PRICES.map((price) => (
                <div key={price.name} className="d-price">
                  <h3 className="d-heading">{price.name}</h3>
                  <p className="d-price__amount">
                    {price.amount}
                    <small>{price.unit}（税別）</small>
                  </p>
                  <ul className="d-list">
                    {price.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ul className="d-list d-small" style={{ marginTop: "2rem" }}>
              <li>AIの利用料は、お客様に直接ご契約・お支払いいただきます。</li>
              <li>対象の業務やつなげるツールが増える場合、承認の流れが複雑な場合は、初期構築の費用が上がります。</li>
              <li>新しい仕事・機能・連携の追加は、別にお見積もりします。</li>
              <li>研修のみ、小さな業務自動化のみのご依頼は、範囲を決めて個別にお見積もりします。</li>
            </ul>
          </div>
        </section>

        <section className="d-section" aria-labelledby="faq-title">
          <div className="d-wrap">
            <SectionHead id="faq-title" title="よくある質問" en="FAQ" />
            <FaqList items={FAQ} />
          </div>
        </section>

        <CtaBand
          title="任せたい作業を、一つ教えてください。"
          body="いまの手順と使っているツールを伺い、AI社員に任せられる範囲と、人が確認すべき点を整理します。費用と期間は、範囲が決まってからご提案します。"
          label="相談内容を送る"
          href={CONTACT_AI}
        />
      </main>
      <SiteFooter />
    </>
  );
}
