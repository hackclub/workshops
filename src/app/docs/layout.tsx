// The docs for guides have a sidebar of their own (src/lib/docs-nav.ts), so the library's stays about guides.
import type { ReactNode } from 'react'
import { Shell } from '../../components/Shell'
import { docsSidebar } from '../../lib/sidebar'

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <Shell nav={docsSidebar()} docs>
      {children}
    </Shell>
  )
}
