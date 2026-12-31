// A plain, centred page inside the site's frame (header, search, theme) that draws its own heading: the 404 and the
// /orpheus, /heidi and /hackclub pages.
import type { ReactNode } from 'react'
import { PageFrame } from './Shell'

export const StandalonePage = ({ children }: { children: ReactNode }) => (
  <PageFrame>
    <div className="page-body">
      <div className="sl-markdown-content">
        <div className="standalone not-content">{children}</div>
      </div>
    </div>
  </PageFrame>
)
