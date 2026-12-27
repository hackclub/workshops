// The pages that came along from workshops.hackclub.com next to the guides:
//   src/content/translations   guides in other languages: <guide>.<language>.md is /guides/<guide>/<language>/
//   src/content/pages          the policies and the newsletters: newsletter/2022-07-july.md is /newsletter/2022-07-july/
import { z } from 'zod'
import { readFolder, type Entry } from './content'

const translation = z.object({
  title: z.string(),
  description: z.string().optional(),
  lang: z.string(), // the language's code, like pt-BR
  authors: z
    .array(z.object({ name: z.string(), github: z.string().optional() }))
    .default([]),
  source: z.url().optional()
})
const page = z.object({
  title: z.string(),
  description: z.string().optional(),
  lang: z.string().default('en'),
  date: z
    .string()
    .regex(/^\d{4}-\d\d-\d\d$/)
    .optional(), // when a newsletter went out
  home: z.url().optional() // the page's own address on workshops.hackclub.com, which search engines should show
})

export type Translation = {
  guide: string
  locale: string
  href: string
  data: z.infer<typeof translation>
  body: string
  filePath: string
}
export type Page = {
  id: string
  data: z.infer<typeof page>
  body: string
  filePath: string
}

const once = <T>(read: () => T) => {
  let made: T | undefined
  return () =>
    process.env.NODE_ENV === 'development' ? read() : (made ??= read())
}

export const getTranslations = once((): Translation[] =>
  readFolder('src/content/translations', translation).map(({ id, ...rest }) => {
    const [guide, locale] = id.split('.')
    return { guide, locale, href: `/guides/${guide}/${locale}/`, ...rest }
  })
)
export const getPages = once((): Page[] =>
  readFolder('src/content/pages', page)
)

/** A guide's translations. Takes the guide's page or its slug. */
export const translationsOf = (guide: Entry | string) => {
  const slug = (typeof guide === 'string' ? guide : guide.id).replace(
    /^guides\//,
    ''
  )
  return getTranslations().filter(t => t.guide === slug)
}

/** A language's own name for itself: "Português (Brasil)". */
export function languageName(lang: string) {
  const name =
    new Intl.DisplayNames([lang], {
      type: 'language',
      languageDisplay: 'standard'
    }).of(lang) ?? lang
  return name[0].toLocaleUpperCase(lang) + name.slice(1)
}

export const longDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC'
  })

/** The pages that list a newsletter's issues, newest first. */
export const LISTS: Record<
  string,
  { title: string; description: string; repo: string; note?: string }
> = {
  newsletter: {
    title: 'Newsletter',
    description:
      "Emails sent to Hack Club's Slack community in the summer of 2022.",
    repo: 'https://github.com/hackclub/newsletter'
  },
  'leader-newsletters': {
    title: 'Leader newsletters',
    description:
      'News and ideas for people who run a Hack Club, sent every few weeks.',
    repo: 'https://github.com/hackclub/leaders-newsletter'
  },
  'vip-newsletters': {
    title: 'VIP newsletters',
    description:
      'Updates Hack Club sent to its supporters and friends between 2020 and 2023.',
    repo: 'https://github.com/hackclub/vip-newsletters'
  }
}

/** An issue's list: "leader-newsletters" for leader-newsletters/archived-newsletters/2020-11-10. */
export const listOf = (id: string) =>
  id.includes('/') && Object.hasOwn(LISTS, id.split('/')[0])
    ? id.split('/')[0]
    : undefined
export const issuesOf = (list: string) =>
  getPages()
    .filter(p => listOf(p.id) === list)
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)))
// The VIP issues are numbered, and only some say when they were sent.
const sortKey = (p: Page) =>
  p.id.startsWith('vip-') ? p.id : (p.data.date ?? p.id)
