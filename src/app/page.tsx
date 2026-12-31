import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/content/site";
import { HomePage } from "@/design/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.nameEn,
  url: site.url,
  logo: `${site.url}/og-image.png`,
  description:
    "日々の集計や分析の自動化から、広告運用、業務システム開発まで。AI導入、業務自動化、Webアプリ開発を支援します。",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage site={site} form={<ContactForm />} galleryNote={<Partners />} />
    </>
  );
}

function Partners() {
  return (
    <div className="d-notice">
      <h3 className="d-heading">制作会社・広告代理店様との協業にも対応しています</h3>
      <div>
        <p>
          クライアント案件のLP・フォーム連携、レポート集計の自動化、予約・業務Webアプリの実装などを案件単位のスポットでお引き受けします。顧客窓口の分担や保守の有無は着手前にすり合わせます（常駐・24時間対応は対象外です）。
        </p>
        <p style={{ marginTop: "1rem" }}>
          <Link href={site.contactLink.href} className="d-link">
            お問い合わせへ
          </Link>
        </p>
      </div>
    </div>
  );
}
