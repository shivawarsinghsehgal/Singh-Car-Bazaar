import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const ENTRIES_TO_COPY = ['index.html', 'css', 'js', 'assets'];

function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const rel of ENTRIES_TO_COPY) {
  const srcPath = path.join(ROOT, rel);
  if (!fs.existsSync(srcPath)) {
    console.error(`Build failed: missing required static entry "${rel}"`);
    process.exit(1);
  }
  copyRecursive(srcPath, path.join(DIST, rel));
}

console.log('Static site build complete -> dist/ (pure HTML, CSS, vanilla JS, assets)');
