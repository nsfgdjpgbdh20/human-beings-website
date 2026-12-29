import type { Metadata } from "next";
import { Host_Grotesk, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const siteFont = Zen_Kaku_Gothic_New({
  weight: ["500", "700"],
  display: "swap",
  preload: false,
  variable: "--font-site",
});

const enFont = Host_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-en" });

const TITLE = "株式会社Human Beings | AI導入・業務自動化・システム開発";
const DESCRIPTION =
  "企業の業務自動化と、制作会社・広告代理店の顧客案件の開発を支援します。企業専用AIエージェント「AI社員くん」、n8n等による業務自動化、Webアプリ開発を設計から運用まで一貫対応。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | 株式会社Human Beings",
  },
  description: DESCRIPTION,
  keywords: "AIコンサルティング,AI導入支援,AIエージェント,業務自動化,FDE,AI社員くん,n8n,Human Beings,ヒューマンビーイングス",
  authors: [{ name: "株式会社Human Beings" }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Human Beings",
    images: [
      {
        url: "/og-image.png",
        alt: "Human Beings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "latX6bY3OPEjCCmdl4OjuwrVW4qRqpB9ybla3Q3nEKM",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${siteFont.variable} ${enFont.variable}`}>
      <body>
        <a
          href="#main"
          className="d-skip"
        >
          本文へ移動
        </a>
        {children}
      </body>
    </html>
  );
}
