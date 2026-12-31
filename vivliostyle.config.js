import { defineConfig } from "@vivliostyle/cli";
import { VFM } from "@vivliostyle/vfm";
import rehypeMermaid from "rehype-mermaid";

// 本文は通常の Markdown のまま、組版時に番号だけを分離する。
function chapterHeading() {
  return (tree) => {
    const html = tree.children.find((node) => node.tagName === "html");
    const body = html?.children.find((node) => node.tagName === "body");
    const title = body?.children
      .find((node) => node.tagName === "section")
      ?.children.find((node) => node.tagName === "h2")?.children[0]?.value;
    const chapter = title?.match(/^第(\d+)章\s+/);
    if (!chapter) return;
    body.properties.className = ["chapter", "ch-" + chapter[1]];
    function decorate(node) {
      const first = node.children?.[0];
      const pattern = {
        h2: /^第(\d+)章\s+/,
        h3: /^(\d+\.\d+)\s+/,
        strong: /^(図\d+-\d+)\s+/,
      }[node.tagName];
      const match =
        pattern && first?.type === "text" && first.value.match(pattern);
      if (match) {
        if (node.tagName === "h2") node.properties.dataRunningTitle = title;
        node.children.unshift({
          type: "element",
          tagName: "span",
          properties: { className: ["number"] },
          children: [{ type: "text", value: match[1] }],
        });
        first.value = first.value.slice(match[0].length);
      }
      node.children?.forEach(decorate);
    }
    decorate(body);
  };
}

export default defineConfig({
  title: "Isaac Labではじめるロボット学習 基礎編",
  cover: "assets/covers/basic-front.png",
  language: "ja",
  size: "A5",
  theme: "./book.css",
  toc: { title: "目次" },
  documentProcessor: (options, metadata) =>
    VFM(options, metadata)
      .use(chapterHeading)
      .use(rehypeMermaid, {
        strategy: "img-svg",
        mermaidConfig: {
          fontFamily:
            "Hiragino Sans, Noto Sans CJK JP, Noto Sans JP, Yu Gothic, sans-serif",
          fontSize: 15,
          htmlLabels: false,
          flowchart: { padding: 9, nodeSpacing: 24, rankSpacing: 28 },
          theme: "base",
          themeVariables: {
            primaryColor: "#e4f5f0",
            primaryTextColor: "#171717",
            primaryBorderColor: "#187969",
            lineColor: "#192638",
            clusterBkg: "#ffffff",
            clusterBorder: "#73968f",
          },
        },
        errorFallback(_element, _diagram, error, file) {
          file.fail(`Mermaid: ${error.message}`);
        },
      }),
  entry: [
    { path: "editions/basic/title.md", title: "扉" },
    { rel: "contents", title: "目次" },
    { path: "editions/basic/preface.md", title: "はじめにと本書の読み方" },
    "chapters/chapter-01.md",
    "chapters/chapter-02.md",
    "chapters/chapter-03.md",
    "editions/basic/end.md",
    "chapters/appendix-01.md",
    "editions/basic/glossary.md",
    "editions/basic/index.md",
    "editions/basic/credits.md",
    { path: "chapters/authors.md", title: "著者紹介" },
    { path: "editions/basic/colophon.md", title: "奥付" },
  ],
  output: "dist/body.pdf",
});
