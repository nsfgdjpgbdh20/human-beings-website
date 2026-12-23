import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ContactForm } from './contact-form';

// 実際の送信は行わず、APIへ渡す内容だけを確かめる
const mockFetch = vi.fn();

const PARTNER = '顧客案件の開発（協業）を相談する';
const DIRECT = '自社の業務を相談する';

const subjectInput = () => screen.getByLabelText(/件名/) as HTMLInputElement;
const choose = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

const submit = async () => {
  fireEvent.change(screen.getByLabelText(/お名前/), { target: { value: '山田太郎' } });
  fireEvent.change(screen.getByLabelText(/メールアドレス/), { target: { value: 'yamada@example.co.jp' } });
  fireEvent.change(screen.getByLabelText(/ご相談内容/), { target: { value: '相談です' } });
  fireEvent.click(screen.getByRole('button', { name: '送信する' }));
  await waitFor(() => expect(mockFetch).toHaveBeenCalledTimes(1));
  await screen.findByRole('alert');
  return JSON.parse(mockFetch.mock.calls[0][1].body);
};

describe('ContactForm', () => {
  beforeEach(() => {
    mockFetch.mockReset();
    // 失敗応答にして、完了ページへの遷移を起こさない
    mockFetch.mockResolvedValue({ ok: false });
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('協業を選んで件名を書き換えても、送信する件名に区分が残る', async () => {
    render(<ContactForm />);
    choose(PARTNER);
    fireEvent.change(subjectInput(), { target: { value: 'フォーム連携の見積もり' } });

    const body = await submit();
    expect(body.subject).toBe('【協業】フォーム連携の見積もり');
    // プライバシーポリシーに記載した取得項目から増やさない
    expect(Object.keys(body).sort()).toEqual(['email', 'message', 'name', 'subject']);
    // 画面に表示中の件名は書き換えない
    expect(subjectInput().value).toBe('フォーム連携の見積もり');
  });

  it('自社の相談では件名をそのまま送る', async () => {
    render(<ContactForm defaultSubject="AI社員くんについての相談" />);
    expect((await submit()).subject).toBe('AI社員くんについての相談');
  });

  it('入力済みの区分表記は重ねない', async () => {
    render(<ContactForm defaultMode="partner" defaultSubject="協業の相談" />);
    fireEvent.change(subjectInput(), { target: { value: '【協業】LPの連携' } });
    expect((await submit()).subject).toBe('【協業】LPの連携');
  });

  it('空白だけの件名には区分を付けない', async () => {
    render(<ContactForm defaultMode="partner" />);
    fireEvent.change(subjectInput(), { target: { value: '　 ' } });
    expect((await submit()).subject).toBe('');
  });

  it('AI社員くんの導線から協業へ切り替えると件名も替わり、戻すと元に戻る', () => {
    render(<ContactForm defaultSubject="AI社員くんについての相談" />);
    choose(PARTNER);
    expect(subjectInput().value).toBe('協業の相談');
    choose(DIRECT);
    expect(subjectInput().value).toBe('AI社員くんについての相談');
  });

  it('利用者が書いた件名は区分を切り替えても消さない', () => {
    render(<ContactForm />);
    fireEvent.change(subjectInput(), { target: { value: '予約台帳の相談' } });
    choose(PARTNER);
    expect(subjectInput().value).toBe('予約台帳の相談');
  });
});
