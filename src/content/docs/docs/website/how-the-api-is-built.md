---
title: How the API is built
description: Where the JSON API comes from, how its routes work, which headers are set, and how to add one.
---

Someone asks for `/api/v1/guides/javascript-snake.json`, and a file comes back. There's no server working it out when they ask. So where did the file come from? It was written when the site was built, the same way every other page was. This page is about the code that writes it. If you want to use the API, the [API docs](/docs/api/) are what you need.

## One catalog, many slices

Everything starts in `src/lib/api.ts`. A function called `getApiCatalog()` loads every guide and program, turns each into an API record, works out the topics and the counts, and returns one object with `apiVersion`, `generatedAt`, `stats`, `guides`, `programs` and `topics`. The result is cached for the rest of the build, so it's made once.

Every route is a slice of that catalog. `guides.json` is its `guides` array in a wrapper. `search-index.json` is the same guides with fewer fields. `stats.json` is its `stats`. A detail route finds one record with `.find()`. Because they all read the same object, they can't disagree with each other.

A few rules worth knowing, since they explain what clients see:

- Guides come out sorted by title, and programs with the running ones first, then by name.
- A guide with a redirect in `src/lib/redirects.mjs` isn't in the catalog.
- `minutes` is `null` when the time can't be read. Inside the site the same value is `9999`, a number that sorts last, and the API turns it into `null` before it leaves.
- Every address and image in a record is a full URL, built from `SITE` in `src/lib/site.ts`.
- A topic's slug is its name in lower case with anything that isn't a letter or number turned into a hyphen, by `topicSlug()`.

## Routes

One file, `src/app/api/v1/[...path]/route.ts`, makes them all:

| Part of the file | Address |
| --- | --- |
| `single` | The files with one name: `index`, `catalog`, `guides`, `programs`, `topics`, `search-index`, `stats` and `openapi`, each at `/api/v1/<name>.json` |
| `folders` | One file per record: `guides/<slug>.json`, `programs/<slug>.json`, `topics/<slug>.json`, `guides/by-program/<slug>.json`, `guides/by-topic/<slug>.json` and `programs/status/<status>.json` |

`generateStaticParams()` lists every address, and `dynamic = 'force-static'` has Next.js write each one at build time. An address that isn't in the list gets the site's 404 page, not JSON, because of `dynamicParams = false`.

The older feeds, `/api/guides.json`, `/api/programs.json` and `/api/topics.json`, are in `src/app/api/[file]/route.ts` and don't use the catalog. They read the guides directly and have fewer fields. Leave their shape as it is, because apps depend on it.

## Headers

`next.config.ts` sets three headers for every address under `/api/`: `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: GET, HEAD` and `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`. So a page on any other site can read the API. `apiJson()` in `api.ts` sets the same ones on each answer, along with `Content-Type`. The live site is made of plain files, which carry no headers, so the server on Nest has to add the same three. Its settings aren't in this repository, but in Caddy they look like this:

```caddy
@api path /api/*
header @api {
	Access-Control-Allow-Origin "*"
	Access-Control-Allow-Methods "GET, HEAD"
	Cache-Control "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"
}
```

If you change them in one place, change them in all three. A request for `/api/v1/stats.json` with an `Origin` header shows what the live site sends.

## Add an endpoint

Most of the time you don't need one, since the lists already carry every field. Add a route when a client would otherwise have to download something big to find something small.

1. Put the logic in `api.ts`, as a function that slices the catalog and returns the wrapper (`apiVersion`, `generatedAt`, `count` and the array).
2. Add it to `single` in `src/app/api/v1/[...path]/route.ts`, or to `folders` if there's one file per guide, program or topic. A new folder also goes in `generateStaticParams()`.
3. Add its address to `endpoints` in the same file, and to `paths` in `src/lib/openapi.ts`, with a schema if it returns a new shape.
4. Describe it in [What you can get](/docs/api/endpoints/), and in [Fields at a glance](/docs/api/field-reference/) if it has new fields.
5. Open its address with `bun run dev`, then run `bun run build` and look in `.next/server/app/api/v1/` for the new file.

## What this doesn't cover

Nothing here is a server. Filtering, paging or writing would need one, which is a hosting change and a new API design, and that's a bigger decision than a pull request. The same goes for a changelog or a "date added" on guides. The API can't tell you when a guide first appeared, because nothing in the content records it.
