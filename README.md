# Isaac Labではじめるロボット学習

Pythonの基礎を知っている人向けに、シミュレーションでロボットに歩き方を学ばせ、実機で試すまでを紹介する入門書です。

![『Isaac Labではじめるロボット学習』基礎編の表紙](assets/covers/basic-front.png)

## 目次

- [扉](editions/basic/title.md)
- [はじめにと本書の読み方](editions/basic/preface.md)
- [第1章 本書の目的](chapters/chapter-01.md)（naka）
- [第2章 知っておくべき基礎知識](chapters/chapter-02.md)（naka）
- [第3章 NVIDIA Isaac Labとは](chapters/chapter-03.md)（ale）
- [おわりに](editions/basic/end.md)
- [付録　参考資料・関連リンク](chapters/appendix-01.md)
- [用語集](editions/basic/glossary.md)
- [索引](editions/basic/index.md)
- [図版の出典と利用条件](editions/basic/credits.md)
- [著者紹介](chapters/authors.md)
- [奥付](editions/basic/colophon.md)

## 下書き（ビルド対象外）

- [第4章 環境構築](Draft/chapter-04.md)（naka）
- [第5章 ロボットと環境の設定方法](Draft/chapter-05.md)
- [第6章 ハンズオン実践1 Bittle](Draft/chapter-06.md)（naka）
- [第7章 ハンズオン実践2 TurtleBot3](Draft/chapter-07.md)（ale）
- [第8章 まとめと今後の展望](Draft/chapter-08.md)（ale&naka）

## ブランチ運用

```
feature/*  執筆・編集
    │ PRでレビュー
    ▼
main       原稿を統合・組版確認
    │ Zenn公開時に反映
    ▼
release    Zennの公開元
```

GitHub ReleasesでPDFのみを配布するときは、配布する版の `main` にタグを付け、PDFを添付します。

## PDFのビルド

### ローカル

Node.js 24、Python 3.12、日本語フォント（Noto CJK）を用意し、リポジトリのルートで実行します。

```sh
npm ci
npx playwright install chromium
python3 -m venv .venv
.venv/bin/python3 -m pip install pymupdf==1.26.6
npm run build
```

以降は `npm run build` で基礎編（第1〜3章、前書き・付録・著者紹介・表紙を含む）を `dist/isaaclab-book-basic.pdf` に出力します。`npm run preview` でも同じ原稿を使います。裏表紙はPDF出力時に追加します。

### GitHub Actions

基礎編だけをビルドし、`book-pdfs` アーティファクトに14日間保存します。`main` でのビルド成功時は [基礎編PDF](docs/isaaclab-book-basic.pdf) を更新します。`Draft/` だけの変更では実行しません。
