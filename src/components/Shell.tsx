// The frame around every page: the header, the sidebar when the page has one, and the footer line under the text.
import Link from 'next/link'
import { ViewTransition, type ReactNode } from 'react'
import flag from '../assets/flag-standalone.svg'
import type { Entry } from '../lib/content'
import { lastUpdated } from '../lib/content'
import type { NavItem } from '../lib/sidebar'
import { editUrl, REPO } from '../lib/site'
import { Search } from './Search'
import { Sidebar } from './Sidebar'
import { SidebarToggle } from './SidebarToggle'
import { ThemeMenu } from './ThemeMenu'

/** Hack Club's flag (from github.com/hackclub/assets) and the word "Workshops". */
const Brand = () => (
  <Link href="/" className="site-title brand">
    <img
      src={flag.src}
      width={flag.width}
      height={flag.height}
      alt="Hack Club"
    />
    <span translate="no">Workshops</span>
  </Link>
)

/** GitHub and Slack, each in a new tab, so the guide you were reading stays where it is. */
const SocialLinks = () => (
  <>
    <a
      href={REPO}
      rel="me noopener noreferrer"
      target="_blank"
      className="sl-flex"
    >
      <span className="sr-only">GitHub</span>
      <svg
        className="sl-icon"
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3Z" />
      </svg>
    </a>
    <a
      href="https://hackclub.com/slack"
      rel="me noopener noreferrer"
      target="_blank"
      className="sl-flex"
    >
      <span className="sr-only">Hack Club Slack</span>
      <svg
        className="sl-icon"
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52Zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313ZM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834Zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312Zm10.122 2.521a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834Zm-1.268 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312Zm-2.523 10.122a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52Zm0-1.268a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313Z" />
      </svg>
    </a>
  </>
)

export function Shell({
  nav,
  docs,
  children
}: {
  nav?: NavItem[]
  docs?: boolean
  children: ReactNode
}) {
  return (
    <>
      <a className="sl-skip-link" href="#_top">
        Skip to content
      </a>
      <div className="page sl-flex">
        <header className="header">
          <div className="header-bar">
            {nav && <SidebarToggle />}
            <div className="rest">
              <div className="header">
                <div className="title-wrapper sl-flex">
                  <Brand />
                </div>
                <div className="sl-flex print:hidden">
                  <Search />
                </div>
                <div className="sl-hidden md:sl-flex print:hidden right-group">
                  <div className="sl-flex social-icons">
                    <SocialLinks />
                  </div>
                  <ThemeMenu />
                </div>
              </div>
            </div>
          </div>
        </header>
        {nav && (
          <Sidebar
            items={nav}
            docs={docs}
            brand={<Brand />}
            footer={
              <div className="mobile-preferences sl-flex">
                <div className="social-icons">
                  <SocialLinks />
                </div>
                <ThemeMenu />
              </div>
            }
          />
        )}
        <div className="main-frame">{children}</div>
      </div>
    </>
  )
}

/** A page's own part, which fades and settles in when you arrive (src/styles/motion.css): "On this page" beside it, its title, its text, and when it last changed. `indexed` puts it in the search. */
export function PageFrame({
  toc,
  title,
  indexed,
  entry,
  children
}: {
  toc?: ReactNode
  title?: ReactNode
  indexed?: boolean
  entry?: Entry
  children: ReactNode
}) {
  const updated =
    entry && entry.data.lastUpdated !== false
      ? lastUpdated(entry.filePath)
      : undefined
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className="lg:sl-flex">
        {toc}
        <div className="main-pane">
          <main
            data-pagefind-body={indexed ? '' : undefined}
            lang="en"
            dir="ltr"
          >
            <div className="content-panel">
              <div className="sl-container">{title}</div>
            </div>
            <div className="content-panel">
              <div className="sl-container">
                {children}
                <footer className="sl-flex">
                  <div className="meta sl-flex">
                    {entry && entry.data.editUrl !== false && (
                      <a
                        href={editUrl(entry.filePath)}
                        className="sl-flex print:hidden"
                      >
                        <svg
                          className="sl-icon"
                          style={
                            { '--sl-icon-size': '1.2em' } as React.CSSProperties
                          }
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                        />
                        Edit page
                      </a>
                    )}
                    {updated && (
                      <p>
                        Last updated:{' '}
                        <time dateTime={updated.toISOString()}>
                          {updated.toLocaleDateString('en-US', {
                            dateStyle: 'medium',
                            timeZone: 'UTC'
                          })}
                        </time>
                      </p>
                    )}
                  </div>
                </footer>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ViewTransition>
  )
}
