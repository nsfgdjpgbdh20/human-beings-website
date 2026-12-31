import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ContactForm } from './contact-form';

// 実際の送信は行わず、APIへ渡す内容だけを確かめる
const mockFetch = vi.fn();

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
    window.history.replaceState(null, '', '/');
  });

  it('入力は3項目で、件名は自動で付けて送信する', async () => {
    render(<ContactForm />);
    expect(screen.getAllByRole('textbox')).toHaveLength(3);

    const body = await submit();
    expect(body.subject).toBe('humanbeings.co.jp からのご相談');
    // プライバシーポリシーに記載した取得項目から増やさない
    expect(Object.keys(body).sort()).toEqual(['email', 'message', 'name', 'subject']);
    expect(body).toMatchObject({ name: '山田太郎', email: 'yamada@example.co.jp', message: '相談です' });
  });

  it('AI社員くん・n8nのページから来たときは、件名で分かるようにする', async () => {
    window.history.replaceState(null, '', '/?topic=ai-shain#contact');
    render(<ContactForm />);
    expect((await submit()).subject).toBe('AI社員くんについての相談');
  });
});
