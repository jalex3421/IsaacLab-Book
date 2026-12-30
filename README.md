# NVIDIA Isaac Labではじめるロボット学習

Pythonの基礎を知っている人向けに、シミュレーションでロボットに歩き方を学ばせ、実機で試すまでを紹介する入門書です。

[基礎編PDFを読む（第1〜3章）](docs/isaaclab-book-basic.pdf) ｜ [全章PDFを読む](docs/isaaclab-book.pdf) ｜ [執筆・図版ガイド](docs/writing-guide.md) ｜ [AGENTS.md](AGENTS.md)

## 目次

- [はじめにと本書の読み方](chapters/00-preface.md)
- [第1章 本書の目的](chapters/chapter-01.md)（naka）
- [第2章 知っておくべき基礎知識](chapters/chapter-02.md)（naka）
- [第3章 NVIDIA Isaac Labとは](chapters/chapter-03.md)（ale）
- [第4章 環境構築](chapters/chapter-04.md)（naka）
- [第5章 ロボットと環境の設定方法](chapters/chapter-05.md)
- [第6章 ハンズオン実践1 Bittle](chapters/chapter-06.md)（naka）
- [第7章 ハンズオン実践2 TurtleBot3](chapters/chapter-07.md)（ale）
- [第8章 まとめと今後の展望](chapters/chapter-08.md)（ale&naka）
- [付録 次に読む公式リソース](chapters/appendix-01.md)
- [付録 図版制作と実行確認の記録](chapters/appendix-02.md)
- [著者紹介](chapters/authors.md)

## ブランチ運用

- `feature/*` で節や図版を編集し、`main` 宛てのPRで共著者とレビューします。
- `main` にレビュー済みの原稿を集め、章をまたぐ修正やPDFの組版を確認します。
- Zennで初めて公開するタイミングで、公開する版の `main` から `release` を作り、Zennの公開元に指定します。以降は公開の準備ができた時点で `main` の変更を `release` に反映します。
- PDFのみをGitHub Releasesで配布する場合は、配布する版の `main` のコミットにタグを付け、対応するPDFを添付します。

## PDFの自動ビルド

GitHub Actions の **Build book PDFs** が、main の原稿・図版の更新と PR で全章版・基礎編をビルドします。最新のビルド済み PDF は Actions の `book-pdfs` アーティファクトで確認できます（14日間保持）。Actions 画面から手動実行も可能です。main のビルド成功時は `docs/` の全章版・基礎編PDFだけを自動コミット・Pushします。PR では読み取り権限のみでビルドし、成果物を保存します。

ローカルでは Node.js 24、Python 3.12、日本語フォント（Noto CJK）を用意し、次を実行します。

```sh
npm ci
npx playwright install chromium
python3 -m pip install pymupdf==1.26.6
npm run build -- --executable-browser "$(node -e 'console.log(require("playwright").chromium.executablePath())')"
node scripts/build-basic.mjs
```

基礎編の前付け・結び・図版出典は `editions/basic/`、第1〜3章の本文は共通原稿 `chapters/` から組版します。表紙・裏表紙は `assets/covers/` の基礎編用画像を使用します。
