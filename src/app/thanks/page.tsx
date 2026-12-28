import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { Closing } from "@/design/blocks";
import { PersonBob } from "@/design/people";

export const metadata: Metadata = {
  title: "送信完了",
  description: "ご相談ありがとうございます。",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThanksPage() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Closing
          title="送信が完了しました"
          body="ご相談ありがとうございます。内容を確認のうえ、通常1〜2営業日以内に、ご入力いただいたメールアドレスへご返信します。数日たっても返信が届かない場合は、迷惑メールフォルダをご確認のうえ、お手数ですが再度ご連絡ください。"
          person={<PersonBob />}
          as="h1"
        >
          <div className="d-actions">
            <Link href="/" className="d-btn">
              トップページへ戻る
            </Link>
            <Link href="/ai-shain" className="d-btn d-btn--sub">
              AI社員くんについて見る
            </Link>
          </div>
        </Closing>
      </main>
      <SiteFooter />
    </>
  );
}
