// Refuse tout tiret cadratin (et demi-cadratin utilisé comme tiret) dans les sources du site.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['src', 'public'];
const bad = /[—–]/;
let errors = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(astro|ts|js|mjs|css|md|svg|html|json)$/.test(name)) continue;
    readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
      if (bad.test(line)) { errors++; console.error(`${p}:${i + 1}: tiret cadratin ou demi-cadratin`); }
    });
  }
};
roots.forEach(walk);
if (errors) { console.error(`\n${errors} occurrence(s) à corriger.`); process.exit(1); }
console.log('Texte OK : aucun tiret cadratin.');
