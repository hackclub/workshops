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
| These docs | `src/content/docs/docs/` |
| Guide fields and the rules the build enforces | `src/content.config.ts`, `src/lib/guides.ts` |
| Topic names, order, descriptions and colors | `src/lib/topics.ts` |
| The home page: topic tabs and the Section, Program, Language, Level, Time and Sort filters | `src/components/GuideLibrary.svelte`, `src/components/Dropdown.svelte` |
| Subcategories inside a topic (like "Raspberry Pi" under Hardware) and the rules that file a guide into one | `src/lib/sections.ts`, `src/lib/categories.ts` |
| The sidebar's topic and section links, and the grid icon that opens one as tiles | `src/overrides/Sidebar.astro` |
| The header search | `src/overrides/Search.astro` |
| Links that turn into videos, slides, PDFs and 3D models | `src/lib/embeds.ts`, `src/overrides/MarkdownContent.astro`, `src/scripts/media.ts` |
| Tickable checklists | `src/scripts/checklist.ts` |
| Header, page title and theme switch | `src/overrides/` |
| Starlight setup, redirects from old guide addresses, and the main sidebar's fixed links | `astro.config.mjs` |
| Old guide addresses and where they go now | `src/lib/redirects.mjs` |
| The sidebar on these docs pages | `src/lib/docs-nav.ts` |
| Styles and motion | `src/styles/` |
| Icons, program artwork and downloads | `public/` |
| The drawn covers for guides with no picture, and the share pictures that show when someone pastes a page link in chat | `src/pages/covers/`, `src/pages/og/`, `src/lib/covers.ts`, `src/lib/og.ts` |
| Guide and program records for the API | `src/lib/api.ts` |
| API routes | `src/pages/api/` |
| The OpenAPI document | `src/lib/openapi.ts` |
| Guide templates | `.github/templates/` |
| Checks and automatic jobs | `.github/workflows/`, `scripts/` |
| Finished examples that guides link to as live demos | `examples/`, built into `public/demos/` |

Everything under `src/content/docs/` is one Starlight content collection, called `docs`. Guides, programs and these docs all live in it, and the first part of a page's ID says which kind it is: `guides/`, `ysws/` or `docs/`.

## How a guide gets onto the site

Add `src/content/docs/guides/my-guide.md` and the guide shows up in five places, without you touching any other file.

The home page lists it, because `src/components/Library.astro` calls `getGuides()` in `src/lib/guides.ts`, and that function loads every page whose ID starts with `guides/`. The header search lists it, because `Search.astro` calls the same function. The API lists it, because `src/lib/api.ts` builds its catalog from the same collection. And the sidebar lists it, but by a different route.

`astro.config.mjs` builds the sidebar. It reads each guide's front matter itself, with a small text match, and files the guide under its first topic using `src/lib/sections.ts`. So the sidebar understands less than the content system does. It looks at one topic per guide, and at single fields like `topics`, `languages`, `ysws` and `type`. If a sidebar entry looks wrong and the home page looks right, start there.

A guide whose address is in `src/lib/redirects.mjs` is left out of all four on purpose, so a card never opens a different guide from the one it names. That's why the repository has more guide files than the API has guides.

## How a topic gets wired

A topic exists as soon as a guide uses it. Write `topics: ["Music"]` and a Music topic appears in the API, the sidebar and the home page tabs, with no other change. So why does `src/lib/topics.ts` exist? It adds three things for the topics it lists: their order, a one-line description and a color. A topic that isn't listed still works. It comes after the listed ones, in gray, with no description.

The script that starts a new guide reads topic names from that same file, so a topic only shows up in the script's list once it's in `topicOrder`.

Two more places know about topics by name: the tab icons on the home page, in `topicIcons` in `GuideLibrary.svelte`, and the colors and icons of the drawn guide pictures, in `src/lib/covers.ts`. A topic with no icon gets a book.

The subcategories inside each topic (Raspberry Pi under Hardware, Linux under Terminal) are in `src/lib/categories.ts`.

How a big topic splits into sections is a different job, and [Home page filters](/docs/website/home-page-filters/#sections-and-categories) covers it.

## How a program gets wired

A program is one page in `src/content/docs/ysws/`, and its file name is its slug. A guide joins it with `ysws: <slug>` in the front matter. After that, the sidebar, the badges on guides, the home page's Program filter and the API all read from that one page. [Programs](/docs/website/programs/) has the fields.

## What this doesn't cover

This isn't a tour of the styles. `src/styles/hackclub.css` maps Starlight onto Hack Club's colors and fonts, and `motion.css` holds the animations. Both are long, and the best way into them is to search for the class you see in your browser's inspector.
