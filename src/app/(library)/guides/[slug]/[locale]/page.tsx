// A guide in another language, from src/content/translations. Nobody keeps these as fresh as the English guide, so each
// says so at the top and leads there.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Article } from '../../../../../components/Article'
import { GuideHead } from '../../../../../components/PageHead'
import { PageFrame } from '../../../../../components/Shell'
import { Toc } from '../../../../../components/Toc'
import { getPage } from '../../../../../lib/content'
import { metadataFor } from '../../../../../lib/head'
import { renderMarkdown } from '../../../../../lib/markdown'
import { getTranslations } from '../../../../../lib/pages'
import { abs } from '../../../../../lib/site'
import { toToc } from '../../../../../lib/toc'

export const dynamicParams = false
type Props = { params: Promise<{ slug: string; locale: string }> }
const find = async ({ params }: Props) => {
  const { slug, locale } = await params
  const translation = getTranslations().find(
    t => t.guide === slug && t.locale === locale
  )
  const entry = translation && (await getPage(`guides/${slug}`))
  return entry && { entry, translation }
}

export const generateStaticParams = () =>
  getTranslations().map(({ guide, locale }) => ({ slug: guide, locale }))

export async function generateMetadata(props: Props): Promise<Metadata> {
  const found = await find(props)
  if (!found) return {}
  const { data, href } = found.translation
  const { alternates, openGraph, twitter } = metadataFor(found.entry)
  const { title, description } = data
  return {
    title,
    description,
    alternates: { canonical: abs(href), languages: alternates?.languages },
    openGraph: {
      ...openGraph,
      title,
      description,
      url: abs(href),
      locale: data.lang.replace('-', '_')
    },
    twitter
  }
}

const older: Record<string, [text: string, link: string]> = {
  'pt-BR': [
    'Esta tradução é mais antiga que o guia em inglês, então alguns passos podem ter mudado.',
    'Ver o guia em inglês'
  ],
  'es-419': [
    'Esta traducción es más antigua que la guía en inglés, así que algunos pasos pueden haber cambiado.',
    'Ver la guía en inglés'
  ],
  el: [
    'Αυτή η μετάφραση είναι παλαιότερη από τον αγγλικό οδηγό και έχει μόνο τα δύο πρώτα μέρη.',
    'Δες τον αγγλικό οδηγό'
  ]
}

export default async function TranslatedGuide(props: Props) {
  const found = await find(props)
  if (!found) notFound()
  const { entry, translation } = found
  const { lang } = translation.data
  const { html, headings } = await renderMarkdown(translation.body)
  const [text, link] = older[lang] ?? [
    'This translation is older than the English guide, so some steps may have changed.',
    'Read the English guide'
  ]
  return (
    <PageFrame
      toc={headings.length > 1 && <Toc items={toToc(headings)} />}
      title={<GuideHead entry={entry} translation={translation} />}
    >
      <p className="older not-content" lang={lang}>
        {text} <Link href={`/${entry.id}/`}>{link}</Link>
      </p>
      <Article id={translation.href} html={html} lang={lang} />
    </PageFrame>
  )
}
