import type { ReactNode } from "react";

/** 問い合わせの入力欄。両サイトで項目と並びをそろえる。送信のしかたは各サイトの form が受け持つ */
export function ContactFields({ example, note, error, sending = false }: { example: string; note: ReactNode; error?: string; sending?: boolean }) {
  return (
    <>
      <div className="d-field">
        <label htmlFor="contact-name">
          お名前<span>必須</span>
        </label>
        <p id="contact-name-hint" className="d-small">
          例：山田 太郎（会社名・屋号があればご併記ください）
        </p>
        <input id="contact-name" name="name" type="text" autoComplete="name" required aria-describedby="contact-name-hint" className="d-input" />
      </div>

      <div className="d-field">
        <label htmlFor="contact-email">
          メールアドレス<span>必須</span>
        </label>
        <p id="contact-email-hint" className="d-small">
          例：yamada@example.com
        </p>
        <input id="contact-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="contact-email-hint" className="d-input" />
      </div>

      <div className="d-field">
        <label htmlFor="contact-message">
          ご相談内容<span>必須</span>
        </label>
        <div id="contact-message-hint" className="d-small">
          <p>例：{example}</p>
          <p>お使いのツールや希望時期があればあわせてご記入ください。機密情報や実データは不要です。</p>
        </div>
        <textarea id="contact-message" name="message" rows={6} required aria-describedby="contact-message-hint" className="d-input" />
      </div>

      {error ? (
        <div role="alert" className="d-form-error">
          {error}
        </div>
      ) : null}

      <div className="d-actions" style={{ alignItems: "center", justifyContent: "space-between" }}>
        <p className="d-small" style={{ flex: "1 1 18rem" }}>
          {note}
        </p>
        <button type="submit" disabled={sending} className="d-btn">
          {sending ? "送信中…" : "送信する"}
        </button>
      </div>
    </>
  );
}
