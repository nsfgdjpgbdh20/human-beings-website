import { SmartLink } from "./blocks";
import { SiteFrame, type SiteContent } from "./site";

type PolicySection = { title: string; body: readonly string[]; items?: readonly string[] };

/** 両サイトの src/content/policy.ts が持つ項目。サイトごとに違う事実だけを書く */
export type PolicyContent = {
  /** 本文での自称。会社は「当社」、個人は「運営者」 */
  self: string;
  collected: readonly string[];
  purposes: readonly string[];
  processors: readonly string[];
  foreign: string;
  retention: string;
  /** 「アクセス情報とCookie」に足す説明 */
  access?: string;
  operator: readonly string[];
  enacted: string;
};

const sectionsOf = (p: PolicyContent): PolicySection[] => [
  {
    title: "取得する情報",
    body: [`${p.self}は、本ウェブサイトのお問い合わせフォームを通じて、次の情報を取得します。`],
    items: p.collected,
  },
  { title: "利用目的", body: ["取得した個人情報は、次の目的の範囲で利用します。"], items: p.purposes },
  {
    title: "第三者への提供",
    body: [
      `${p.self}は、法令に基づく場合を除き、ご本人の同意を得ずに個人情報を第三者に提供しません。`,
      "ただし、利用目的の達成に必要な範囲で、個人情報の取扱いを外部に委託することがあります。この場合、委託先を適切に選び、必要かつ適切な監督を行います。",
    ],
  },
  { title: "取扱いの委託", body: [`${p.self}は、次の業務について個人情報の取扱いを委託しています。`], items: p.processors },
  { title: "外国にある事業者の利用", body: [p.foreign] },
  {
    title: "安全管理のための措置",
    body: [
      `${p.self}は、個人情報の漏えい、滅失または毀損を防ぐため、アクセスできる者の限定、認証情報の適切な管理、通信の暗号化など、必要かつ適切な措置を講じます。${p.retention}`,
    ],
  },
  {
    title: "アクセス情報とCookie",
    body: [
      "本ウェブサイトは、アクセス解析ツールや広告配信のためのCookieを使用していません。ウェブサイトの配信のために、配信事業者のサーバーにアクセスの記録（IPアドレス、閲覧日時、ブラウザの種類など）が一時的に記録されることがあります。",
      ...(p.access ? [p.access] : []),
      "今後アクセス解析などを導入する場合は、導入前に本ポリシーを改定してお知らせします。",
    ],
  },
  {
    title: "開示・訂正・利用停止などのご請求",
    body: [
      "ご本人から、保有個人データの利用目的の通知、開示、訂正・追加・削除、利用の停止・消去、第三者提供の停止、第三者提供記録の開示のご請求があった場合は、ご本人であることを確認したうえで、法令に従い遅滞なく対応します。ご請求は下記の窓口までご連絡ください。",
    ],
  },
  {
    title: "本ポリシーの変更",
    body: ["法令の改正や取扱いの変更に応じて、本ポリシーを変更することがあります。変更後の内容は、本ウェブサイトに掲載した時点から適用します。"],
  },
];

/** プライバシーポリシーのページ。共通の条文はここ、サイトごとの事実は content/policy.ts */
export function PolicyPage({ site, policy }: { site: SiteContent; policy: PolicyContent }) {
  const sections = sectionsOf(policy);
  return (
    <SiteFrame site={site}>
      <section className="d-pagehead">
        <div className="d-wrap d-pagehead__text">
          <h1 className="d-title">プライバシーポリシー</h1>
          <p style={{ maxWidth: "44rem" }}>
            {`${site.name}（以下「${policy.self}」）は、本ウェブサイトでお預かりする個人情報を、個人情報の保護に関する法律その他の法令を守り、以下のとおり取り扱います。`}
          </p>
        </div>
      </section>
      <article className="d-wrap d-policy">
        <ol>
          {sections.map((section, i) => (
            <li key={section.title}>
              <h2 className="d-heading">
                {i + 1}. {section.title}
              </h2>
              {section.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {section.items ? (
                <ul className="d-list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
          <li>
            <h2 className="d-heading">{sections.length + 1}. お問い合わせ窓口</h2>
            <p>
              個人情報の取扱いに関するご質問・ご請求は、
              <SmartLink href={site.contactLink.href} className="d-link">
                お問い合わせ
              </SmartLink>
              のフォームからご連絡ください。
            </p>
            <ul className="d-list">
              {policy.operator.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        </ol>
        <p className="d-small">制定：{policy.enacted}</p>
      </article>
    </SiteFrame>
  );
}
