// The site's name and addresses, in one place.
export const NAME = 'Hack Club Workshops'
/** The name it had before. Search engines get it too, so someone who types "hack club guides" still lands here. */
export const OLD_NAME = 'Hack Club Guides'
export const DESCRIPTION =
  'Free Hack Club guides, workshops and jams in one place. Build websites, games, bots, PCBs and CAD models, one step at a time.'

// Canonical links, share pictures, the sitemap and the API's addresses are built from this.
// For a copy of the site at another address, set SITE_URL there.
export const HOME = 'https://workshops.hackclub.com'
export const SITE = new URL(process.env.SITE_URL ?? HOME)
export const abs = (path: string) => new URL(path, SITE).href

export const REPO = 'https://github.com/hackclub/workshops'
export const editUrl = (filePath: string) => `${REPO}/edit/main/${filePath}`
export const historyUrl = (filePath: string) =>
  `${REPO}/commits/main/${filePath}`
/** The "guide update" issue form (.github/ISSUE_TEMPLATE/guide-update.yml), with the guide's address filled in. */
export const reportUrl = (id: string) =>
  `${REPO}/issues/new?template=guide-update.yml&title=${encodeURIComponent(`Update ${id.replace(/^guides\//, '')}: `)}&guide=${encodeURIComponent(abs(`/${id}/`))}`
