// Where a page's picture lives, and the small label above its title.
export const ogSlug = (id: string) => id.replace(/\/index$/, '') || 'index'
export const ogLabel = (id: string, topics?: string[]) =>
  id.startsWith('guides/')
    ? (topics?.[0] ?? 'Guide')
    : id.startsWith('ysws/')
      ? 'YSWS program'
      : id.startsWith('docs/') || id === 'docs'
        ? 'Docs for guides'
        : 'Workshops'
