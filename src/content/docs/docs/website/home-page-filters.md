---
title: Home page filters
description: How the home page's tabs and filters work, what goes in the address, and how big topics are split into sections.
---

Someone sends you a link to `/?topic=Hardware&section=PCB%20design&level=beginner`, and the home page opens already filtered. How does that work, and where would you change it? Every choice on the home page goes into the address, and the page reads the address when it loads. That's the whole trick.

The code is `src/components/GuideLibrary.svelte`, a Svelte component that `Library.astro` fills with every guide at build time.

## The tabs and the bar

At the top there's a row of topic tabs, each with its guide count, and under it a Filters bar. The tabs are every topic that's some guide's main topic, in the order of `src/lib/topics.ts`, minus the few listed in `hiddenTabs` in the component. A topic with no tab can still be searched and still has a sidebar group.

The bar has up to six dropdowns:

| Dropdown | When it shows | What it filters |
| --- | --- | --- |
| Section | After you pick a topic that's split into sections | The topic's sections, such as "PCB design" or "Python" |
| Program | Always on the home page | A YSWS program. Running programs come first, then coming soon, then ended. A program with no guides is left out. |
| Language | When the topic isn't split by language | A guide's main language. Only languages with at least two guides in the topic are offered. |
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
| `lang` | A language. In a topic split by language, it picks that language's section. |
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

A topic with a hundred guides is too long to scroll, so big topics are split into sections. The sidebar, the Section dropdown and each guide's breadcrumb all use `src/lib/sections.ts`, so a guide sits in the same place everywhere. Four numbers at the top of that file decide when a split happens:

| Constant | Value | What it means |
| --- | --- | --- |
| `SPLIT_AT` | 12 | A topic with more guides than this gets sections. A smaller one stays a flat list. |
| `MIN_LANGUAGE` | 4 | A language with fewer guides than this goes under "Other". |
| `CATEGORY_AT` | 15 | A list longer than this can be split into categories. |
| `MIN_CATEGORY` | 3 | A category with fewer guides than this folds into the rest. |

How a topic is split depends on the topic. Web, Hardware and CAD are split by what a guide is about (the code marks them `categoriesOnly`). The rules for that are in `src/lib/categories.ts`: each category has a pattern, the patterns are tried from the top, and the first one that matches the title wins. If no title matches, the description gets a turn. A guide that matches nothing lands in the topic's leftover category, such as "Web apps and tools" or "Hardware projects".

Every other topic is split by the guide's main language. That's the first language in `languages` that isn't HTML or CSS, and `js` and `ts` count as JavaScript and TypeScript. If no language reaches four guides, the topic falls back to categories. When a topic is split by language, the Section dropdown is labelled Language and takes the place of the separate Language filter.

Two special cases. Guides listed in `GITHUB_GUIDES` in `sections.ts` come out of their topic and into a "Git and GitHub" group, which is its own group in the sidebar and a section of their topic on the home page. And the Crescent program gives each challenge its own guide, so a title like "The Arcade card" goes into a "Crescent cards" category.

### Change or add a category

Open `categories.ts` and find the topic's set. Say you want guides with "Docker" in the title to land under "Servers and APIs" in Web. That rule is already there, so you'd check the words in its pattern first. To add a new category, give it a rule and put its name in the set's `order`. The order is the order readers see, and it matters, since the first matching rule wins.

Then check the result with `npm run dev`. A category only appears if at least three guides land in it, and a topic only splits if at least two categories survive that, so a new rule that only matches two guides doesn't make a category yet.

## What this doesn't cover

Matching is by words in a title, not by meaning, so it gets some guides wrong. A guide called "Build a USB Hub" is filed under PCB design, which is right, and a guide that only mentions a keyboard in the middle of its description might not be filed anywhere useful. When that happens, change the guide's title or topic, or the rule. Nothing here is learned or guessed by a program. It's all patterns you can read.
