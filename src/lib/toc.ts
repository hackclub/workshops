// "On this page": the page's h2 and h3 headings, an h3 under the h2 before it.
import type { Heading } from './markdown';

export type TocItem = { slug: string; text: string; children: TocItem[] };

export function toToc(headings: Heading[]): TocItem[] {
  const toc: TocItem[] = [{ slug: '_top', text: 'Overview', children: [] }];
  for (const { depth, slug, text } of headings) {
    if (depth === 2) toc.push({ slug, text, children: [] });
    else if (depth === 3) toc[toc.length - 1].children.push({ slug, text, children: [] });
  }
  return toc;
}
