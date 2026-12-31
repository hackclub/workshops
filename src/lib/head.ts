// What goes in a page's <head> for the programs that read it:
//   - a share picture, so a link pasted into Slack, Discord, WhatsApp or a social site shows the page's title on a
//     card (src/app/og)
//   - structured data (JSON-LD), which search engines use to understand what a page is: a guide is a piece of learning
//     material with a level and a time, the home page is a site you can search and a few answered questions
//   - links to the same page as Markdown and, for a guide, as JSON
import type { Metadata } from 'next'
import { lastUpdated, type Entry } from './content'
import { authorsOf, toMinutes } from './guides'
import { ogSlug } from './og-slug'
import { translationsOf } from './pages'
import type { Question } from './questions'
import { abs, NAME, OLD_NAME } from './site'

const pageUrl = (id: string) => abs(id === 'index' ? '/' : `/${id}/`)

export function metadataFor({ id, data: d }: Entry): Metadata {
  const url = pageUrl(id)
  const slug = id.replace(/^guides\//, '')
  const keywords =
    id === 'index'
      ? [
          'Hack Club',
          'hackclub',
          'Hack Club Workshops',
          'Hack Club guides',
          'YSWS',
          'You Ship We Ship',
          'workshops',
          'jams',
          'coding guides for teens'
        ]
      : id.startsWith('ysws/')
        ? ['Hack Club', 'YSWS', 'You Ship We Ship', d.title]
        : id.startsWith('guides/')
          ? [
              'Hack Club',
              ...(d.ysws ? [d.ysws] : []),
              ...d.topics,
              ...d.languages,
              ...d.tags
            ]
          : undefined
  const translations = id.startsWith('guides/') ? translationsOf(id) : []
  const images = [
    {
      url: abs(`/og/${ogSlug(id)}.jpg`),
      width: 1200,
      height: 630,
      type: 'image/jpeg',
      alt: `${d.title}, on ${NAME}`
    }
  ]
  return {
    title: d.title,
    description: d.description,
    keywords,
    alternates: {
      canonical: url,
      ...(translations.length
        ? {
            languages: {
              en: url,
              'x-default': url,
              ...Object.fromEntries(
                translations.map(t => [t.data.lang, abs(t.href)])
              )
            }
          }
        : {}),
      types: {
        'text/markdown': abs(`/${id}.md`),
        ...(id.startsWith('guides/') && d.type !== 'link'
          ? { 'application/json': abs(`/api/v1/guides/${slug}.json`) }
          : {})
      }
    },
    openGraph: {
      title: d.title,
      description: d.description,
      type: id === 'index' ? 'website' : 'article',
      url,
      locale: 'en',
      siteName: NAME,
      images
    },
    twitter: { card: 'summary_large_image', images }
  }
}

export function structuredData({ id, data: d, filePath }: Entry): object[] {
  const url = pageUrl(id)
  const publisher = {
    '@type': 'Organization',
    name: 'Hack Club',
    url: 'https://hackclub.com/',
    logo: 'https://assets.hackclub.com/flag-standalone.png',
    sameAs: [
      'https://github.com/hackclub',
      'https://en.wikipedia.org/wiki/Hack_Club'
    ]
  }
  const site = {
    '@type': 'WebSite',
    name: NAME,
    alternateName: OLD_NAME,
    url: abs('/'),
    publisher
  }
  if (id === 'index')
    return [
      {
        '@context': 'https://schema.org',
        ...site,
        description: d.description,
        about: 'Hack Club',
        inLanguage: 'en',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${url}?q={search_term_string}#guides`,
          'query-input': 'required name=search_term_string'
        }
      }
    ]
  if (id.startsWith('ysws/'))
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${d.title}: guides`,
        description: d.description,
        url,
        about: {
          '@type': 'Thing',
          name: `${d.title} (a Hack Club YSWS program)`
        },
        isPartOf: site
      }
    ]
  if (!id.startsWith('guides/') || d.type === 'link') return []
  const minutes = toMinutes(d.time)
  const [h, m] = [Math.floor(minutes / 60), minutes % 60]
  const topic = d.topics[0]
  const changed = d.last_checked ?? lastUpdated(filePath)
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: d.title,
      headline: d.title,
      description: d.description,
      url,
      image: abs(`/og/${ogSlug(id)}.jpg`),
      inLanguage: 'en',
      learningResourceType: 'Guide',
      isAccessibleForFree: true,
      keywords: [...d.topics, ...d.languages, ...d.tags].join(', '),
      ...(d.difficulty ? { educationalLevel: d.difficulty } : {}),
      ...(minutes < 9999
        ? { timeRequired: `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}` }
        : {}),
      ...(changed ? { dateModified: changed.toISOString().slice(0, 10) } : {}),
      ...(d.license && d.license !== 'none' ? { license: d.license } : {}),
      author: authorsOf(d).map(({ name, github }) => ({
        '@type': 'Person',
        name,
        ...(github ? { url: `https://github.com/${github}` } : {})
      })),
      isPartOf: site,
      publisher,
      about: ['Hack Club', ...d.topics]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { name: NAME, item: abs('/') },
        ...(topic
          ? [
              {
                name: topic,
                item: abs(`/?topic=${encodeURIComponent(topic)}#guides`)
              }
            ]
          : []),
        { name: d.title, item: url }
      ].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x }))
    }
  ]
}

/** The questions at the end of the home page (src/lib/questions.ts), as structured data. */
export const questionData = (questions: Question[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(({ q, a, link }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: link ? `${a} ${link.label}: ${abs(link.href)}` : a
    }
  }))
})
