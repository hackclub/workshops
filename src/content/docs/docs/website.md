---
title: Website guide
description: How to run the Hack Club Guides site on your computer, where each part lives, and how to send a code or data change.
---

This page is for people changing the site's code or data. If you're writing a tutorial, go to [Write a guide](/docs/write/) instead. The JSON feeds have their own [API reference](/docs/api/), with every field.

## Run it

The site is built with Astro, Starlight and Svelte, and it's fully static. The guide library and the JSON feeds are made while the site builds, so there's no server or database to set up.

```sh
git clone https://github.com/fazin-ahamed/hackclub-guides.git
cd hackclub-guides
npm ci
npm run dev
```

Open the address Astro prints, usually `http://localhost:4321`. Before you open a pull request, run both of these:

```sh
npm run check
npm run build
```

`npm run check` runs `astro check` and reports type and content errors. `npm run build` makes every page and API file, and it stops with a list of any guide that breaks the [front matter rules](/docs/write/front-matter/#what-the-build-checks). GitHub runs the same build on every pull request, so it's better to find out on your own computer first.

The other scripts in `package.json` are `new-guide`, `update-guide` and `check-pictures`. Those are for guide writers, and [Write a guide](/docs/write/) covers them. There's also `upload-images`, which moves pictures to the Hack Club CDN. It needs a CDN key and runs by itself in GitHub Actions after a merge, so you shouldn't need it.

## Send a change

1. Fork the repository on GitHub and clone your fork. If you already have write access, work from your own checkout.
2. Make a branch:

   ```sh
   git switch -c fix-sidebar-icon
   ```

3. Make the change, then run `npm run check` and `npm run build`.
4. Commit, push, and open a pull request against `main` on `fazin-ahamed/hackclub-guides`. Say what changed, and add screenshots if people will see it.

A new or updated tutorial follows the [Write a guide](/docs/write/) steps instead. For a code or API change, name the page or endpoint it touches, so the reviewer knows what to open.

## Where files live

| What | Where |
| --- | --- |
| Written guides and link guides | `src/content/docs/guides/` |
| YSWS program pages | `src/content/docs/ysws/` |
| Guide fields and the rules the build enforces | `src/content.config.ts`, `src/lib/guides.ts` |
| Topic names, order, descriptions and colors | `src/lib/topics.ts` |
| The home page: search, topic tabs and the Section, Program, Language, Level, Time and Sort filters | `src/components/GuideLibrary.svelte`, `src/components/Dropdown.svelte` |
| Sections inside a topic (like "PCB design" under Hardware) and the rules that file a guide into one | `src/lib/sections.ts`, `src/lib/categories.ts` |
| The sidebar's topic and section links, and the grid icon that opens one as tiles | `src/overrides/Sidebar.astro` |
| Links that turn into videos, slides, PDFs and 3D models | `src/lib/embeds.ts`, `src/overrides/MarkdownContent.astro` |
| Tickable checklists | `src/scripts/checklist.ts` |
| Header, search and theme switch | `src/overrides/` |
| Starlight setup, redirects from old guide addresses, and the main sidebar's fixed links | `astro.config.mjs` |
| The sidebar on these docs pages | `src/lib/docs-nav.ts` |
| Styles and motion | `src/styles/` |
| Icons, program artwork and downloads | `public/` |
| Guide and program records for the API | `src/lib/api.ts` |
| API routes | `src/pages/api/` |
| The OpenAPI document | `src/lib/openapi.ts` |

The topic and program groups in the main sidebar are built from front matter, so a new guide or program appears without touching `astro.config.mjs`. The docs sidebar is the exception. It's a hand-written list, so a new page under `src/content/docs/docs/` won't show up until you add it to `src/lib/docs-nav.ts`.

## Home page filters

The home page has a row of topic tabs and a Filters bar. Every choice goes into the address, so a filtered list can be shared as a link, like `/?topic=Hardware&section=PCB%20design&level=beginner`. The parameters are `q` (search words), `topic`, `section`, `lang`, `level`, `time`, `ysws` and `sort`. `time` is `tiny`, `short`, `medium` or `long`, and `sort` is `az`, `easy`, `short` or `new`. Older links that use `category` instead of `section` still work.

So when does the Section filter show up? Only once you've picked a topic, and only for a topic with more than 12 guides. A smaller topic stays one flat list.

Web, Hardware and CAD are split by what a guide is about. The rules in `src/lib/categories.ts` look for words in the title first, then in the description. Every other topic is split by the guide's main language, which is the first one in `languages` that isn't HTML or CSS. A language with fewer than four guides goes under "Other", and if no language reaches four, the topic is split by category instead. When a topic is split by language, the dropdown is labelled Language and takes the place of the separate Language filter.

The sidebar and each guide's breadcrumb get their sections from `src/lib/sections.ts` too, so a guide sits in the same place everywhere. The one exception is the Git and GitHub guides listed in that file. They have their own sidebar group, and on the home page they're a section of their topic.

## Add or update a program

A program is a page such as `src/content/docs/ysws/my-program.mdx`. The file name is the program's slug, and the details go in `program:` in the front matter:

```yaml
---
title: My Program
description: Build and share a project with this YSWS.
program:
  status: running
  site: https://example.com
  icon: /programs/my-program/icon.png
  logo: /programs/my-program/logo.webp
  color: "#1f2d3d"
  submit: https://example.com/submit
---
```

`status` is `running`, `upcoming` or `ended`. `color` is the background the logo sits on, so pick one the logo is readable against. Put the icon and logo in `public/programs/my-program/`.

There are a few optional fields. `background` is the program's own background picture. `art` says who made the artwork, and it's shown on the program page. `help` takes the program's Slack `channel` name and its channel `id`, and it's where "Stuck?" on the program's guides points.

Copy the body from an existing page such as `tty.mdx`. Its `<Library ysws="tty" />` line lists the program's guides, so change the slug.

To tie a guide to the program, set the guide's `ysws` to `my-program`. The sidebar, the program badges on guides and the API all read from this one page. And if a guide names a slug with no page, the build fails and lists the slugs that do exist.

One more thing: a weekly GitHub Action compares each program's `status` with the Hack Club events API and opens a pull request when they differ. A person reviews every change, so nothing goes live on its own.

## How the API works

The API is public, read-only JSON made from the same content as the site. There's no database, no sign-in and no server-side filtering, and every deploy rebuilds the files.

Start at [`/api/v1/index.json`](/api/v1/index.json), which lists every endpoint. [`/api/v1/catalog.json`](/api/v1/catalog.json) has all guides, programs, topics and stats in one file. The lists are `guides.json`, `programs.json` and `topics.json`, and a detail route like `/api/v1/guides/weather-grapher.json` returns one record. [`search-index.json`](/api/v1/search-index.json) is a smaller guide list for search boxes, and [`stats.json`](/api/v1/stats.json) has the counts. The [OpenAPI document](/api/v1/openapi.json) describes all of it, and the [API reference](/docs/api/) explains each field.

Since the server doesn't filter anything, a client downloads a list and filters it itself:

```js
const response = await fetch('/api/v1/guides.json');
const { guides } = await response.json();
const hardwareGuides = guides.filter((guide) => guide.topics.includes('Hardware'));
```

Every versioned record is built in `src/lib/api.ts`. The routes in `src/pages/api/v1/` are static, and the detail routes write one file per slug at build time. Add a new route only when a client needs something the catalog and lists don't already give it.

The older `/api/guides.json`, `/api/programs.json` and `/api/topics.json` feeds are still served for apps that use them. Keep their shape as it is, and send new integrations to `/api/v1/`.

### Headers

The route helper puts `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: GET, HEAD` and a cache header on every response. `vercel.json` sets the same three for a deploy on Vercel. A host that serves the built files on its own needs the same headers configured.

And that's a real gap right now. When this page was written, `guides.dino.icu` didn't send `Access-Control-Allow-Origin`, so a page on another site couldn't read the API from the browser. If you want that to work, the header has to be added where the site is hosted. An unknown detail slug gets the host's own 404 page.

## Add a field

Say a guide needs a new piece of data. Here's the route it takes:

1. Define it in `src/content.config.ts`, and add any rule the build should enforce to `src/lib/guides.ts`.
2. Read it where it's used, in `src/lib/guides.ts` or `src/lib/api.ts`.
3. If it belongs in the API, add it to the record type and the serializer in `src/lib/api.ts`, to the schema in `src/lib/openapi.ts`, and to the [API reference](/docs/api/).
4. Use it in a guide, then check the page and its JSON locally.

Prefer a new optional field over changing what an old one means, because clients depend on the v1 types. Filtering, pagination or writes would need a server, which means a hosting change and a new API design.

## Pull request checklist

- [ ] The change is focused, and the description says what a reader or maintainer gets from it.
- [ ] `npm run check` and `npm run build` both pass.
- [ ] A visual change looks right in the light and dark themes and on a narrow screen, and it respects reduced-motion settings.
- [ ] A content or API change is reflected in the guide or program page and in the API docs.
- [ ] No credentials, API keys or build output are committed.

If your change alters how people contribute, update this page too.
