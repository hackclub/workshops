// How code blocks look: Expressive Code (https://expressive-code.com) with the Night Owl colours, tuned to the
// site's own CSS variables. src/lib/markdown.ts draws every code block with this, and scripts/build-code-css.mjs
// writes the shared styles and the copy button's script once, so no page carries its own copy of them.
// The colours come from Starlight's bundled themes (MIT, see src/styles/base/LICENSE).
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { addClassName } from 'rehype-expressive-code/hast'
import { ExpressiveCodeTheme, createRenderer } from 'rehype-expressive-code'
import tokens from './code-theme/tokens.json' with { type: 'json' }

const load = name => {
  const theme = ExpressiveCodeTheme.fromJSONString(
    readFileSync(
      path.join(process.cwd(), `src/lib/code-theme/${name}.jsonc`),
      'utf8'
    )
  )
  theme.colors['titleBar.border'] = theme.colors['tab.activeBackground']
  theme.colors['editorGroupHeader.tabsBorder'] =
    theme.colors['tab.activeBackground']
  for (const s of theme.settings)
    if (s.name?.includes('Link')) s.settings.fontStyle = 'underline'
  return theme
}

/** Puts the site's own colours on the frame around the code, so both themes follow light and dark. */
function customizeTheme(theme) {
  const dark = theme.type === 'dark'
  const border = 'color-mix(in srgb, var(--sl-color-gray-5), transparent 25%)'
  const bar = dark ? 'var(--sl-color-black)' : 'var(--sl-color-gray-6)'
  const minimal = dark ? '#ffffff17' : '#0000001a'
  const dimmed = dark ? '#ffffff40' : '#00000055'
  theme.bg = dark ? '#23262f' : '#f6f7f9'
  Object.assign(theme.colors, {
    'titleBar.border': border,
    'editorGroupHeader.tabsBorder': border,
    'titleBar.activeBackground': bar,
    'editorGroupHeader.tabsBackground': bar,
    'titleBar.activeForeground': 'var(--sl-color-text)',
    'tab.activeForeground': 'var(--sl-color-text)',
    'tab.activeBorder': 'transparent',
    'tab.activeBorderTop': dark
      ? 'var(--sl-color-accent-high)'
      : 'var(--sl-color-accent)',
    'scrollbarSlider.background': minimal,
    'scrollbarSlider.hoverBackground': dimmed,
    'editor.background': theme.bg
  })
  const editor = dark ? 'var(--sl-color-gray-6)' : 'var(--sl-color-gray-7)'
  theme.styleOverrides.frames = {
    editorBackground: editor,
    terminalBackground: editor,
    editorActiveTabBackground: editor,
    terminalTitlebarDotsForeground: border,
    terminalTitlebarDotsOpacity: '0.75',
    inlineButtonForeground: 'var(--sl-color-text)',
    frameBoxShadowCssValue: 'none'
  }
  theme.styleOverrides.textMarkers = {
    markBackground: minimal,
    markBorderColor: dimmed
  }
  return theme
}

/* ---------- Smaller code ---------- */

// The renderer writes every word's two colours into the page and the whole code again for the copy button, which made
// long guides megabytes big. Here the usual colours become classes (src/lib/code-theme/tokens.json, whose rules
// scripts/build-code-css.mjs writes), words that look the same share one <span>, the ones in the block's own colour
// need none, and the copy button reads the code from the page.
const PLAIN = '--0:#d6deeb;--1:#403f53' // the block's own text colour, dark and light
const parse = style =>
  Object.fromEntries(
    style
      .split(';')
      .filter(Boolean)
      .map(s => [
        s.slice(0, s.indexOf(':')),
        s.slice(s.indexOf(':') + 1).toLowerCase()
      ])
  )
const keyOf = style =>
  Object.keys(style)
    .sort()
    .map(k => `${k}:${style[k]}`)
    .join(';')

/** @param {any[]} nodes */
function smaller(nodes, wraps, classOf, inherited = {}) {
  /** @type {{ key: string, node: any }[]} */
  const out = []
  const add = (key, node) => {
    const last = out[out.length - 1]
    if (
      node.type === 'text' &&
      last?.node.type === 'text' &&
      (last.key === key ||
        (!node.value.trim() && !/td|bg/.test(last.key + key)))
    )
      last.node.value += node.value
    else out.push({ key, node })
  }
  for (const node of nodes) {
    if (node.type === 'text') add(keyOf(inherited), { ...node })
    else if (
      node.tagName === 'span' &&
      typeof node.properties?.style === 'string'
    ) {
      for (const { key, node: inner } of smaller(
        node.children,
        wraps,
        classOf,
        { ...inherited, ...parse(node.properties.style) }
      ))
        add(key, inner)
    } else if (
      !wraps &&
      node.tagName === 'span' &&
      node.properties?.className?.[0] === 'indent'
    ) {
      for (const { key, node: inner } of smaller(
        node.children,
        wraps,
        classOf,
        inherited
      ))
        add(key, inner)
    } else
      out.push({
        key: '',
        node: {
          ...node,
          children: paint(
            smaller(node.children ?? [], wraps, classOf, inherited),
            classOf
          )
        }
      })
  }
  return out
}
const paint = (parts, classOf) =>
  parts.map(({ key, node }) => {
    if (node.type !== 'text' || !key || key === PLAIN || !node.value.trim())
      return node
    const known = classOf.get(key)
    return {
      type: 'element',
      tagName: 'span',
      properties: known ? { className: [known] } : { style: key },
      children: [node]
    }
  })

const find = (node, test) =>
  test(node)
    ? node
    : (node.children ?? []).reduce(
        (found, child) => found ?? find(child, test),
        undefined
      )
const textOf = node =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('')

function smallerBlock(block, classOf) {
  const pre = find(block, n => n.tagName === 'pre')
  const lines = find(block, n => n.tagName === 'code')?.children ?? []
  const words = []
  for (const line of lines) {
    const text = line.children?.find(c =>
      c.properties?.className?.includes('code')
    )
    if (!text) return
    text.children = paint(
      smaller(
        text.children,
        !!pre?.properties?.className?.includes('wrap'),
        classOf
      ),
      classOf
    )
    words.push(textOf(text).replace(/\n$/, ''))
  }
  // A terminal's button leaves the comments out, so there the code to copy is not what the page shows.
  const button = find(
    block,
    n => n.tagName === 'button' && 'dataCode' in (n.properties ?? {})
  )
  if (button?.properties.dataCode === words.join('\u007f'))
    delete button.properties.dataCode
}

const smallerCode = classOf => ({
  name: 'Smaller code',
  hooks: {
    postprocessRenderedBlock: ({ renderData }) =>
      smallerBlock(renderData.blockAst, classOf)
  }
})

/** `colours` are the ones that have a class: all of them, except while scripts/build-code-css.mjs collects them. */
export const codeOptions = (colours = tokens) => ({
  themes: [load('night-owl-dark'), load('night-owl-light')],
  customizeTheme,
  defaultLocale: 'en',
  themeCssSelector: theme => `[data-theme='${theme.type}']`,
  cascadeLayer: 'starlight.components',
  styleOverrides: {
    borderRadius: '0px',
    borderWidth: '1px',
    codePaddingBlock: '0.75rem',
    codePaddingInline: '1rem',
    codeFontFamily: 'var(--__sl-font-mono)',
    codeFontSize: 'var(--sl-text-code)',
    codeLineHeight: 'var(--sl-line-height)',
    uiFontFamily: 'var(--__sl-font)',
    textMarkers: {
      lineDiffIndicatorMarginLeft: '0.25rem',
      defaultChroma: '45',
      backgroundOpacity: '60%'
    }
  },
  plugins: [
    {
      name: 'Skip the text styles',
      hooks: {
        postprocessRenderedBlock: ({ renderData }) =>
          addClassName(renderData.blockAst, 'not-content')
      }
    },
    smallerCode(new Map(colours.map((style, i) => [style, `tk${i}`])))
  ]
})

/** The full renderer, with the shared styles and scripts. */
export const codeRenderer = colours => createRenderer(codeOptions(colours))

/** For pages: the same renderer, without the styles and scripts every page already loads. */
export const pageCodeOptions = () => ({
  ...codeOptions(),
  customCreateRenderer: async options => ({
    ...(await createRenderer(options)),
    baseStyles: '',
    themeStyles: '',
    jsModules: []
  })
})
