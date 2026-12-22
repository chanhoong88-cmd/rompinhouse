import { readFileSync, readdirSync, statSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

const html = walk('dist')
  .filter((file) => file.endsWith('.html'))
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n');

let removed = 0;
for (const file of walk('dist/_astro')) {
  if (!/\.(avif|webp|jpe?g|png)$/i.test(file)) continue;
  const name = file.split('/').pop();
  if (!html.includes(name)) {
    unlinkSync(file);
    removed += 1;
  }
}

console.log(`Removed ${removed} unreferenced images.`);
