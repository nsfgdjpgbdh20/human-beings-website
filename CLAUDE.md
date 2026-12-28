# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 言語設定

**常に日本語で思考し、日本語で出力すること。** コードのコメントも日本語で記述する。

## プロジェクト概要

株式会社Human Beingsのコーポレートサイト。AIコンサルティング・エンジニアリング（FDE型のAI導入支援）の会社として、主力サービス「AI社員くん」と相談窓口を案内する。会社情報・ナビゲーションの定義は `src/lib/site.ts` に集約している。未確認の実績・効果の数値・所在地は掲載しない。

## コマンド

```bash
# 開発
npm run dev          # 開発サーバー起動（Turbopack使用、http://localhost:3000）
npm run build        # 本番ビルド
npm start            # 本番サーバー起動
npm run lint         # ESLintチェック

# テスト（Vitest）
npm run test         # テスト実行
npm run test:ui      # UIモードでテスト実行
npm run test:coverage # カバレッジレポート付きテスト
```

## アーキテクチャ

### 技術スタック
- **フレームワーク**: Next.js 15（App Router）+ TypeScript
- **スタイリング**: Tailwind CSS v4
- **見た目と動き**: 個人サイトと共通の部品（`src/design/`）。サイト固有の色・書体・丸みは `src/theme.css`
- **メール送信**: Resend API（未設定時はコンソール出力にフォールバック）
- **テスト**: Vitest + Testing Library + happy-dom

### プロジェクト構成
```
src/
├── app/                    # Next.js App Routerページ
│   ├── api/
│   │   ├── contact/       # お問い合わせAPI（POST /api/contact）
│   │   └── note-feed/     # note.com用RSSフィードプロキシ
│   ├── page.tsx           # トップ（事業内容・協業案内・進め方・会社概要）
│   ├── ai-shain/          # AI社員くん詳細
│   ├── contact/           # ご相談窓口（?topic=ai-shain|n8n で件名の初期値を設定）
│   ├── n8n/               # n8nサービスページ
│   ├── privacy-policy/    # プライバシーポリシー
│   └── thanks/            # サンクスページ（問い合わせ後）
├── design/                # 共通デザインの配布先（直接編集しない。原本は agency/site-design/src/）
├── theme.css              # 会社サイトだけの色・書体・角の丸み
├── components/
│   ├── navigation.tsx / site-footer.tsx / cta-band.tsx  # 共通部品に会社の情報を渡す
│   ├── brand-mark.tsx     # 正式ロゴ
│   ├── chat-sample.tsx    # チャットの表示例（架空と明記）
│   ├── faq-list.tsx / note-feed.tsx
│   ├── contact-form.tsx   # お問い合わせフォーム（取得項目は名前・メール・件名・本文のみ）
│   └── ui/                # shadcn/ui（現在はどのページからも未使用）
└── lib/
    ├── site.ts            # 会社情報・ナビゲーション・外部リンク
    └── utils.ts           # ユーティリティ関数（cn: クラス名結合）
```

### 主要パターン

**パスエイリアス**: `@/`は`src/`にマッピング（tsconfig.jsonとvitest.config.tsで設定）

**デザインの変更**: 配置・動き・絵は `agency/site-design/src/` を編集し、`node site-design/sync.mjs` で両サイトへ配る。手順は `agency/site-design/README.md`

**お問い合わせフロー**: フォーム送信 → `/api/contact` → Resend APIでメール送信 → `/thanks`へリダイレクト

### 環境変数（メール送信用）
```
RESEND_API_KEY=        # Resend APIキー
RESEND_FROM_EMAIL=     # 送信元メールアドレス（デフォルト: onboarding@resend.dev）
CONTACT_TO_EMAIL=      # 受信先メールアドレス
```

## UIテスト（Chrome拡張）

ClaudeのChrome拡張（claude-in-chrome MCP）を使ってUIテストを行う。

### テスト手順
1. `npm run dev`で開発サーバーを起動
2. Chrome拡張でブラウザを開き、`http://localhost:3000`にアクセス
3. 以下の観点でUIを検証：
   - レイアウトが崩れていないか
   - アニメーションが正常に動作するか
   - レスポンシブ対応（モバイル・デスクトップ）
   - ナビゲーションのスムーススクロール
   - お問い合わせフォームの動作
4. 問題があればコードを修正し、再度検証
5. UXが「いい感じ」になるまで改善を繰り返す

### 検証ページ
- `/` - ホームページ（メインランディング）
- `/n8n` - n8nサービスページ
- `/contact` - お問い合わせページ
- `/privacy-policy` - プライバシーポリシー

## 長時間タスクの検証ルール

ビルド、大規模リファクタリング、複数ファイルの変更など長時間実行されるタスクの場合、**タスク完了後にバックグラウンドエージェントで結果を検証すること**。

例：
- コード変更後 → バックグラウンドエージェントで `npm run lint && npm run build` を実行して検証
- UI変更後 → バックグラウンドエージェントでChrome拡張を使ってUIテストを実行
