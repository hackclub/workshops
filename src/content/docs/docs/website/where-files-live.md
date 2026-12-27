---
title: Where the files live
description: A map of the repository, and how a guide, a topic and a program get wired into the site.
---

Say you want to change the label on a filter, and you open the repository for the first time. There are a lot of folders. Which one is it? This page is the map.

## The map

| What | Where |
| --- | --- |
| Written guides and link guides | `src/content/docs/guides/` |
| YSWS program pages | `src/content/docs/ysws/` |
| Guides in other languages, as `<guide>.<locale>.md` | `src/content/translations/` |
| Policies and newsletters from the old sites, at their old addresses | `src/content/pages/` |
| These docs | `src/content/docs/docs/` |
| Guide fields and the rules the build enforces | `src/lib/content.ts`, `src/lib/guides.ts` |
| The pages: home, guides, programs, docs, the 404 | `src/app/` |
| Topic names, order, descriptions and colors | `src/lib/topics.ts` |
| The home page: topic tabs and the Section, Program, Language, Level, Time and Sort filters | `src/components/library/` |
| Subcategories inside a topic (like "Raspberry Pi" under Hardware) and the rules that file a guide into one | `src/lib/sections.ts`, `src/lib/categories.ts` |
| The sidebar's topic and section links, and the grid icon that opens one as tiles | `src/lib/sidebar.ts`, `src/components/Sidebar.tsx` |
| The header search | `src/components/Search.tsx`, `src/lib/library.ts` |
| Markdown to HTML: callouts, headings, code blocks | `src/lib/markdown.ts`, `src/lib/code-blocks.mjs` |
| Links that turn into videos, slides, PDFs and 3D models | `src/lib/embeds.ts`, `src/scripts/media.ts` |
| The player for a workshop's slides, PDF and video | `src/components/Presenter.tsx` |
| Smaller copies of pictures on our CDN, and how big each picture is | `src/lib/images.ts`, `src/content/picture-sizes.json` |
| Tickable checklists | `src/scripts/checklist.ts` |
| Header, page title and theme switch | `src/components/Shell.tsx`, `PageHead.tsx` and `ThemeMenu.tsx` beside it |
| Redirects, headers and picture settings | `next.config.ts` |
| Old guide addresses and where they go now | `src/lib/redirects.mjs` |
| Addresses on workshops.hackclub.com and jams.hackclub.com and where they go now | `src/lib/old-addresses.mjs` |
| The sidebar on these docs pages | `src/lib/docs-nav.ts` |
| Styles and motion | `src/styles/` |
| Icons, program artwork and downloads | `public/` |
| The drawn covers for guides with no picture, and the share pictures that show when someone pastes a page link in chat | `src/app/covers/`, `src/app/og/`, `src/lib/covers.ts`, `src/lib/og.ts` |
| Guide and program records for the API | `src/lib/api.ts` |
| API routes | `src/app/api/` |
| The OpenAPI document | `src/lib/openapi.ts` |
| Guide templates | `.github/templates/` |
| Checks and automatic jobs | `.github/workflows/`, `scripts/`, `tests/` |
| Finished examples that guides link to as live demos | `examples/`, built into `public/demos/` |

`src/lib/content.ts` reads everything under `src/content/docs/`, and it's the only file that knows the text lives there. (`src/lib/pages.ts` does the same for translations, policies and newsletters.) Guides, programs and these docs all come out of it, and the first part of a page's ID says which kind it is: `guides/`, `ysws/` or `docs/`.

## How a guide gets onto the site

Add `src/content/docs/guides/my-guide.md` and the guide shows up in five places, without you touching any other file.

The home page lists it, because `src/app/(library)/page.tsx` calls `getGuides()` in `src/lib/guides.ts`, and that function loads every page whose ID starts with `guides/`. The header search lists it, because `/library.json`, the list the search reads, comes from the same function. The API lists it, because `src/lib/api.ts` builds its catalog from the same pages. The sidebar lists it, because `src/lib/sidebar.ts` files each guide under its first topic with `src/lib/sections.ts`. And it gets a page of its own, because `src/app/(library)/guides/[slug]/page.tsx` makes one for every guide file.

A guide whose address is in `src/lib/redirects.mjs` is left out of all five on purpose, so a card never opens a different guide from the one it names. That's why the repository has more guide files than the API has guides.

## How a topic gets wired

A topic exists as soon as a guide uses it. Write `topics: ["Music"]` and a Music topic appears in the API, the sidebar and the home page tabs, with no other change. So why does `src/lib/topics.ts` exist? It adds three things for the topics it lists: their order, a one-line description and a color. A topic that isn't listed still works. It comes after the listed ones, in gray, with no description.

The script that starts a new guide reads topic names from that same file, so a topic only shows up in the script's list once it's in `topicOrder`.

Two more places know about topics by name: the tab icons on the home page, in `topicIcons` in `src/components/library/GuideLibrary.tsx`, and the colors and icons of the drawn guide pictures, in `src/lib/covers.ts`. A topic with no icon gets a book.

The subcategories inside each topic (Raspberry Pi under Hardware, Linux under Terminal) are in `src/lib/categories.ts`.

How a big topic splits into sections is a different job, and [Home page filters](/docs/website/home-page-filters/#sections-and-categories) covers it.

## How a program gets wired

A program is one page in `src/content/docs/ysws/`, and its file name is its slug. A guide joins it with `ysws: <slug>` in the front matter. After that, the sidebar, the badges on guides, the home page's Program filter and the API all read from that one page. [Programs](/docs/website/programs/) has the fields.

## What this doesn't cover

This isn't a tour of the styles. `src/styles/index.css` lists the files in order. The ones in `base/` come from [Starlight](https://starlight.astro.build), the docs theme the site started from, `hackclub.css` puts Hack Club's colors and fonts on top, and each part of the page has a file named after it. Some are long, and the best way into them is to search for the class you see in your browser's inspector.
