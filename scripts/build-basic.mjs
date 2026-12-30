import { cpSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });
const work = mkdtempSync(join(dist, 'basic-'));
const prepareOnly = process.argv.includes('--prepare-only');
function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed: ${result.status}`);
}
try {
  cpSync(join(root, 'assets'), join(work, 'assets'), { recursive: true });
  cpSync(join(root, 'book.css'), join(work, 'book.css'));
  mkdirSync(join(work, 'chapters'));
  const edition = join(root, 'editions', 'basic');
  for (const [from, to] of [['preface.md', '00-preface.md'], ['end.md', 'end.md'], ['credits.md', 'credits.md']]) {
    copyFileSync(join(edition, from), join(work, 'chapters', to));
  }
  for (const name of ['chapter-01.md','chapter-02.md','chapter-03.md','appendix-01.md','authors.md']) {
    let source = readFileSync(join(root, 'chapters', name), 'utf8');
    // Edition-specific references: never alter the shared manuscript.
    if (name === 'chapter-01.md') source = source
      .replace('第5章でロボットのモデルを読み解くときには', '今後ロボットのモデルを読み解くときには')
      .replace('対応するバージョンを選び、公式サンプルを起動する方法。', '物理計算、カメラの画像生成、画面表示の違い。');
    if (name === 'chapter-02.md') source = source.replaceAll('（第５章から再掲）', '');
    writeFileSync(join(work, 'chapters', name), source);
  }
  // Use the project's original processor and style, but only include the basic edition.
  writeFileSync(join(work, 'vivliostyle.config.js'), `import base from '../../vivliostyle.config.js';
export default {
  ...base,
  title: 'NVIDIA Isaac Labではじめるロボット学習 基礎編',
  cover: 'assets/covers/basic-front.jpg',
  entry: [
    {path:'chapters/00-preface.md', title:'はじめにと本書の読み方'},
    'chapters/chapter-01.md',
    'chapters/chapter-02.md',
    'chapters/chapter-03.md',
    'chapters/end.md',
    'chapters/appendix-01.md',
    'chapters/credits.md',
    {path:'chapters/authors.md', title:'著者紹介'},
  ],
  output: 'body.pdf',
};`);
  if (prepareOnly) {
    console.log(`Prepared basic edition: ${work}`);
  } else {
    run(join(root,'node_modules','.bin','vivliostyle'), ['build', '--executable-browser', chromium.executablePath()], work);
    run('python3', [join(root,'scripts','append-basic-back.py'),join(work,'body.pdf'),join(root,'assets','covers','basic-back.jpg'),join(dist,'isaaclab-book-basic.pdf')]);
  }
} finally {
  if (!prepareOnly) rmSync(work, {recursive:true, force:true});
}
