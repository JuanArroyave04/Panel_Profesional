import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

await rm(distDir, { recursive: true, force: true });
await mkdir(distDir, { recursive: true });

const copies = [
  ['index.html', 'index.html'],
  ['src', 'src'],
  ['docs', 'docs'],
  ['evidencias', 'evidencias'],
  ['vendor', 'vendor'],
];

for (const [source, destination] of copies) {
  await cp(path.join(rootDir, source), path.join(distDir, destination), { recursive: true });
}

console.log('Build estatico generado correctamente en dist/');
