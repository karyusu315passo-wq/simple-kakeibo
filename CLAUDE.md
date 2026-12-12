# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## プロジェクト概要
シンプル家計簿 Web アプリ（課題）。要件は `@docs/requirements.md` に従う。要件定義書にない機能は勝手に追加せず、必要なら提案して確認を取る。

## 進め方（課題の必須ルール）
- いきなり実装しない。必ず Plan Mode で設計 → ユーザーの確認 → 実装 の順で進める
- 1回の実装は1機能ずつ。終わったらブラウザでの確認方法を伝える
- つまずいた点や解決方法があれば `/dev-log` で `docs/dev-log.md` に記録する（記事の材料になる）

## 技術スタック
- Next.js（App Router）+ Supabase（Auth・データベース）+ Vercel
- 要件定義書の MVP の範囲を最優先にする。期間は1週間なので、ライブラリは必要最小限にする

## コードのルール
- Supabase のテーブルには必ず Row Level Security を設定し、自分のデータだけを読み書きできるようにする
- Supabase のキーなどの秘密情報はコードに直接書かず、環境変数（`.env.local`）に入れる。`.env.local` はコミットしない
- `dangerouslySetInnerHTML` は使わない
- コードのコメントは日本語で書く

## Git / GitHub
- コミットメッセージは日本語で、1機能ごとに小さくコミットする
- GitHub リポジトリは公開する。README にはスクリーンショットと技術スタックを必ず載せる

## コミュニケーション
- ユーザーはプログラミング初心者。説明は日本語で、専門用語はかみ砕いて説明する
