import type { Metadata } from 'next'
import Script from 'next/script'
import type { ReactNode } from 'react'
import '../styles/index.css'
import { Analytics } from '../components/Analytics'
import { IconMotion } from '../components/IconMotion'
import { SiteScripts } from '../components/SiteScripts'
import { DESCRIPTION, NAME, SITE } from '../lib/site'

export const metadata: Metadata = {
  metadataBase: SITE,
  applicationName: NAME,
  title: { default: NAME, template: `%s | ${NAME}` },
  description: DESCRIPTION,
  icons: { icon: { url: '/favicon.png', type: 'image/png' } }
}

// Runs before the page paints, so the theme and a folded sidebar never flash the wrong way first.
const early = `(function(d){var get=function(k){try{return localStorage.getItem(k)}catch(e){}};
var t=get('starlight-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
d.theme=t==='light'?'light':'dark';if(get('guides:sidebar')==='hidden')d.sidebar='hidden'})(document.documentElement.dataset)`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script above changes <html> before React starts, which is what suppressHydrationWarning is for.
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body>
        {children}
        <SiteScripts />
        <IconMotion />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        {/* Copy buttons on code blocks (made by scripts/build-code-css.mjs). */}
        <Script src="/code-blocks.js" strategy="lazyOnload" type="module" />
      </body>
    </html>
  )
}
