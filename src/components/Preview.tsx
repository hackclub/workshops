// A workshop as it stands on a branch on GitHub, before it is a guide here: /preview/<branch>/<workshop>/ for
// hackclub/hackclub, /external-preview/<owner>/<branch>/<workshop>/ for someone's fork. Its headers (next.config.ts) let
// nothing in the text run, and keep it out of search engines.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import matter from 'gray-matter'
import { renderMarkdown } from '../lib/markdown'
import { PageFrame } from './Shell'

export const previewMetadata: Metadata = {
  title: 'Preview',
  robots: { index: false }
}

export async function Preview({
  owner,
  branch,
  slug
}: {
  owner: string
  branch: string
  slug: string
}) {
  const [o, b, s] = [owner, branch, slug].map(part => decodeURIComponent(part))
  // GitHub's own rules for a name, a branch and a folder.
  if (
    !/^[\w-]+$/.test(o) ||
    !/^[\w./-]+$/.test(b) ||
    b.includes('..') ||
    !/^[\w-]+$/.test(s)
  )
    notFound()
  const folder = `https://raw.githubusercontent.com/${o}/hackclub/${b}/workshops/${s}/`
  const answer = await fetch(`${folder}README.md`, { next: { revalidate: 60 } })
  if (!answer.ok) notFound()
  const text = await answer.text()
  // gray-matter runs "---js" front matter as code, so a stranger's file only gets plain "---" (YAML).
  const { data, content } = /^---\r?\n/.test(text)
    ? matter(text)
    : { data: {} as Record<string, unknown>, content: text }
  const words = data.name ? content.replace(/^\s*# .+\n/, '') : content // the name is the page's heading already
  const pictures = words.replace(
    /(!\[[^\]]*\]\()(?!https?:|\/|#|data:)(?:\.\/)?/g,
    `$1${folder}`
  )
  const { html } = await renderMarkdown(pictures)
  return (
    <PageFrame
      title={
        <div className="guide-head plain-head not-content">
          <p className="older">
            This is a preview of{' '}
            <a
              href={`https://github.com/${o}/hackclub/tree/${b}/workshops/${s}`}
            >
              {o}/hackclub, branch {b}
            </a>
            . It is not a published guide.
          </p>
          <h1 id="_top">{String(data.name ?? s)}</h1>
          {data.description && (
            <p className="lede">{String(data.description)}</p>
          )}
        </div>
      }
    >
      <div className="page-body">
        <div
          className="sl-markdown-content"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </PageFrame>
  )
}
