---
name: article
description: 課題提出用の「システム・ツール記事」の下書きを docs/article.md に作る。ユーザーが記事を書きたいときに使う。
disable-model-invocation: true
---

次の資料を読んで、記事の下書きを `docs/article.md` に書く。

- `docs/requirements.md`（誰の・何を・どう解決するか）
- `docs/dev-log.md`（つまずいたところ・解決方法・使った機能・時間）
- `README.md`（技術スタック・スクリーンショット）
- `CLAUDE.md`、`git log --oneline`（開発の流れ）

記事の構成（課題の指定項目。すべて入れる）：

1. 作ったもの
2. 誰のため（どんな課題をどう解決するか）
3. 技術スタック
4. 使った Claude Code の機能（Plan Mode / @参照 / CLAUDE.md / スキル / Git ワークフロー など。実際に使ったものだけ）
5. 所要時間
6. つまずいたところと解決方法
7. リンク（公開 URL / GitHub URL）

- 資料にない事実は作らない。分からない項目（URL や所要時間など）は `【要記入：〜】` と書いて残す
- 初心者の体験記として、自分の言葉で読みやすい日本語にする
- 書き終えたら、要記入の箇所を一覧でユーザーに伝える
