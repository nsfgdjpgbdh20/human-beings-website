import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { siteMetadata } from "@/design/site";

// サイトで使う文字だけを入れた軽い書体。文章を変えたら agency/site-design/fonts.mjs で作り直す
const siteFont = localFont({
  src: [
    { path: "../fonts/site-500.woff2", weight: "500" },
    { path: "../fonts/site-700.woff2", weight: "700" },
  ],
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-site",
});

const enFont = Host_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-en" });

const images = [{ url: "/og-image.png", alt: "Human Beings" }];

export const metadata: Metadata = siteMetadata(site, {
  keywords: "AIコンサルティング,AI導入支援,AIエージェント,業務自動化,FDE,AI社員くん,n8n,Human Beings,ヒューマンビーイングス",
  authors: [{ name: site.name }],
  openGraph: { images },
  twitter: { images: ["/og-image.png"] },
  robots: { index: true, follow: true },
  verification: { google: "latX6bY3OPEjCCmdl4OjuwrVW4qRqpB9ybla3Q3nEKM" },
  icons: { icon: "/favicon.ico", apple: "/apple-icon.png" },
});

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
