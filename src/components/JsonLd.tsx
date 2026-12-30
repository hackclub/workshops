import type { Entry } from '../lib/content'
import { structuredData } from '../lib/head'

/** The page's structured data (src/lib/head.ts). "<" is escaped so a title can never close the tag early. */
// Put it after the text: the styles leave a gap above whatever follows another part of the page.
export const JsonLd = ({
  entry,
  more = []
}: {
  entry: Entry
  more?: object[]
}) =>
  [...structuredData(entry), ...more].map((data, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c')
      }}
    />
  ))
