"use client";

import { useState } from "react";
import Link from "next/link";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: defaultSubject,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        window.location.href = "/thanks";
        return;
      }
      setSubmitError(true);
    } catch (error) {
      console.error("Contact form submission error:", error);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form onSubmit={handleSubmit} className="d-form">
      <Field
        id="name"
        label="お名前"
        hint="会社名・部署名もあわせてご記入いただけると、ご案内がスムーズです。"
      >
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="例：株式会社〇〇 山田太郎"
          required
          aria-describedby="name-hint"
          className="d-input"
        />
      </Field>

      <Field id="email" label="メールアドレス" hint="ご返信はこのアドレスにお送りします。">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="例：yamada@example.co.jp"
          required
          aria-describedby="email-hint"
          className="d-input"
        />
      </Field>

      <Field
        id="subject"
        label="件名"
        hint="例：週次レポート作成の自動化について／制作案件のフォーム連携のご相談"
      >
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          required
          aria-describedby="subject-hint"
          className="d-input"
        />
      </Field>

      <Field
        id="message"
        label="ご相談内容"
        hint="対象の業務や依頼したい実装範囲、お使いのツール、希望時期の目安をお書きください。顧客名や実データの記載は不要です。"
      >
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={8}
          aria-describedby="message-hint"
          placeholder="例：毎週のレポート集計を自動化したい／制作中のLPから予約台帳への連携をスポットで相談したい、など"
          className="d-input"
        />
      </Field>

      {submitError && (
        <div
          role="alert"
          className="d-form-error"
        >
          送信できませんでした。入力内容をご確認のうえ、時間をおいて再度お試しください。
        </div>
      )}

      <div className="d-actions" style={{ alignItems: "center", justifyContent: "space-between" }}>
        <p className="d-small" style={{ flex: "1 1 18rem" }}>
          ご入力いただいた情報は、お問い合わせへの回答とご連絡のために利用します。取り扱いは
          <Link href="/privacy-policy" className="d-link">
            プライバシーポリシー
          </Link>
          をご確認ください。
        </p>
        <button type="submit" disabled={isSubmitting} className="d-btn">
          {isSubmitting ? "送信中…" : "送信する"}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div className="d-field">
      <label htmlFor={id}>
        {label}
        <span>必須</span>
      </label>
      <p id={`${id}-hint`} className="d-small">
        {hint}
      </p>
      {children}
    </div>
  );
}
