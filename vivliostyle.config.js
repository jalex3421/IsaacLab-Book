import { defineConfig } from '@vivliostyle/cli';
import { VFM } from '@vivliostyle/vfm';
import rehypeMermaid from 'rehype-mermaid';

// 章番号を独立して組み、柱には原稿の見出し全文を使う。
function chapterHeading() {
  return (tree) => {
    const html = tree.children.find(node => node.tagName === 'html');
    const body = html?.children.find(node => node.tagName === 'body');
    const section = body?.children.find(node => node.tagName === 'section');
    const heading = section?.children.find(node => node.tagName === 'h2');
    const first = heading?.children[0];
    if (first?.type !== 'text') return;

    const match = first.value.match(/^(第\d+章|付録)\s+/);
    if (!match) return;
    heading.children.unshift({
      type: 'element',
      tagName: 'span',
      properties: { className: ['chapter-number'] },
      children: [{ type: 'text', value: match[0] }],
    });
    first.value = first.value.slice(match[0].length);
  };
}

export default defineConfig({
  title: 'NVIDIA Isaac Labではじめるロボット学習',
  language: 'ja',
  size: 'A5',
  theme: './book.css',
  cover: 'assets/cover.jpg',
  toc: { title: '目次' },
  documentProcessor: (options, metadata) =>
    VFM(options, metadata).use(chapterHeading).use(rehypeMermaid, {
      strategy: 'img-svg',
      mermaidConfig: {
        fontFamily: 'Hiragino Sans, Noto Sans CJK JP, Noto Sans JP, Yu Gothic, sans-serif',
        fontSize: 15,
        htmlLabels: false,
        flowchart: { padding: 9, nodeSpacing: 24, rankSpacing: 28 },
        theme: 'base',
        themeVariables: {
          primaryColor: '#f2f2f2',
          primaryTextColor: '#171717',
          primaryBorderColor: '#545454',
          lineColor: '#353535',
          clusterBkg: '#ffffff',
          clusterBorder: '#999999',
        },
      },
      errorFallback(_element, _diagram, error, file) {
        file.fail(`Mermaid: ${error.message}`);
      },
    }),
  entry: [
    { path: 'chapters/00-preface.md', title: 'はじめにと本書の読み方' },
    'chapters/chapter-01.md',
    'chapters/chapter-02.md',
    'chapters/chapter-03.md',
    'chapters/chapter-04.md',
    'chapters/chapter-05.md',
    'chapters/chapter-06.md',
    'chapters/chapter-07.md',
    'chapters/chapter-08.md',
    'chapters/appendix-01.md',
    'chapters/appendix-02.md',
  ],
  output: 'dist/isaaclab-book.pdf',
});
