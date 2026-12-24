import { mkdir, cp, rm, readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = resolve(root, 'dist');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const item of ['index.html', 'assets', '.nojekyll']) {
  await cp(resolve(root, item), resolve(out, item), { recursive: true });
}
const files = [];
async function walk(dir, prefix='') {
  for (const entry of (await readdir(dir, { withFileTypes: true })).sort((a,b) => a.name.localeCompare(b.name))) {
    const relative = prefix + entry.name;
    if (entry.isDirectory()) await walk(resolve(dir, entry.name), relative + '/');
    else {
      const data = await readFile(resolve(dir, entry.name));
      files.push({ path: relative, size: data.length, sha256: createHash('sha256').update(data).digest('hex') });
    }
  }
}
await walk(out);
await writeFile(resolve(out, 'manifest.json'), JSON.stringify({ revision: 'R0002-D2', files }, null, 2) + '\n', 'utf8');
console.log(`Build complete: dist/ (${files.length} static files; SHA-256 manifest generated)`);
