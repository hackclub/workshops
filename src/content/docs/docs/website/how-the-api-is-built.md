---
title: How the API is built
description: Where the JSON API comes from, how its routes work, which headers are set, and why a page on another site can't read it yet.
---

Someone asks for `/api/v1/guides/javascript-snake.json`, and a file comes back. There's no server working it out when they ask. So where did the file come from? It was written when the site was built, the same way every other page was. This page is about the code that writes it. If you want to use the API, the [API docs](/docs/api/) are what you need.

## One catalog, many slices

Everything starts in `src/lib/api.ts`. A function called `getApiCatalog()` loads every guide and program, turns each into an API record, works out the topics and the counts, and returns one object with `apiVersion`, `generatedAt`, `stats`, `guides`, `programs` and `topics`. The result is cached for the rest of the build, so it's made once.

Every route is a slice of that catalog. `guides.json` is its `guides` array in a wrapper. `search-index.json` is the same guides with fewer fields. `stats.json` is its `stats`. A detail route finds one record with `.find()`. Because they all read the same object, they can't disagree with each other.

A few rules worth knowing, since they explain what clients see:

- Guides come out sorted by title, and programs with the running ones first, then by name.
- A guide with a redirect in `src/lib/redirects.mjs` isn't in the catalog.
- `minutes` is `null` when the time can't be read. Inside the site the same value is `9999`, a number that sorts last, and the API turns it into `null` before it leaves.
- Every address and image in a record is a full URL, built from the `site` setting in `astro.config.mjs`.
- A topic's slug is its name in lower case with anything that isn't a letter or number turned into a hyphen, by `topicSlug()`.

## Routes

The routes are in `src/pages/api/v1/`:

| File | Address |
| --- | --- |
| `index.json.ts` | `/api/v1/index.json` |
| `catalog.json.ts`, `guides.json.ts`, `programs.json.ts`, `topics.json.ts` | The lists and the whole catalog |
| `search-index.json.ts`, `stats.json.ts`, `openapi.json.ts` | The search index, the counts and the OpenAPI document |
| `guides/[slug].json.ts`, `programs/[slug].json.ts`, `topics/[slug].json.ts` | One record each |
| `guides/by-program/[slug].json.ts`, `guides/by-topic/[slug].json.ts` | The guides of one program or topic |
| `programs/status/[status].json.ts` | Programs with one status |

Each one says `export const prerender = true`, which means "write this at build time". A route with `[slug]` in its name also exports `getStaticPaths`, which lists the slugs that exist. Astro writes one file per slug. A slug that isn't in the list has no file, so an unknown address on the live site gets the host's own 404 page, not JSON. The single-record routes also have code that answers a missing record with JSON `{ "error": ... }`, but Astro never reaches it, since a slug that isn't in `getStaticPaths` gets a 404 page first. That's true under `npm run dev` too.

The older feeds, `src/pages/api/guides.json.ts`, `programs.json.ts` and `topics.json.ts`, don't use the catalog. They read the guides directly and have fewer fields. Leave their shape as it is, because apps depend on it.

## Headers

`apiJson()` in `api.ts` builds every response. It sets `Content-Type`, `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: GET, HEAD` and `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`. `vercel.json` sets the same last three for any `/api/` address on Vercel.

Here's the catch. Those headers are set when the route runs. In `npm run dev` it runs for each request, so you see them. In a static build the route ran once, at build time, and what's left on disk is only the JSON. A static host sends whatever headers it's configured to send for files.

You can see the gap on the live site. It's served from the built files by Caddy, and a request for `/api/v1/stats.json` comes back with `Content-Type`, `ETag` and `Last-Modified`, but no `Access-Control-Allow-Origin` and no `Cache-Control`. So a page on another site can't read the API from the browser, and caches have nothing but the `ETag` to go on. Scripts and servers aren't affected, since CORS is a browser rule.

The fix is a change where the files are served, not in this repository: add the same headers for `/api/*`. `vercel.json` is the example to copy. [How fresh is the data](/docs/api/how-fresh-is-the-data/) tells API users what to expect until then.

## Add an endpoint

Most of the time you don't need one, since the lists already carry every field. Add a route when a client would otherwise have to download something big to find something small.

1. Put the logic in `api.ts`, as a function that slices the catalog and returns the wrapper (`apiVersion`, `generatedAt`, `count` and the array).
2. Add a route file in `src/pages/api/v1/` with `prerender = true`. Return `apiJson(...)`. If it has a `[slug]`, add `getStaticPaths`.
3. Add its address to `endpoints` in `index.json.ts`, and to `paths` in `src/lib/openapi.ts`, with a schema if it returns a new shape.
4. Describe it in [What you can get](/docs/api/endpoints/), and in [Fields at a glance](/docs/api/field-reference/) if it has new fields.
5. Open the file in your browser, then run `npm run build` and look in `dist/api/v1/` for the new file.

## What this doesn't cover

Nothing here is a server. Filtering, paging or writing would need one, which is a hosting change and a new API design, and that's a bigger decision than a pull request. The same goes for a changelog or a "date added" on guides. The API can't tell you when a guide first appeared, because nothing in the content records it.
