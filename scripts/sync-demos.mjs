#!/usr/bin/env node
// Publish the demo videos on the site: copy a source folder of the demo tooling into site/public/demos/ and merge its
// entry into the single manifest site/public/demos/demos.json, which the pages read at build time.
//
//   node scripts/sync-demos.mjs <folder>...    add or replace the demos of these folders (one folder = one demo)
//   node scripts/sync-demos.mjs --check        check the manifest against the files (presence, sizes, SHA-256, captions)
//
// A source folder holds the files of one demo and its demos.json (one entry): <name>-<version>.mp4, .webm, .poster.webp,
// .fr.vtt, .en.vtt. Anything else in the folder (captures/) is ignored. Replacing a video is running this script again with
// the new folder: the entry of the same id is replaced, and the files of the old version are deleted.
// The page text of a demo (its description) is in site/content, by demo id; the figures of the caption (title, duration,
// model, plugin version, tokens) are read from the manifest, never typed.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dest = join(root, 'site', 'public', 'demos');
const manifestPath = join(dest, 'demos.json');
/** Order of the demos on the site; a demo that is not listed comes after them, by id. */
const order = ['cours-une-demande', 'qcm-une-demande', 'jeu-mobile', 'bilan-examen', 'croiser-relancer', 'badge-dessine', 'maquette-rentree', 'correction-brouillon'];

const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const filesOf = (entry) => [entry.files.mp4, entry.files.webm, entry.files.poster, entry.files.captions.fr, entry.files.captions.en];

function readManifest() {
  return existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')).demos : [];
}

function writeManifest(demos) {
  const rank = (id) => (order.includes(id) ? order.indexOf(id) : order.length);
  demos.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
  writeFileSync(manifestPath, `${JSON.stringify({ demos }, null, 1)}\n`);
}

/** The problems of an entry against the files of `dir`: missing file, size or SHA-256 that differs, no caption. */
function problems(entry, dir) {
  const errors = [];
  for (const key of ['id', 'title', 'plugin', 'model', 'duration_s', 'measures', 'files', 'bytes', 'sha256']) {
    if (entry[key] === undefined) errors.push(`${entry.id ?? '?'}: no "${key}" in the manifest entry`);
  }
  if (errors.length) return errors;
  for (const name of filesOf(entry)) {
    if (!existsSync(join(dir, name))) errors.push(`${entry.id}: ${name} is missing`);
  }
  for (const kind of ['mp4', 'webm', 'poster']) {
    const file = join(dir, entry.files[kind]);
    if (!existsSync(file)) continue;
    if (statSync(file).size !== entry.bytes[kind]) errors.push(`${entry.id}: ${entry.files[kind]} has not the size of the manifest`);
    if (sha256(file) !== entry.sha256[kind]) errors.push(`${entry.id}: ${entry.files[kind]} has not the SHA-256 of the manifest`);
  }
  return errors;
}

function check() {
  const demos = readManifest();
  const errors = demos.flatMap((e) => problems(e, dest));
  const listed = new Set(demos.flatMap(filesOf));
  for (const name of readdirSync(dest)) {
    if (name !== 'demos.json' && !listed.has(name)) errors.push(`${name} is in public/demos/ but not in the manifest`);
  }
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log(`demos: ${demos.length} entries, files, sizes and SHA-256 agree.`);
}

function add(folders) {
  mkdirSync(dest, { recursive: true });
  const demos = readManifest();
  for (const folder of folders) {
    const dir = resolve(folder);
    const source = join(dir, 'demos.json');
    if (!existsSync(source)) throw new Error(`${dir}: no demos.json`);
    for (const entry of JSON.parse(readFileSync(source, 'utf8')).demos) {
      const errors = problems(entry, dir);
      if (errors.length) throw new Error(errors.join('\n'));
      const old = demos.findIndex((e) => e.id === entry.id);
      if (old >= 0) {
        for (const name of filesOf(demos[old])) rmSync(join(dest, name), { force: true });
        demos.splice(old, 1);
      }
      for (const name of filesOf(entry)) copyFileSync(join(dir, name), join(dest, name));
      demos.push(entry);
      console.log(`${entry.id} ${entry.plugin}: ${old >= 0 ? 'replaced' : 'added'}`);
    }
  }
  writeManifest(demos);
  check();
}

const args = process.argv.slice(2);
if (args[0] === '--check') check();
else if (args.length === 0) {
  console.error('usage: node scripts/sync-demos.mjs <folder>...  |  --check');
  process.exit(2);
} else add(args);
