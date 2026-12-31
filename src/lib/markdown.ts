// Turns a guide's Markdown into the HTML of its page, once, at build time. The reader's browser gets plain HTML and
// none of the libraries here.
//
//   text ─ remark ─> callouts, "smart" quotes, tables, task lists
//        ─ rehype ─> heading links, coloured code
//        ─ embeds ─> pictures, galleries, videos, slides, PDFs, models (src/lib/embeds.ts)
//        ─ images ─> pictures on the CDN get sizes for small screens (src/lib/page-images.ts)
import type { Element, ElementContent, Root as Hast } from 'hast'
import type {
  Blockquote,
  Paragraph,
  Parent,
  PhrasingContent,
  Root as Mdast,
  RootContent
} from 'mdast'
import GithubSlugger from 'github-slugger'
import { toString } from 'hast-util-to-string'
import rehypeExpressiveCode from 'rehype-expressive-code'
import rehypeRaw from 'rehype-raw'
import rehypeStringify from 'rehype-stringify'
import remarkDirective from 'remark-directive'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { SKIP, visit } from 'unist-util-visit'
import { pageCodeOptions } from './code-blocks.mjs'
import { embed } from './embeds'
import { responsiveImages } from './page-images'

export type Heading = { depth: number; slug: string; text: string }
export type Rendered = { html: string; headings: Heading[] }

/* ---------- Callouts ---------- */

// :::note, :::tip, :::caution and :::danger, with an optional [title].
const ASIDES: Record<string, string> = {
  note: 'Note',
  tip: 'Tip',
  caution: 'Caution',
  danger: 'Danger'
}
// GitHub's own way of writing them: a quote that starts with [!TIP]. GitHub shows the same box in its preview.
const ALERTS: Record<string, [variant: string, title: string]> = {
  NOTE: ['note', 'Note'],
  TIP: ['tip', 'Tip'],
  IMPORTANT: ['note', 'Important'],
  WARNING: ['caution', 'Warning'],
  CAUTION: ['danger', 'Caution']
}

const block = (
  hName: string,
  hProperties: Record<string, string>,
  children: unknown[]
) =>
  ({
    type: 'paragraph',
    data: { hName, hProperties },
    children
  }) as unknown as Paragraph

// The icon is drawn by CSS (src/styles/site.css), so the svg only needs its class.
const callout = (
  variant: string,
  label: string,
  title: PhrasingContent[],
  body: RootContent[]
) =>
  block(
    'aside',
    {
      'aria-label': label,
      class: `starlight-aside starlight-aside--${variant}`
    },
    [
      block('p', { class: 'starlight-aside__title', 'aria-hidden': 'true' }, [
        block(
          'svg',
          {
            viewBox: '0 0 24 24',
            width: '16',
            height: '16',
            class: 'starlight-aside__icon'
          },
          []
        ),
        ...title
      ]),
      block('div', { class: 'starlight-aside__content' }, body)
    ]
  )

const plainText = (node: unknown): string => {
  const n = node as { value?: string; children?: unknown[] }
  return n.value ?? (n.children ?? []).map(plainText).join('')
}

function githubAlert(node: Blockquote) {
  const first = node.children[0]
  const head = first?.type === 'paragraph' ? first.children[0] : undefined
  if (first?.type !== 'paragraph' || head?.type !== 'text') return
  const m = head.value.match(
    /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(\r?\n|$)/i
  )
  if (!m) return
  const [variant, title] = ALERTS[m[1].toUpperCase()]
  const rest = head.value.slice(m[0].length)
  const words = [
    ...(rest ? [{ ...head, value: rest }] : []),
    ...first.children.slice(1)
  ]
  while (words[0]?.type === 'break') words.shift()
  return callout(
    variant,
    title,
    [{ type: 'text', value: title }],
    [
      ...(words.length ? [{ ...first, children: words }] : []),
      ...node.children.slice(1)
    ]
  )
}

function remarkCallouts() {
  return (tree: Mdast, file: { value: unknown }) => {
    const source = String(file.value)
    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return
      const siblings = (parent as Parent).children
      if (node.type === 'blockquote') {
        const aside = githubAlert(node)
        if (!aside) return
        siblings[index] = aside
        return index // look inside the new box too: a callout can hold another
      }
      if (
        node.type === 'containerDirective' &&
        Object.hasOwn(ASIDES, node.name)
      ) {
        const label =
          node.children[0]?.type === 'paragraph' &&
          (node.children[0].data as { directiveLabel?: boolean } | undefined)
            ?.directiveLabel
            ? node.children[0]
            : undefined
        const title: PhrasingContent[] = label
          ? label.children
          : [{ type: 'text', value: ASIDES[node.name] }]
        siblings[index] = callout(
          node.name,
          label ? plainText(label) : ASIDES[node.name],
          title,
          label ? node.children.slice(1) : node.children
        )
        return index
      }
      // Anything else with a colon ("at 10:30", "std::cout") only looks like a directive: put the words back as written.
      if (
        node.type === 'textDirective' ||
        node.type === 'leafDirective' ||
        node.type === 'containerDirective'
      ) {
        const start = node.position?.start.offset ?? 0
        const text = {
          type: 'text' as const,
          value: source.slice(start, node.position?.end.offset ?? start)
        }
        siblings[index] =
          node.type === 'textDirective'
            ? text
            : { type: 'paragraph', children: [text] }
        return [SKIP, index + 1]
      }
    })
  }
}

/* ---------- Typography ---------- */

/** "Quotes" become curly, -- a dash and ... an ellipsis, in running text only (code and links stay as typed). */
function remarkTypography() {
  return (tree: Mdast) => {
    let before = '' // the character in front of the text at hand, which may sit in the **bold** before it
    visit(tree, (node, _, parent) => {
      if (node.type === 'inlineCode' || node.type === 'image') before = 'x'
      else if (node.type === 'break') before = ' '
      else if (
        node.type !== 'text' &&
        node.type !== 'html' &&
        'children' in node &&
        !['emphasis', 'strong', 'delete', 'link', 'linkReference'].includes(
          node.type
        )
      )
        before = ''
      if (node.type !== 'text') return
      const bareLink =
        parent?.type === 'link' && /^(https?:|www\.)/.test(node.value)
      const last = node.value.at(-1) ?? before
      if (!bareLink)
        node.value = node.value
          .replace(/["']/g, (quote, at: number, all: string) =>
            curly(quote, all[at - 1] ?? before, all[at + 1] ?? '')
          )
          .replace(/(?<!-)---(?!-)/g, '—')
          .replace(/(?<!-)--(?!-)/g, '–')
          .replace(/\.\.\./g, '…')
      before = last
    })
  }
}

function curly(quote: string, prev: string, next: string) {
  const opens = (!prev || /[\s([{“‘—–/-]/.test(prev)) && !/\s/.test(next)
  if (quote === '"') return opens ? '“' : '”'
  return opens && !/\d/.test(next) ? '‘' : '’' // the '90s
}

/* ---------- Headings and code ---------- */

const el = (
  tagName: string,
  properties: Element['properties'],
  children: ElementContent[] = []
): Element => ({ type: 'element', tagName, properties, children })

/** Gives every heading an id and a # link beside it, and notes them down for "On this page". */
function rehypeHeadings(headings: Heading[]) {
  return () => (tree: Hast) => {
    const slugger = new GithubSlugger()
    visit(tree, 'element', (node, index, parent) => {
      const depth = Number(/^h([1-6])$/.exec(node.tagName)?.[1])
      if (!depth || !parent || index === undefined) return
      const text = toString(node).trim()
      if (!text) return
      const id =
        typeof node.properties.id === 'string'
          ? node.properties.id
          : slugger.slug(text)
      node.properties.id = id
      headings.push({ depth, slug: id, text })
      parent.children[index] = el(
        'div',
        { className: ['sl-heading-wrapper', `level-${node.tagName}`] },
        [
          node,
          el('a', { className: ['sl-anchor-link'], href: `#${id}` }, [
            el('span', { ariaHidden: 'true', className: ['sl-anchor-icon'] }, [
              el('svg', { width: 16, height: 16, viewBox: '0 0 24 24' })
            ]),
            el('span', { className: ['sr-only'], 'data-pagefind-ignore': '' }, [
              { type: 'text', value: `Section titled “${text}”` }
            ])
          ])
        ]
      )
      return SKIP
    })
  }
}

/** `code` in a sentence keeps its own reading direction, and a table's columns the alignment they were given. */
function rehypeDetails() {
  return (tree: Hast) =>
    visit(tree, 'element', node => {
      if (
        (node.tagName === 'td' || node.tagName === 'th') &&
        node.properties.align
      ) {
        node.properties.style = `text-align:${node.properties.align}`
        delete node.properties.align
      }
      if (node.tagName !== 'pre' && node.tagName !== 'code') return
      if (node.tagName === 'code') node.properties.dir ??= 'auto'
      return SKIP
    })
}

/** <iframe … /> never closes in HTML, so the page after it would end up inside the frame. */
function rehypeCloseTags() {
  return (tree: Hast) =>
    visit(tree, 'raw', (node: { value: string }) => {
      node.value = node.value.replace(
        /<(iframe|video|audio|textarea|div|span|a|p)\b((?:[^>"']|"[^"]*"|'[^']*')*?)\s*\/>/gi,
        '<$1$2></$1>'
      )
    })
}

// One set of code options for all pages: loading the themes and languages is the slow part.
const code = pageCodeOptions()

export async function renderMarkdown(body: string): Promise<Rendered> {
  const headings: Heading[] = []
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkTypography)
    .use(remarkDirective)
    .use(remarkCallouts)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeExpressiveCode, code) // before rehypeRaw, which forgets a block's title="..."
    .use(rehypeCloseTags)
    .use(rehypeRaw)
    .use(rehypeHeadings(headings))
    .use(rehypeDetails)
    .use(rehypeStringify, {
      allowDangerousHtml: true,
      characterReferences: { useNamedReferences: true }
    })
    .process(body)
  return { html: responsiveImages(await embed(String(file))), headings }
}
