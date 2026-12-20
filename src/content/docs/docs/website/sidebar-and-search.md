---
title: Sidebar and search
description: How the sidebar is built from the guides, how the docs get their own sidebar, and how the header search finds things.
---

You add a guide and it's in the sidebar by the time you reload. You add a docs page, and it isn't. Why the difference? Because the two sidebars are built in different ways, and this page covers both, plus the search bar in the header.

## The main sidebar

The sidebar you see on the home page and on guides is made in `astro.config.mjs`. When the config loads, it reads the front matter of every file in `src/content/docs/guides/` and `src/content/docs/ysws/`, drops the guides that have a redirect, and builds the groups from what it finds:

1. **Topics.** One folded group per topic, in the order of `src/lib/topics.ts`. A big topic has sections inside it, from `src/lib/sections.ts`. A flat topic lists its guides directly.
2. **GitHub.** The Git and GitHub guides, which come out of their topics.
3. **YSWS programs.** Running and upcoming programs in an open group, and ended ones in a folded group under it. The YSWS programs group itself starts folded. Each program shows its icon, and each guide made for a program shows that icon too.
4. **Docs for guides.** A single button to `/docs/`.

So a new guide or program needs no change here. It appears because the file exists. The reading is simple, though. The config looks at a guide's first topic and at single-line fields, which is why a sidebar entry can differ from the home page when a guide's front matter is unusual.

### Long lists

Nobody wants to scroll a sidebar with 100 entries. Two things keep lists short.

In the config, a section with more than 9 guides shows its first 8 and a red link, "More ... guides (N) →", that opens the home page filtered to that section. The numbers are `SHOW_MORE_AT` and `SHOW_FIRST`.

In `src/overrides/Sidebar.astro`, a script shortens any other list of guides to its first 5, plus the page you're on, and adds a "Show all N guides" link. It skips lists that hold sub-groups, and it skips "Other", since that's what's left over and has nowhere to link to.

### What Sidebar.astro adds

`Sidebar.astro` wraps Starlight's own sidebar and adds a few things on top:

- The logo, on wide screens.
- A small grid icon beside each topic and section while it's open. It opens that topic or section as tiles on the home page.
- A fix for the current link. Starlight matches the current page by path only, so a link like "Beginner guides" (`/?level=beginner&sort=short`) would never light up. The script compares the path and the query.
- On a phone, opening a topic folds the one that was open, so the menu stays about a screen long.

The topic counts in "Show all N guides" come from the same data the home page uses, so the two numbers agree.

## The docs sidebar

The pages under `/docs/`, which is what you're reading, have their own sidebar, so the guide library's sidebar stays about guides. `Sidebar.astro` checks the path. When it starts with `/docs`, it swaps Starlight's sidebar data for the groups in `src/lib/docs-nav.ts` and adds a "Back to the guides" link.

That list is written by hand. So a new page under `src/content/docs/docs/` is on the site as soon as you save it, and it works if someone has the address, but it isn't in the menu until you add it to `docs-nav.ts`. Each item is a `label` and an `href` with a trailing slash:

```ts
{ label: 'Run it on your computer', href: '/docs/website/run-it-locally/' },
```

Add it to the group where readers would look for it, or start a new group. Everything is open, so keep a group to a handful of items. And check the page by clicking through to it from the menu, because a typo in an `href` only shows up there.

## Search

The search bar in the header is `src/overrides/Search.astro`. It replaces Starlight's own search box. It does two jobs in one box. First it lists the guides and programs whose name, topic, language or tags match. Then, under that, it lists guides that mention your words inside their text.

### Names first

At build time the page gets a small block of JSON with every guide's title, description, link, topics, languages, tags and program, plus the programs and topics. Typing runs entirely in the browser against that block, so results appear as you type.

Every word you type has to match the start of a word in the guide. A guide ranks better the nearer the match is to its title: a word in the title first, then a topic, language, tag or program, then the description. Results are added up across your words, and ties go to the title. Up to 7 guides show, and when there are more, a "See all N matching guides" link opens the home page with your words in `q`, which finds the same N. Up to 3 programs show under them.

With nothing typed, the bar offers beginner guides, the full list and a chip for each topic.

### Then the text

Under the names, a part called "Inside guides" shows up to 5 guides that mention the words in their body, with the matching words highlighted. It comes from Pagefind, the index Starlight builds for the site. The bar loads `/pagefind/pagefind.js` the first time you open it and skips any guide already listed above.

Pagefind builds its index when you run `npm run build`. It doesn't exist while `npm run dev` is running, so the bar quietly leaves that part out. To see it, build the site and run `npm run preview`.

A page can opt out of the index with `pagefind: false` in its front matter. The home page and every program page do. These docs don't, so a search for a word from this page can find this page.

### The keyboard

Ctrl K (Cmd K on a Mac) or `/` from anywhere puts you in the bar. Arrows move, Enter opens the highlighted row, and Escape clears the box and closes it.

## What this doesn't cover

The search doesn't forgive typos. `ardiuno` finds nothing. It only searches pages, so it won't look inside the JSON API. And the docs sidebar doesn't build itself. That's a known gap, since forgetting to add a page to `docs-nav.ts` is easy to do.
