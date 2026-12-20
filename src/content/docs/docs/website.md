---
title: Website guide
description: How the Hack Club Guides website is organized, how to contribute code, and how its public API works.
---

This page is for people changing the Hack Club Guides website or its data. For writing an individual project tutorial, follow [Write a guide](/docs/write/). The detailed response fields and examples live in the [JSON API reference](/docs/api/).

## Run the site

The site is built with Astro, Starlight and Svelte. It is generated as a static site, so the guide library and JSON feeds are created during the build.

```sh
git clone https://github.com/fazin-ahamed/hackclub-guides.git
cd hackclub-guides
npm ci
npm run dev
```

Open the local address printed by Astro, usually `http://localhost:4321`. Before opening a pull request, run:

```sh
npm run check
npm run build
```

The check reports Astro, TypeScript and content errors. The build confirms the static pages and API routes can all be generated.

## Propose a website change

1. Fork the repository on GitHub, then clone your fork. If you already have write access, you can work from your checkout.
2. Make a branch for the change:

   ```sh
   git switch -c docs/short-description
   ```

3. Make the change and run `npm run check` and `npm run build`.
4. Commit and push your branch to your fork, then open a pull request against `fazin-ahamed/hackclub-guides` on `main`. Describe what changed and include screenshots for visible changes.

For new or updated tutorials, use the separate [Write a guide](/docs/write/) workflow. For website code and API changes, describe the affected page or endpoint so the review can check the right experience.

## Where to make changes

| Area | Source |
| --- | --- |
| Written guides and link guides | `src/content/docs/guides/` |
| YSWS program pages | `src/content/docs/ysws/` |
| Content fields and validation | `src/content.config.ts`, `src/lib/guides.ts` |
| Topic names, order, descriptions and colors | `src/lib/topics.ts` |
| Home page guide search and filters | `src/components/GuideLibrary.svelte` |
| Header search and theme controls | `src/overrides/` |
| Sidebar groups, redirects and Starlight setup | `astro.config.mjs` |
| Shared styles and motion | `src/styles/` |
| Icons, program artwork and public downloads | `public/` |
| Guide and program API records | `src/lib/api.ts` |
| API routes | `src/pages/api/` |
| API schema and field reference | `src/lib/openapi.ts`, `src/content/docs/docs/api/` |

The topic and program sidebar sections are generated from the guide and YSWS front matter. The hand-written **Help out** links are in `astro.config.mjs`; add a link there when you create a new documentation page that should appear in that group.

## Add or update a program

Create a page such as `src/content/docs/ysws/my-program.mdx`. Its filename is the program slug. The `program` front matter holds the public details:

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

Put the icon and logo in `public/programs/my-program/`. Give the logo a background color that keeps it legible. If artwork needs credit, use the `art` field. Set a guide's `ysws` to `my-program` to associate it with the program. The sidebar, guide badges and API then read the same source data. The build reports a guide that refers to a program slug with no matching page.

## How the API works

The API is public, read-only JSON generated from the same content collection as the website. It has no database, sign-in or server-side filters. Deploying the site regenerates its catalog.

- Start at [`/api/v1/index.json`](/api/v1/index.json) to discover endpoints.
- Use the [`/api/v1/catalog.json`](/api/v1/catalog.json) snapshot for all guide, program and topic records at once.
- Use `/api/v1/guides.json`, `/api/v1/programs.json` and `/api/v1/topics.json` for separate lists, or a detail route such as `/api/v1/guides/weather-grapher.json` for one record.
- Use [`/api/v1/search-index.json`](/api/v1/search-index.json) for compact client-side search data, and [`/api/v1/stats.json`](/api/v1/stats.json) for counts.
- The [OpenAPI document](/api/v1/openapi.json) describes the versioned routes and schemas. The [JSON API reference](/docs/api/) explains every field and includes a client example.

For example, fetch the guide list and filter it in the browser:

```js
const response = await fetch('/api/v1/guides.json');
const { guides } = await response.json();
const hardwareGuides = guides.filter((guide) => guide.topics.includes('Hardware'));
```

Every versioned response comes from `src/lib/api.ts`. Static routes live in `src/pages/api/v1/`; dynamic detail routes generate one file per known slug at build time. Keep response fields aligned across the serializer, `src/lib/openapi.ts` and the API reference when adding or changing metadata. Add a new route only when a consumer needs a distinct resource; the catalog and lists already include the full records.

The original `/api/guides.json`, `/api/programs.json` and `/api/topics.json` feeds remain for existing consumers. Keep their response shape compatible when updating the shared guide data. New integrations should use `/api/v1/`.

The API permits cross-origin `GET` and `HEAD` requests. Its response helper sets JSON and CORS headers; `vercel.json` sets the matching edge cache and CORS headers for the deployed static files. If the site is hosted elsewhere, configure equivalent headers with that host. Static hosts may return their own 404 page for an unknown detail slug.

## Add a content field or API field

When a guide needs new structured metadata:

1. Define and validate the field in `src/content.config.ts`.
2. Read it where needed in `src/lib/guides.ts` or `src/lib/api.ts`.
3. If it belongs in the JSON API, update the API record type and serializer in `src/lib/api.ts`, the matching schema in `src/lib/openapi.ts`, and the [API reference](/docs/api/).
4. Add the field to content that uses it and check the page and JSON output locally.

Keep the v1 meanings and types stable. Prefer adding an optional field over changing the meaning of an existing one. The API is static, so filtering, pagination or writes would need a hosting/runtime change and a separately designed contract.

## Pull request checklist

- [ ] Keep the change focused and explain what a reader or maintainer gains.
- [ ] Run `npm run check` and `npm run build`.
- [ ] For visual changes, check both light and dark themes and a narrow screen. Respect reduced-motion settings.
- [ ] For content or API changes, verify the related guide/program page and API documentation stay in sync.
- [ ] Do not commit credentials, private API keys or generated build output.

If the change affects the website's contributor workflow, update this page too.
