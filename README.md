# NVIDIA Isaac Labではじめるロボット学習

[最新版のPDFをダウンロード（初稿）](https://github.com/jalex3421/IsaacLab-Book/releases/download/latest/isaaclab-book.pdf)

![NVIDIA Isaac Lab ガイド 基礎と実践](assets/cover.jpg)

Pythonを少し触った人のためのシミュレーション入門の初稿です。原稿は章ごとのMarkdownファイルで管理しています。

## 共同執筆する方へ

[執筆・図版ガイド](docs/writing-guide.md) に、第1章・第2章の作例、原稿とCSSのひな形、PDFの確認手順をまとめています。[３コマのSVGひな形](docs/templates/three-panel.svg) は複製して使えます。Codexと作業するときの共通方針は [AGENTS.md](AGENTS.md) にあります。

## 目次

- [はじめにと本書の読み方](chapters/00-preface.md)
- [第1章 本書の目的](chapters/chapter-01.md): naka
- [第2章 知っておくべき基礎知識](chapters/chapter-02.md): naka
- [第3章 NVIDIA Isaac Labとは](chapters/chapter-03.md): ale
- [第4章 環境構築](chapters/chapter-04.md): naka
- [第5章 ロボットと環境の設定方法](chapters/chapter-05.md)
- [第6章 ハンズオン実践1 Bittle](chapters/chapter-06.md): naka
- [第7章 ハンズオン実践2 TurtleBot3](chapters/chapter-07.md): ale
- [第8章 まとめと今後の展望](chapters/chapter-08.md): ale&naka
- [付録 次に読む公式リソース](chapters/appendix-01.md)
- [付録 図版制作と実行確認の記録](chapters/appendix-02.md)


原稿内に対象バージョン、参考資料、図版の出典と実行確認の状況を記載しています。

## 執筆とPDF出力

### 初回（セットアップとPDF出力）

Node.js 22.12.0 以上を用意し、リポジトリのルートで実行します。

```sh
npm ci
npx playwright install --only-shell chromium
npm run build
```

### 2回目以降（PDF出力）

```sh
npm run build
```

PDFは `dist/isaaclab-book.pdf` に出力されます。執筆中は `npm run preview` でブラウザーに表示できます。

<details>
<summary>原稿・図版・組版の設定</summary>

- 原稿は `chapters/` のMarkdownを編集します。新しい章は `vivliostyle.config.js` の `entry` に掲載順で追加します。
- 図版は `assets/` に置き、原稿から `../assets/` で参照します。Mermaidのコードブロックは自動でSVGに変換されます。
- 文字サイズや余白は `book.css` で調整します。
- Linuxで日本語フォントがない場合は、Noto Sans CJK JPとNoto Serif CJK JPをインストールしてください。

[Vivliostyle CLI公式ドキュメント](https://docs.vivliostyle.org/ja/cli/)

</details>
