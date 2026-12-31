// Finds things in a page's text. A preview puts a stranger's file through these, so every pattern here has to take
// time in step with the length of the text, whatever is in it.

/** A paragraph that holds nothing but pictures, and the line breaks between them. */
export const PICTURES = /<p>\s*((?:<img\b[^>]*>\s*(?:<br\s*\/?>\s*)?)+)<\/p>/g

/** The title of a picture in the page's finished HTML, where one space sits between attributes. */
export const TITLE = / title="[^"]*"/

const TAG =
  /<(iframe|video|audio|textarea|div|span|a|p)\b((?:[^>"']|"[^"]*(?:"|$)|'[^']*(?:'|$))*)(?:>|$)/gi
/** <iframe … /> never closes in HTML, so the page after it would end up inside the frame. */
export const closeTags = html =>
  html.replace(TAG, (tag, name, rest) =>
    tag.endsWith('/>') && rest.endsWith('/')
      ? `<${name}${rest.slice(0, -1).trimEnd()}></${name}>`
      : tag
  )

/** Points the pictures that sit next to a Markdown file at the folder the file came from. */
export const picturesFrom = (text, folder) =>
  text.replace(
    /(!\[[^[\]]*\]\()(?!https?:|\/|#|data:)(?:\.\/)?/g,
    (_, start) => start + folder
  )

/** The text of an answer, or undefined as soon as it turns out bigger than `limit` bytes. */
export async function textUpTo(res, limit) {
  const parts = []
  let size = 0
  for await (const part of res.body ?? []) {
    if ((size += part.length) > limit) return // leaving the loop closes the connection
    parts.push(part)
  }
  return Buffer.concat(parts).toString('utf8')
}
