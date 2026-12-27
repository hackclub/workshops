---
title: Home page filters
description: How the home page's tabs and filters work, what goes in the address, and how big topics are split into sections.
---

Someone sends you a link to `/?topic=Hardware&section=PCB%20design&level=beginner`, and the home page opens already filtered. How does that work, and where would you change it? Every choice on the home page goes into the address, and the page reads the address when it loads. That's the whole trick.

The code is `src/components/library/GuideLibrary.tsx`. The page itself arrives with the first 24 guides, so it shows right away, and the browser fetches the rest from `/library.json` when a filter or the search needs them.

## The tabs and the bar

At the top there's a row of topic tabs, each with its guide count, and under it a Filters bar. The tabs are every topic that's some guide's main topic, in the order of `src/lib/topics.ts`.

The bar has up to six dropdowns:

| Dropdown | When it shows | What it filters |
| --- | --- | --- |
| Section | After you pick a topic that's split into sections | The topic's subcategories, such as "Raspberry Pi" or "Linux" |
| Program | Always on the home page | A YSWS program. Running programs come first, then coming soon, then ended. A program with no guides is left out. |
| Language | When at least one language has two or more guides in the topic | A guide's main language. Only languages with at least two guides in the topic are offered. |
| Level | Always | `beginner`, `intermediate` or `advanced` |
| Time | Always | One of four time bands |
| Sort | Always | The order of the list |

On a phone the bar folds behind one Filters button, and the dropdowns open in a sheet from the bottom.

The big search box you see on a program's page isn't on the home page. The header search does that job there, and its "See all matching guides" link opens the home page with `q` filled in.

## What goes in the address

| Parameter | Values |
| --- | --- |
| `q` | Search words |
| `topic` | A topic name, such as `Hardware`. Capitals don't matter. |
| `section` | A section of that topic. The older name `category` still works. |
| `lang` | A language |
| `level` | `beginner`, `intermediate` or `advanced` |
| `time` | `tiny`, `short`, `medium` or `long` |
| `ysws` | A program's slug, such as `tty` |
| `sort` | `az`, `easy`, `short` or `new` |

The page reads the address once, when it loads, and then writes it back after every change. What if a link has a value that doesn't exist, like `level=expert`? The page ignores it and shows the list without that filter. A `ysws` that isn't in the Program dropdown is ignored too, so a link never lands on an empty list. And `sort=az` is the default, so it never appears in the address.

There's one more, `focus=search`, which puts the cursor in the search box when the page opens. Nothing on the site links to it today, but the code still understands it.

### Time bands

`time` is compared with the guide's `minutes`, which `toMinutes` in `src/lib/guides.ts` works out from the `time` text. A range counts as its lower end.

| Value | Label | Minutes |
| --- | --- | --- |
| `tiny` | Under 30 minutes | under 30 |
| `short` | 30 minutes to an hour | 30 to 59 |
| `medium` | 1 to 3 hours | 60 to 180 |
| `long` | Longer | over 180 |

A guide with no readable time has no minutes, so no band matches it. A time filter hides it.

### Sorting

`az` sorts by title. `easy` puts beginner guides first, then intermediate, then advanced, and guides with no level last. `short` sorts by `minutes`, shortest first, with guides that have no time at the end. `new` puts the most recently checked guides first and the ones with no `last_checked` date at the end.

### How typed words match

Every word you type has to match the start of a word somewhere in the guide's title, description, topics, languages, tags or program name. They can be in any order. So `ard led` finds an Arduino LED guide, but `rduino` finds nothing, because it doesn't start a word. The header search matches the same way, which is why its count and the home page's count agree.

The list shows 24 guides at a time, and a button under it adds 24 more. Any change to the filters starts the list again from the top.

## Sections and categories

A topic with a hundred guides is too long to scroll, so topics are split into subcategories, the sections you see in the sidebar and the Section dropdown. The sidebar, the dropdown and each guide's breadcrumb all use `src/lib/sections.ts`, so a guide sits in the same place everywhere.

A guide picks its subcategory with `category` in its front matter, like `category: "Raspberry Pi"`. That always wins. A guide without one is placed by the rules in `src/lib/categories.ts`: each topic has a list of subcategories, each with a pattern, the patterns are tried from the top, and the first one that matches the title wins. If no title matches, the description gets a turn. A guide that matches nothing lands in the topic's leftover subcategory, such as "Web apps" or "Projects".

Inside a subcategory, guides with an `order` come first, in that order, so a series reads part 1, part 2, part 3. The rest follow, easiest first. Picking a section on the home page keeps the same order.

Two numbers at the top of `sections.ts` decide when a split happens:

| Constant | Value | What it means |
| --- | --- | --- |
| `SPLIT_AT` | 8 | A topic with more guides than this gets subcategories. A smaller one stays a flat list, unless one of its guides names a `category`. |
| `MIN_CATEGORY` | 3 | A subcategory the rules found with fewer guides than this folds into the leftovers. A subcategory a guide names itself always shows. A topic can set its own `minCategory` in `categories.ts`; Games uses 2. |

One special case: guides listed in `GITHUB_GUIDES` in `sections.ts` come out of their topic and into a "Git and GitHub" group, which is its own group in the sidebar and a section of their topic on the home page.

### Change or add a subcategory

To move one guide, set its `category`. To add a subcategory to a topic, open `categories.ts`, find the topic's set, and put the new name in its `order` (the order readers see). Give it a rule too if new guides should land there without naming it.

Then check the result with `bun run dev`.

## What this doesn't cover

Matching is by words in a title, not by meaning, so a guide with no `category` can land in the wrong place. When that happens, give it a `category`. Nothing here is learned or guessed by a program. It's all patterns you can read.
