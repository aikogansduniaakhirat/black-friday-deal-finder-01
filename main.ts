// SPDX-License-Identifier: MIT
// Receipt's deterministic hand-in. No network, dependency install or build step.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const outputContainsProject = output === root || root.startsWith(output.endsWith(sep) ? output : `${output}${sep}`);
if (outputContainsProject) {
  throw new Error(`Refusing to clear output directory that contains the project: ${output}`);
}
// Start clean so reruns cannot inherit artifacts from a previous entry build.
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const folder of ['app', 'screenshots']) {
  cpSync(join(root, folder), join(output, folder), { recursive: true });
}
const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
if (!(dossier instanceof Uint8Array) || dossier.byteLength === 0) {
  throw new TypeError('Dossier builder returned no canonical dossier bytes.');
}
writeFileSync(join(output, 'dossier.json'), dossier);
console.log(`Receipt: offline app, browser captures and deterministic dossier written (${dossier.byteLength} bytes).`);
