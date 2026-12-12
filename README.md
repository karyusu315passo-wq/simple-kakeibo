# シンプル家計簿

**家計簿が続かない人のための、少ない入力で「何に使いすぎているか」が一目で分かる家計簿アプリ**

🔗 公開 URL：https://simple-kakeibo-bice.vercel.app

| ぽけっと（かわいい系・子どもでも使いやすい） | モノトーン（シンプルで大人っぽい） |
|---|---|
| ![テーマ「ぽけっと」のホーム画面](docs/screenshot-pocket.png) | ![テーマ「モノトーン」のホーム画面](docs/screenshot-mono.png) |

## 誰の・何を・どう解決するか
- **誰の**：家計簿をつけ始めても続かない人
- **困りごと**：入力が面倒で記録が続かず、何にお金を使いすぎているのか分からないまま
- **解決方法**：入力は4項目（日付・金額・カテゴリ・メモ）だけ。今月の合計・予算の残り金額・カテゴリ別の横棒グラフで、使いすぎがすぐ分かる

詳しくは [要件定義書](docs/requirements.md) を見てください。

## 主な機能
- メールアドレスとパスワードでログイン・新規登録
- 支出の追加・一覧・削除
- 今月の支出合計
- 月の予算と残り金額（予算を超えると赤字で「予算オーバー」と表示）
- カテゴリ別の横棒グラフ（金額の多い順）
- 2つのテーマから選べる（アカウントに保存され、どの端末でも同じテーマになる）
  - **ぽけっと**：丸い書体・大きめのボタン・絵文字・ひらがな多めのやさしい言葉
  - **モノトーン**：白とグレーに紺1色の、落ち着いたデザイン
- 続けたくなる工夫：記録の連続日数と、予算の使い方に合わせた「ひとこと」

## 技術スタック
| 役割 | 使ったもの |
|---|---|
| フレームワーク | Next.js 16（App Router・Server Actions・Cache Components） |
| 言語 | TypeScript |
| 見た目 | Tailwind CSS 4 |
| ログイン・データベース | Supabase（Auth・Postgres・Row Level Security） |
| 公開 | Vercel（Vercel Marketplace で Supabase と連携） |
| 開発 | Claude Code |

自分のデータだけを読み書きできるように、Supabase の Row Level Security を設定しています（[supabase/schema.sql](supabase/schema.sql)）。

## 手元で動かす方法
1. このリポジトリをダウンロードして、パッケージを入れる
   ```bash
   npm install
   ```
2. Supabase の接続情報を `.env.local` に入れる（Vercel とつないでいる場合は `vercel env pull` で作れる）
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
   ```
3. Supabase の SQL Editor で [supabase/schema.sql](supabase/schema.sql) を実行する
4. 開発用サーバーを起動して http://localhost:3000 を開く
   ```bash
   npm run dev
   ```

## 開発の記録
- [要件定義書](docs/requirements.md)
- [開発記録（つまずいたところと解決方法）](docs/dev-log.md)
