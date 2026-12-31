"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { ContactFields } from "@/design/contact";

// どのページから来たかで件名を変える（/?topic=n8n#contact のように渡す）。入力項目は増やさない
const TOPIC_SUBJECTS: Record<string, string> = {
  "ai-shain": "AI社員くんについての相談",
  n8n: "n8nによる業務自動化についての相談",
};
const DEFAULT_SUBJECT = "humanbeings.co.jp からのご相談";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const topic = new URLSearchParams(window.location.search).get("topic") ?? "";
    setSending(true);
    setFailed(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: TOPIC_SUBJECTS[topic] ?? DEFAULT_SUBJECT,
          message: data.get("message"),
        }),
      });

      if (response.ok) {
        window.location.href = "/thanks";
        return;
      }
      setFailed(true);
    } catch (error) {
      console.error("Contact form submission error:", error);
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="d-form">
      <ContactFields
        example={site.contact.example}
        sending={sending}
        error={failed ? "送信できませんでした。入力内容をご確認のうえ、時間をおいて再度お試しください。" : undefined}
        note={
          <>
            {site.contact.replyTime}にメールでご返信します。
            <br />
            お預かりした情報の取り扱いは
            <Link href="/privacy-policy" className="d-link">
              プライバシーポリシー
            </Link>
            をご確認ください。
          </>
        }
      />
    </form>
  );
}
