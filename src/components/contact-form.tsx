"use client";

import { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";

type ContactMode = "direct" | "partner";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const FIELD_CLASS =
  "block w-full rounded-md border border-line-strong bg-surface px-4 text-[16px] text-ink placeholder:text-[#6b737c] transition-colors focus:border-ai focus:outline-none focus:ring-2 focus:ring-ai/25";

const MODE_PRESETS: Record<
  ContactMode,
  {
    label: string;
    subject: string;
    subjectHint: string;
    messageHint: string;
    messagePlaceholder: string;
  }
> = {
  direct: {
    label: "自社の業務を相談する",
    subject: "",
    subjectHint: "例：週次レポート作成の自動化について",
    messageHint:
      "対象の業務、使っているツール、作業の頻度、ご希望の時期などを分かる範囲でお書きください。機密情報や個人情報は不要です。",
    messagePlaceholder:
      "例：毎週月曜に、広告とアクセス解析の数字をスプレッドシートにまとめて社内チャットで共有しています。下書きまでを自動化したいです。",
  },
  partner: {
    label: "協業・外部開発を相談する",
    subject: "協業の相談",
    subjectHint: "初期入力の「協業の相談」はそのままでも、案件に合わせて書き換えても構いません。",
    messageHint:
      "依頼したい実装範囲、お使いのツール、希望時期の目安をお書きください。顧客名や実データの記載は不要です。",
    messagePlaceholder:
      "例：制作中のLPから予約台帳への登録部分を依頼したいです。費用の目安や対応可否を相談できますでしょうか。",
  },
};

// 件名を書き換えても協業の相談だと分かるよう、送信時に件名の先頭へ付ける
const PARTNER_SUBJECT_PREFIX = "【協業】";

const toSubmittedSubject = (mode: ContactMode, subject: string) => {
  const trimmed = subject.trim();
  // 空の件名には付けず、APIの必須チェックに任せる
  return mode === "partner" && trimmed && !trimmed.startsWith(PARTNER_SUBJECT_PREFIX)
    ? `${PARTNER_SUBJECT_PREFIX}${trimmed}`
    : trimmed;
};

export function ContactForm({
  defaultSubject = "",
  defaultMode = "direct",
}: {
  defaultSubject?: string;
  defaultMode?: ContactMode;
}) {
  const [mode, setMode] = useState<ContactMode>(defaultMode);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: defaultSubject,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const preset = MODE_PRESETS[mode];

  // 区分ごとの件名の初期値。導線（?topic=）で渡された件名は、その導線の区分に使う
  const initialSubjects: Record<ContactMode, string> = {
    direct: MODE_PRESETS.direct.subject,
    partner: MODE_PRESETS.partner.subject,
    [defaultMode]: defaultSubject || MODE_PRESETS[defaultMode].subject,
  };

  // 相談種別ボタンの切り替え時、件名が空または初期値のままなら連動更新する
  const handleModeChange = (nextMode: ContactMode) => {
    setMode(nextMode);
    setFormData((prev) => {
      const isDefaultOrEmpty =
        prev.subject.trim() === "" ||
        prev.subject === initialSubjects.direct ||
        prev.subject === initialSubjects.partner;
      if (!isDefaultOrEmpty) {
        return prev;
      }
      return { ...prev, subject: initialSubjects[nextMode] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          subject: toSubmittedSubject(mode, formData.subject),
        }),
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
    <form onSubmit={handleSubmit} className="space-y-7">
      <fieldset className="space-y-2.5">
        <legend className="text-[14px] font-semibold text-ink">ご相談の種類</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {(["direct", "partner"] as const).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => handleModeChange(key)}
                className={
                  active
                    ? "min-h-11 rounded-md border border-ink bg-ink px-4 py-2 text-[14px] font-semibold text-white transition-colors"
                    : "min-h-11 rounded-md border border-line-strong bg-surface px-4 py-2 text-[14px] font-semibold text-ink transition-colors hover:border-ink"
                }
              >
                {MODE_PRESETS[key].label}
              </button>
            );
          })}
        </div>
      </fieldset>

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
          className={`${FIELD_CLASS} h-12`}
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
          className={`${FIELD_CLASS} h-12`}
        />
      </Field>

      <Field id="subject" label="件名" hint={preset.subjectHint}>
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          required
          aria-describedby="subject-hint"
          className={`${FIELD_CLASS} h-12`}
        />
      </Field>

      <Field id="message" label="ご相談内容" hint={preset.messageHint}>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={8}
          aria-describedby="message-hint"
          placeholder={preset.messagePlaceholder}
          className={`${FIELD_CLASS} min-h-[200px] py-3 leading-[1.8]`}
        />
      </Field>

      {submitError && (
        <div
          role="alert"
          className="rounded-md border border-[#f1b8b2] bg-[#fdf0ee] px-4 py-3 text-[14px] leading-[1.8] text-destructive"
        >
          送信できませんでした。入力内容をご確認のうえ、時間をおいて再度お試しください。
        </div>
      )}

      <div className="space-y-4 border-t border-line pt-6">
        <p className="text-[13px] leading-[1.8] text-muted-ink">
          ご入力いただいた情報は、お問い合わせへの回答とご連絡のために利用します。取り扱いは
          <Link href="/privacy-policy" className="text-ai underline underline-offset-4">
            プライバシーポリシー
          </Link>
          をご確認ください。
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
        >
          {isSubmitting ? (
            <span>送信中…</span>
          ) : (
            <>
              <Send aria-hidden className="h-4 w-4" />
              送信する
            </>
          )}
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
    <div className="space-y-2">
      <label htmlFor={id} className="flex items-center gap-2 text-[15px] font-semibold text-ink">
        {label}
        <span className="rounded-sm bg-human-soft px-1.5 text-[11px] font-semibold text-human">
          必須
        </span>
      </label>
      {children}
      <p id={`${id}-hint`} className="text-[13px] leading-[1.7] text-muted-ink">
        {hint}
      </p>
    </div>
  );
}
