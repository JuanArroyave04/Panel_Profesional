import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const requiredPaths = [
  'index.html',
  'db.json',
  'src',
  'docs',
  'evidencias',
  'src/css/styles.css',
  'src/js/app.js',
  'src/js/api.js',
  'src/js/dashboard.js',
  'src/js/qa.js',
  'src/js/utils.js',
  'src/js/validaciones.js',
  'vendor/bootstrap/bootstrap.min.css',
  'vendor/bootstrap/bootstrap.bundle.min.js',
  'vendor/bootstrap-icons/bootstrap-icons.css',
  'vendor/sweetalert2/sweetalert2.all.min.js',
  'vendor/sweetalert2/sweetalert2.min.css',
  'vendor/chart.js/chart.umd.min.js',
];

const requiredCollections = ['bugs', 'coevaluaciones', 'mejoras', 'checklist'];

async function ensureExists(relativePath) {
  try {
    await stat(path.join(rootDir, relativePath));
  } catch {
    throw new Error(`Falta ${relativePath}`);
  }
}

for (const item of requiredPaths) {
  await ensureExists(item);
}

const dbRaw = await readFile(path.join(rootDir, 'db.json'), 'utf8');
const db = JSON.parse(dbRaw);

for (const collection of requiredCollections) {
  if (!(collection in db)) {
    throw new Error(`db.json no contiene la coleccion ${collection}`);
  }
}

console.log('Validacion completada correctamente.');
