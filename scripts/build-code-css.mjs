#!/usr/bin/env node
// Writes what every code block shares: src/styles/code.css, public/code-blocks.js and the list of colours in
// src/lib/code-theme/tokens.json. Run `bun run code-css` after changing src/lib/code-blocks.mjs or updating
// rehype-expressive-code.
import { readdirSync, readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { codeRenderer } from '../src/lib/code-blocks.mjs'

const { ec, baseStyles, themeStyles, jsModules } = await codeRenderer([])

// The colours the words of the guides' code have. One used less than 20 times stays written in its page.
const used = new Map()
const count = node => {
  const style = node.tagName === 'span' && node.properties?.style
  if (style) used.set(style, (used.get(style) ?? 0) + 1)
  node.children?.forEach(count)
}
for (const file of readdirSync('src/content', { recursive: true }).filter(f =>
  /\.mdx?$/.test(f)
))
  for (const [, , , language, code] of readFileSync(
    `src/content/${file}`,
    'utf8'
  ).matchAll(/^( *)(```+|~~~+)([\w+#-]+)[^\n]*\n([\s\S]*?)^\1\2/gm))
    count((await ec.render({ code, language, meta: '' })).renderedGroupAst)
const colours = [...used]
  .filter(([, times]) => times >= 20)
  .sort((a, b) => b[1] - a[1])
  .map(([style]) => style)
await writeFile(
  'src/lib/code-theme/tokens.json',
  `${JSON.stringify(colours, null, 2)}\n`
)

// The renderer's own rules only look for a colour written on the word.
const rules = themeStyles.replaceAll(
  "span[style^='--']:not([class])",
  "span:is([style^='--'],[class^='tk'])"
)
const classes = colours.map((style, i) => `.tk${i}{${style}}`).join('')
if (rules === themeStyles)
  throw new Error(
    "Expressive Code's rules for coloured words changed: update scripts/build-code-css.mjs."
  )
await writeFile(
  'src/styles/code.css',
  `/* Made by scripts/build-code-css.mjs. Don't edit it by hand. */\n${baseStyles}\n${rules}\n${classes}\n`
)

// The renderer also listens for a page change of Astro's, which never comes here. Its observer already sees new code.
// And the copy button reads the code from the page, unless it carries its own (see smallerBlock in code-blocks.mjs).
const script = jsModules
  .join('\n')
  .replace(
    /document\.addEventListener\("astro:page-load",\(\)=>\{[^{}]*\}\);/g,
    ''
  )
const copies = script.replace(
  'a.code.replace(',
  '(a.code??[...e.closest(".frame").querySelectorAll(".ec-line .code")].map(l=>l.textContent.replace(/\\n$/,"")).join("\\n")).replace('
)
if (copies === script)
  throw new Error(
    "Expressive Code's copy button changed: update scripts/build-code-css.mjs."
  )
await writeFile(
  'public/code-blocks.js',
  `// Made by scripts/build-code-css.mjs. Don't edit it by hand.\n${copies}\n`
)
console.log(
  `Wrote src/styles/code.css, public/code-blocks.js and ${colours.length} colours`
)
