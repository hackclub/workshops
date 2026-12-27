import type { Entry } from './content';

/** A page's own Markdown. A program page is .mdx: its import lines and its <Library /> only mean something to the page
    (src/app/(library)/ysws), so they are left out. A guide's text stays as written, code samples included. */
export const markdownOf = ({ filePath, body }: Entry) =>
  filePath.endsWith('.mdx')
    ? body
        .replace(/^import .+$/gm, '')
        .replace(/^<[A-Z][\w.]*\b[^>]*\/>\s*$/gm, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
    : body.trim();
