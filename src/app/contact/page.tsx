import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "@/components/contact-form";
import { SectionHead } from "@/design/blocks";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "ご相談窓口",
  description:
    "企業の業務自動化・AI社員くんの導入、および制作会社・広告代理店様との協業開発についてのご相談窓口です。通常1〜2営業日以内にご返信します。",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "ご相談窓口 | 株式会社Human Beings",
    description:
      "業務自動化、AI社員くんの導入、制作会社・広告代理店様との協業開発についてのご相談窓口です。",
    url: `${SITE_URL}/contact`,
  },
};

// 遷移元の導線ごとに件名の初期値を入れる。取得項目と送信先は変えない
const TOPIC_SUBJECTS: Record<string, string> = {
  "ai-shain": "AI社員くんについての相談",
  n8n: "n8nによる業務自動化についての相談",
  partner: "協業の相談",
};

const NEXT_STEPS = [
  ["内容の確認", "いただいた内容を確認し、通常1〜2営業日以内にメールでご返信します。"],
  ["オンラインでのヒアリング", "必要に応じて、30分ほどオンラインでお話を伺います。"],
  ["範囲とお見積もりのご提示", "実装範囲・窓口・受入条件と、費用および期間を文書でご提案します。"],
] as const;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const { topic } = await searchParams;
  const key = Array.isArray(topic) ? topic[0] : topic;
  const defaultSubject = (key && TOPIC_SUBJECTS[key]) || "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "トップ", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "ご相談窓口", item: `${SITE_URL}/contact` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main id="main">
        <section className="d-pagehead d-mesh">
          <div className="d-wrap">
            <SectionHead id="contact-title" title="ご相談窓口" as="h1">
              <p className="d-lead">
                自社の業務自動化やAI社員くんの導入から、制作会社・広告代理店様のクライアント案件の開発・協業まで、こちらから受け付けています。要件が固まる前の段階でもお気軽にご連絡ください。
              </p>
            </SectionHead>
          </div>
        </section>
        <div className="d-wrap d-section">
          <div className="d-panel">
            <ContactForm defaultSubject={defaultSubject} />
          </div>
          <div className="d-prices" style={{ marginTop: "3.5rem" }}>
            <div>
              <h2 className="d-heading">ご相談のあとの流れ</h2>
              <ol className="d-steps">
                {NEXT_STEPS.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="d-heading">ご確認ください</h2>
              <ul className="d-list" style={{ marginTop: "1rem" }}>
                <li>このページからのご相談は、株式会社Human Beingsが窓口となります。</li>
                <li>秘密保持契約（NDA）の締結にも対応します。</li>
                <li>顧客名や実データなどの機密情報は、初回のご相談時には不要です。</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
