// The sidebar for the docs for guides (src/content/docs/docs/): how to write a guide, the website, the JSON API.
// They have their own sidebar so the guide library's sidebar stays about guides. Add a page here when you add
// one under src/content/docs/docs/.
export const docsNav: {
  label: string
  items: { label: string; href: string }[]
}[] = [
  {
    label: 'Start',
    items: [
      { label: 'Workshops docs', href: '/docs/' },
      { label: 'Set up a place to code', href: '/docs/place-to-code/' },
      { label: 'Learning resources', href: '/docs/learning-resources/' }
    ]
  },
  {
    label: 'Write a guide',
    items: [
      { label: 'Overview', href: '/docs/write/' },
      { label: 'Start from a template', href: '/docs/write/templates/' },
      { label: 'A complete example', href: '/docs/write/example/' },
      { label: 'Front matter (the fields)', href: '/docs/write/front-matter/' },
      {
        label: 'Difficulty and time',
        href: '/docs/write/difficulty-and-time/'
      },
      { label: 'Format the text', href: '/docs/write/formatting/' },
      { label: 'Pictures, videos and files', href: '/docs/write/media/' },
      { label: 'Writing style', href: '/docs/write/style/' },
      {
        label: 'Checklist before a pull request',
        href: '/docs/write/checklist/'
      },
      { label: 'Update a guide', href: '/docs/write/update/' }
    ]
  },
  {
    label: 'Website',
    items: [
      { label: 'Overview', href: '/docs/website/' },
      {
        label: 'Run it on your computer',
        href: '/docs/website/run-it-locally/'
      },
      {
        label: 'Where the files live',
        href: '/docs/website/where-files-live/'
      },
      { label: 'Home page filters', href: '/docs/website/home-page-filters/' },
      { label: 'Programs', href: '/docs/website/programs/' },
      {
        label: 'Sidebar and search',
        href: '/docs/website/sidebar-and-search/'
      },
      {
        label: 'Search engines and assistants',
        href: '/docs/website/search-engines-and-assistants/'
      },
      {
        label: 'Embeds and media code',
        href: '/docs/website/embeds-and-media-code/'
      },
      {
        label: 'How the API is built',
        href: '/docs/website/how-the-api-is-built/'
      },
      { label: 'Add a field', href: '/docs/website/add-a-field/' },
      { label: 'Deploys and checks', href: '/docs/website/deploys-and-checks/' }
    ]
  },
  {
    label: 'Workshops API',
    items: [
      { label: 'Start here', href: '/docs/api/' },
      { label: 'Your first request', href: '/docs/api/your-first-request/' },
      { label: 'What you can get', href: '/docs/api/endpoints/' },
      { label: 'What a guide looks like', href: '/docs/api/guides/' },
      { label: 'Fields at a glance', href: '/docs/api/field-reference/' },
      {
        label: 'Programs, topics and search',
        href: '/docs/api/programs-and-topics/'
      },
      { label: 'Filtering and sorting recipes', href: '/docs/api/recipes/' },
      { label: 'Examples you can copy', href: '/docs/api/examples/' },
      {
        label: 'How fresh is the data',
        href: '/docs/api/how-fresh-is-the-data/'
      },
      { label: 'Tips and troubleshooting', href: '/docs/api/tips/' },
      { label: 'Versions, OpenAPI and licences', href: '/docs/api/versions/' }
    ]
  },
  {
    label: 'Make something with it',
    items: [
      { label: 'Build a search box', href: '/docs/api/build-a-search-box/' },
      { label: 'Build a topic page', href: '/docs/api/build-a-topic-page/' },
      { label: 'Post a guide a day', href: '/docs/api/post-a-guide-a-day/' },
      {
        label: 'Make a workshop handout',
        href: '/docs/api/make-a-workshop-handout/'
      },
      {
        label: 'Get told about new guides',
        href: '/docs/api/watch-for-new-guides/'
      }
    ]
  }
]
