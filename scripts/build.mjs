#!/usr/bin/env node
/*
 * Builds the folder Vercel publishes (dist/). Only the website goes in: the checks, tests,
 * GitHub settings and notes stay out, so they can never be opened on the live site.
 * Runs after scripts/check.mjs (see vercel.json); plain Node 18+, no dependencies.
 */
import { cpSync, rmSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'dist');
const KEEP_OUT = new Set(['dist', 'scripts', 'tests', 'node_modules', 'README.md', 'vercel.json', 'netlify.toml', 'package.json', 'package-lock.json']);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
let n = 0;
for (const name of readdirSync(ROOT)) {
  if (name.startsWith('.') || KEEP_OUT.has(name)) continue;
  cpSync(join(ROOT, name), join(OUT, name), { recursive: true });
  n++;
}
console.log(`✔ Built dist/ with ${n} top-level items (website files only).`);
