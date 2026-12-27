// What workshops.hackclub.com's own API answered, for the sites that still read it. Its names (blink, splatter_paint)
// lead to the guides here through src/lib/old-addresses.mjs.
import manifest from '../content/workshops.json'
import { getCollection, type Entry } from './content'
import { authorsOf, coverOf } from './guides'
import { oldAddresses } from './old-addresses.mjs'
import { getPages, translationsOf } from './pages'
import { abs } from './site'

/** Every name a workshop had there, with its guide. */
export async function workshops() {
  const guides = new Map((await getCollection()).map(e => [`/${e.id}/`, e]))
  const found = new Map<string, Entry>()
  for (const { source, destination } of oldAddresses()) {
    const guide = guides.get(destination)
    if (guide && /^\/[^/]+$/.test(source)) found.set(source.slice(1), guide)
  }
  return found
}

/** /workshops.json and /api/workshops: the sections of the old home page, each with its workshops. */
export async function workshopSections() {
  const all = await workshops()
  return Object.entries(manifest).map(([key, section]) => ({
    ...section,
    key,
    workshops: section.slugs.flatMap(slug => {
      const guide = all.get(slug)
      if (!guide) return []
      const d = guide.data
      return [
        {
          slug,
          name: d.title,
          description: d.description ?? '',
          author: authorsOf(d)
            .map(a => (a.github ? `@${a.github}` : a.name))
            .join(', '),
          img: new URL(coverOf(guide.id, d.thumbnail), abs('/')).href,
          tags: d.tags
        }
      ]
    })
  }))
}

/** /api/locales?slug=muse: "es-xl, pt-br", or false for a guide only in English. */
export const localesOf = (guide: Entry) =>
  translationsOf(guide)
    .map(t => t.locale)
    .join(', ') || false

/** /api/conduct-languages: english first, as the old site named them. */
export const conductLanguages = () => [
  'english',
  ...getPages()
    .filter(p => p.id.startsWith('conduct/'))
    .map(p => p.id.slice(8))
]
