// Fügt src/*.js zu einer Datei zusammen und erzeugt die YAML-Fassung der Konfiguration.
//   node tools/build.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const files = readdirSync(src).filter((f) => f.endsWith('.js')).sort();
const body = files.map((f) => readFileSync(join(src, f), 'utf8')).join('\n');
// Kennung des Stands: daran erkennt eine laufende Karte, dass in Home Assistant eine neuere Version liegt
const build = createHash('sha1').update(body).digest('hex').slice(0, 10);
const out = `/* Glass Home build:${build} – Wandtablet-Dashboard für Home Assistant. Erzeugt aus src/, nicht direkt bearbeiten. */\n(() => {\n'use strict';\nconst BUILD = '${build}';\n${body}\n})();\n`;
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist', 'glass-home-card.js'), out);
console.log(`dist/glass-home-card.js  ${(out.length / 1024).toFixed(1)} kB  (${files.length} Dateien, Stand ${build})`);

// ---- JSON → YAML (zum Einfügen in den Raw-Editor von Home Assistant)
const plain = /^[A-Za-zÄÖÜäöüß0-9_][A-Za-zÄÖÜäöüß0-9_ .\-/()°%+]*$/;
const reserved = /^(true|false|null|yes|no|on|off|~|[-+]?[0-9.]+([eE][-+]?[0-9]+)?|[0-9]{1,2}:[0-9]{2}(:[0-9]{2})?)$/i;
const str = (s) => (s !== '' && plain.test(s) && !reserved.test(s) && !/\s$/.test(s) ? s : JSON.stringify(s));
const scalar = (v) => (typeof v === 'string' ? str(v) : String(v));
const isObj = (v) => v && typeof v === 'object';
function yaml(v, ind = '') {
  if (Array.isArray(v)) {
    if (!v.length) return ind + '[]\n';
    return v.map((x) => {
      if (!isObj(x)) return `${ind}- ${scalar(x)}\n`;
      if (Array.isArray(x)) return `${ind}- ${JSON.stringify(x)}\n`;
      const inner = yaml(x, ind + '  ');
      return `${ind}- ${inner.slice(ind.length + 2)}`;
    }).join('');
  }
  return Object.entries(v).map(([k, x]) => {
    if (!isObj(x)) return `${ind}${k}: ${scalar(x)}\n`;
    if (Array.isArray(x) && x.every((y) => !isObj(y)) && JSON.stringify(x).length < 70) return `${ind}${k}: [${x.map(scalar).join(', ')}]\n`;
    if ((Array.isArray(x) && !x.length) || (!Array.isArray(x) && !Object.keys(x).length)) return `${ind}${k}: ${Array.isArray(x) ? '[]' : '{}'}\n`;
    return `${ind}${k}:\n${yaml(x, ind + '  ')}`;
  }).join('');
}
const cfgDir = join(root, 'config');
if (existsSync(cfgDir)) for (const f of readdirSync(cfgDir).filter((x) => x.endsWith('.json') && !x.startsWith('.'))) {
  const json = JSON.parse(readFileSync(join(cfgDir, f), 'utf8'));
  writeFileSync(join(cfgDir, f.replace(/\.json$/, '.yaml')), `# Erzeugt aus ${f} – zum Einfügen in Home Assistant (Dashboard → Raw-Konfigurationseditor).\n${yaml(json)}`);
  console.log(`config/${f.replace(/\.json$/, '.yaml')}`);
}
