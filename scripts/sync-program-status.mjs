// Compares each program's status (src/content/docs/ysws/*.mdx, the `status:` under `program:`) with the
// Hack Club events API (https://hackclub.com/api/v1/events), and reports the ones that differ.
//
//   node scripts/sync-program-status.mjs           print the report, change nothing
//   node scripts/sync-program-status.mjs --write   also change the status lines that differ
//
// The API is useful but not always right, so:
//   - a program the API doesn't list is never changed ("not in the API"),
//   - a program whose end date has passed but isn't marked ended is listed as "check", not changed,
//   - --write only changes a status to one the API states outright (ongoing, upcoming or ended).
// The weekly workflow (.github/workflows/sync-program-status.yml) runs this and opens a pull request,
// so a person reviews every change before it goes live.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'src/content/docs/ysws');
const API = 'https://hackclub.com/api/v1/events';
const write = process.argv.includes('--write');

// The API says "ongoing"; our pages say "running".
const SITE_STATUS = { ongoing: 'running', upcoming: 'upcoming', ended: 'ended' };

async function fetchEvents() {
  const res = await fetch(API, { headers: { accept: 'application/json' } });
  if (!res.ok) throw new Error(`${API} answered ${res.status}`);
  const body = await res.json();
  const events = Array.isArray(body) ? body : body.events ?? body.data ?? [];
  if (!events.length) throw new Error(`${API} returned no events, so nothing was checked`);
  return new Map(events.map((e) => [e.slug, e]));
}

const today = new Date().toISOString().slice(0, 10);
const byApi = await fetchEvents();
const changes = [];
const checks = [];
const missing = [];
const same = [];

for (const file of readdirSync(dir).filter((f) => f.endsWith('.mdx')).sort()) {
  const slug = file.replace(/\.mdx$/, '');
  const path = join(dir, file);
  const text = readFileSync(path, 'utf8');
  const crlf = text.includes('\r\n');
  const lines = text.replace(/\r\n/g, '\n');
  const m = lines.match(/^  status: (\w+)$/m);
  if (!m) {
    checks.push(`${slug}: no program status found, skipped`);
    continue;
  }
  const ours = m[1];
  const ev = byApi.get(slug);
  if (!ev) {
    missing.push(slug);
    continue;
  }
  const theirs = SITE_STATUS[ev.status];
  if (!theirs) {
    checks.push(`${slug}: the API says "${ev.status}", which this script doesn't know`);
    continue;
  }
  const endPassed = ev.endDate && ev.endDate < today;
  if (theirs === ours) {
    same.push(slug);
  } else {
    changes.push({ slug, from: ours, to: theirs, path, text: lines, crlf });
  }
  if (endPassed && theirs !== 'ended' && theirs === ours) {
    checks.push(`${slug}: marked ${ours}, but its end date ${ev.endDate} has passed. Check it.`);
  }
}

console.log(`Checked ${same.length + changes.length} programs against ${API}`);
console.log(`  same as the API: ${same.length}`);
console.log(`  different: ${changes.length}`);
for (const c of changes) console.log(`    ${c.slug}: ${c.from} -> ${c.to}`);
console.log(`  not in the API (left alone): ${missing.length}`);
if (missing.length) console.log(`    ${missing.join(', ')}`);
if (checks.length) {
  console.log('  to check by hand:');
  for (const c of checks) console.log(`    ${c}`);
}

if (write) {
  for (const c of changes) {
    const next = c.text.replace(/^  status: \w+$/m, `  status: ${c.to}`);
    writeFileSync(c.path, c.crlf ? next.replace(/\n/g, '\r\n') : next);
  }
  console.log(changes.length ? `Wrote ${changes.length} change(s).` : 'Nothing to write.');
} else if (changes.length) {
  console.log('Run with --write to change them.');
}
