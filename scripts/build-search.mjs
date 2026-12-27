// Makes the full-text search index (public/pagefind/) from the pages `next build` just made. Runs right after it.
// Only pages whose <main> has data-pagefind-body are in it: the guides and the docs, not the home page or the programs.
import { existsSync } from 'node:fs';
import { readdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { close, createIndex } from 'pagefind';

const pages = '.next/server/app';
const out = 'public/pagefind';
if (!existsSync(pages)) {
  console.error(`No built pages in ${pages}. Run \`bun run build\`.`);
  process.exit(1);
}

const { index, errors } = await createIndex({});
if (!index) throw new Error(errors.join('\n'));

let count = 0;
for (const file of (await readdir(pages, { recursive: true })).filter((f) => f.endsWith('.html')).sort()) {
  const content = await readFile(path.join(pages, file), 'utf8');
  if (!content.includes('data-pagefind-body')) continue;
  // The page's data for React repeats all of its text after </html>'s content; the search only needs the page.
  const url = `/${file.replaceAll('\\', '/').replace(/\.html$/, '')}/`;
  const added = await index.addHTMLFile({ url, content });
  if (added.errors.length) throw new Error(`${file}: ${added.errors.join(', ')}`);
  count++;
}
if (!count) throw new Error('No page has data-pagefind-body, so the search would find nothing.');

await rm(out, { recursive: true, force: true });
const written = await index.writeFiles({ outputPath: out });
if (written.errors.length) throw new Error(written.errors.join('\n'));
await close();
console.log(`Search index: ${count} pages.`);
