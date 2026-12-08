import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

let hasErrors = false;

function fail(msg) {
  console.error(`LINT ERROR: ${msg}`);
  hasErrors = true;
}

// 1. Verify syntax of all vanilla JS and build scripts using `node --check`
for (const dir of ['js', 'scripts']) {
  const fullDir = path.join(ROOT, dir);
  if (!fs.existsSync(fullDir)) {
    fail(`Missing directory: ${dir}`);
    continue;
  }
  for (const file of fs.readdirSync(fullDir)) {
    if (!file.endsWith('.js') && !file.endsWith('.mjs')) continue;
    const filePath = path.join(fullDir, file);
    try {
      execFileSync(process.execPath, ['--check', filePath], { stdio: 'pipe' });
    } catch (err) {
      fail(`Syntax error in ${dir}/${file}: ${err.stderr?.toString() || err.message}`);
    }
  }
}

// 2. Verify index.html exists and all local asset/CSS/JS references exist on disk
const indexPath = path.join(ROOT, 'index.html');
if (!fs.existsSync(indexPath)) {
  fail('Missing index.html');
} else {
  const html = fs.readFileSync(indexPath, 'utf8');

  // Verify no forbidden wording or framework references remain
  if (/\billustrative\b/i.test(html)) {
    fail('index.html contains forbidden word "illustrative"');
  }
  if (/src\/main\.tsx|react-dom|__NEXT_DATA__/i.test(html)) {
    fail('index.html still references a React/Next.js entrypoint');
  }

  const refRegex = /(?:src|href)=["'](\.\/(?:css|js|assets)\/[^"']+)["']/g;
  let match;
  while ((match = refRegex.exec(html)) !== null) {
    const relPath = match[1].replace(/^\.\//, '');
    const resolved = path.join(ROOT, relPath);
    if (!fs.existsSync(resolved)) {
      fail(`Broken local reference in index.html: ${match[1]}`);
    }
  }
}

// 3. Verify all image paths in js/data.js exist on disk and contain no forbidden wording
const dataPath = path.join(ROOT, 'js', 'data.js');
if (fs.existsSync(dataPath)) {
  const dataJs = fs.readFileSync(dataPath, 'utf8');
  if (/\billustrative\b/i.test(dataJs)) {
    fail('js/data.js contains forbidden word "illustrative"');
  }
  const assetRegex = /['"](\.\/assets\/[^'"]+)['"]/g;
  let match;
  while ((match = assetRegex.exec(dataJs)) !== null) {
    const relPath = match[1].replace(/^\.\//, '');
    if (!fs.existsSync(path.join(ROOT, relPath))) {
      fail(`Broken asset reference in js/data.js: ${match[1]}`);
    }
  }
}

// 4. Confirm no legacy React/TS source folders or config files remain
for (const legacy of ['src', 'tsconfig.json', 'vite.config.ts']) {
  if (fs.existsSync(path.join(ROOT, legacy))) {
    fail(`Legacy framework artifact still exists: ${legacy}`);
  }
}

if (hasErrors) {
  process.exit(1);
}

console.log('Lint passed: pure HTML, CSS, vanilla JS syntax & asset integrity verified.');
