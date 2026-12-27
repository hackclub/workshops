// The home page, the guides and the programs share one frame, so the sidebar stays as you left it between them.
import type { ReactNode } from 'react'
import { Shell } from '../../components/Shell'
import { librarySidebar } from '../../lib/sidebar'

export default async function LibraryLayout({
  children
}: {
  children: ReactNode
}) {
  return <Shell nav={await librarySidebar()}>{children}</Shell>
}
