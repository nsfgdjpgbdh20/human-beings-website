import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/design/blocks";
import { site } from "@/content/site";
import { SiteFrame } from "@/design/site";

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
    <SiteFrame site={site}>
      <Closing
        title="送信が完了しました"
        body={`ご相談ありがとうございます。内容を確認のうえ、${site.contact.replyTime}に、ご入力いただいたメールアドレスへご返信します。数日たっても返信が届かない場合は、迷惑メールフォルダをご確認のうえ、お手数ですが再度ご連絡ください。`}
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
    </SiteFrame>
  );
}
