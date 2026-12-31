import { cpSync, copyFileSync, mkdirSync, mkdtempSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import config from '../vivliostyle.config.js';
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
  // Keep the same manuscript list and relative image paths as the live preview.
  for (const entry of config.entry) {
    if (entry.rel === "contents") continue;
    const path = typeof entry === 'string' ? entry : entry.path;
    mkdirSync(dirname(join(work, path)), { recursive: true });
    copyFileSync(join(root, path), join(work, path));
  }
  writeFileSync(join(work, 'vivliostyle.config.js'), `import base from '../../vivliostyle.config.js';
export default { ...base, output: 'body.pdf' };`);
  if (prepareOnly) {
    console.log(`Prepared basic edition: ${work}`);
  } else {
    run(join(root,'node_modules','.bin','vivliostyle'), ['build', '--executable-browser', chromium.executablePath()], work);
    const localPython = join(root, '.venv', 'bin', 'python3');
    run(existsSync(localPython) ? localPython : 'python3', [join(root,'scripts','append-basic-back.py'),join(work,'body.pdf'),join(root,'assets','covers','basic-back.png'),join(dist,'isaaclab-book-basic.pdf')]);
  }
} finally {
  if (!prepareOnly) rmSync(work, {recursive:true, force:true});
}
