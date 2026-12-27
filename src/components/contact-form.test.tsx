import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ContactForm } from './contact-form';

// 実際の送信は行わず、APIへ渡す内容だけを確かめる
const mockFetch = vi.fn();

const subjectInput = () => screen.getByLabelText(/件名/) as HTMLInputElement;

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

  it('4項目のみをAPIへ送信する', async () => {
    render(<ContactForm />);
    fireEvent.change(subjectInput(), { target: { value: 'フォーム連携のご相談' } });

    const body = await submit();
    expect(body.subject).toBe('フォーム連携のご相談');
    // プライバシーポリシーに記載した取得項目から増やさない
    expect(Object.keys(body).sort()).toEqual(['email', 'message', 'name', 'subject']);
  });

  it('初期件名が指定されていればそのまま入力欄に反映して送信する', async () => {
    render(<ContactForm defaultSubject="AI社員くんについての相談" />);
    expect(subjectInput().value).toBe('AI社員くんについての相談');
    expect((await submit()).subject).toBe('AI社員くんについての相談');
  });
});
