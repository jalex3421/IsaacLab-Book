# NVIDIA Isaac Labではじめるロボット学習

Pythonの基礎を知っている人向けに、シミュレーションでロボットに歩き方を学ばせ、実機で試すまでを紹介する入門書です。

![『NVIDIA Isaac Labではじめるロボット学習』の表紙](assets/cover.jpg)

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

```mermaid
flowchart LR
    feature["feature/*｜執筆・編集"] -->|PRでレビュー| main["main｜原稿を統合・組版確認"]
    main -->|Zenn公開時に反映| release["release｜Zennの公開元"]
```

GitHub ReleasesでPDFのみを配布するときは、配布する版の `main` にタグを付け、PDFを添付します。

## PDFのビルド

### ローカル

Node.js 24、Python 3.12、日本語フォント（Noto CJK）を用意し、リポジトリのルートで実行します。

```sh
npm ci
npx playwright install chromium
python3 -m pip install pymupdf==1.26.6
npm run build -- --executable-browser "$(node -e 'console.log(require("playwright").chromium.executablePath())')"
node scripts/build-basic.mjs
```

全章版は `dist/isaaclab-book.pdf`、基礎編は `dist/isaaclab-book-basic.pdf` に出力されます。

### GitHub Actions

**Build book PDFs** は、原稿などの変更が `main` に入ったときや `main` 宛てのPRで実行されます。両方のPDFは実行結果の `book-pdfs` アーティファクトに14日間保存されます。`main` でのビルドが成功すると、`docs/isaaclab-book.pdf` と `docs/isaaclab-book-basic.pdf` も更新されます。
