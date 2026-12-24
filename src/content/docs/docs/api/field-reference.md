---
title: Fields at a glance
description: Every field of a guide, program and topic in one table each, with its type, what it looks like when it's empty, and which front matter line it comes from.
---

You're writing the code that reads a guide, and you keep asking the same two things. Can this field be `null`? And what does it hold when a guide leaves it out? This page is a lookup table for exactly that. For the same fields with longer explanations and an example record, read [What a guide looks like](/docs/api/guides/).

The "Missing today" numbers are counts out of the 370 guides (or 55 programs) that the API had on 20 December 2026. They'll drift. They're here so you can see which fields are rare, and which are the rule.

## Guide fields

| Field | Type | When it's empty | Comes from | Missing today |
| --- | --- | --- | --- | --- |
| `slug` | string | never empty | the file name, as `guides/<name>` | none |
| `title` | string | never empty | `title` | none |
| `description` | string | `""` | `description` | none |
| `type` | string | `"guide"` | `type` | none |
| `url` | string | never empty | built from the slug | none |
| `external` | string or null | `null` | `url`, for link guides only | 366 (everything but the link guides) |
| `authors` | array | holds Hack Club | `authors`, or `author` | none (86 credit only Hack Club) |
| `credits` | array | `[]` | `credits` | 300 |
| `topics` | string array | `[]` | `topics` | none |
| `languages` | string array | `[]` | `languages` | 178 |
| `tags` | string array | `[]` | `tags` | 365 |
| `difficulty` | string or null | `null` | `difficulty` | 4 (link guides) |
| `time` | string or null | `null` | `time` | 4 (link guides) |
| `minutes` | number or null | `null` | worked out from `time` | 5 |
| `ysws` | string or null | `null` | `ysws` | 192 |
| `program` | object or null | `null` | looked up from `ysws` | 192 |
| `source` | string or null | `null` | `source` | 1 |
| `license` | string or null | `null` | `license` | 34 |
| `lastChecked` | string or null | `null` | `last_checked` | 288 |
| `unverified` | boolean | `true` when `lastChecked` is `null` | worked out | 288 are `true` |
| `outdated` | boolean | `false` | worked out from `lastChecked` | none are `true` |
| `thumbnail` | string or null | `null` | `thumbnail` | 266 |
| `cover` | string | never empty | `thumbnail`, or a drawn picture | none |
| `slides` | string or null | `null` | `slides` | 358 |
| `video` | string or null | `null` | `video` | 365 |
| `buildNext` | string array | `[]` | `build_next`, with `guides/` added | every guide has `[]` today |
| `finish` | boolean | `true`, or `false` for a link guide | `finish` | 88 are `false` |

A few things in that table need a second look.

`authors` is the one array that's never empty. A guide that names nobody gets a single author, Hack Club, with the GitHub username `hackclub`. That's the site's choice, not the writer's, so it can't tell you who really wrote a guide with no author line.

`languages` is empty for nearly half the guides, because many workshops don't name one. Don't treat an empty list as a mistake.

`minutes` is `null` for the four link guides and for one guide whose `time` is the text `"n/a"`. So `time` and `minutes` can disagree: `time` is the writer's words, and `minutes` is the number the site could read from them. A range like `"2-3 hours"` gives its lower end, 120.

`buildNext` is empty for every guide today, because writers leave "What to build next" to the site. The site still shows three suggestions on the guide's page. Those aren't in the API, so only an author's own choices would ever be in `buildNext`.

`outdated` is `false` for any guide with no date, since a guide can't be old if nobody dated it. `unverified` and `outdated` are never both `true`.

## `program` inside a guide

When it isn't `null`, it's a short record with `slug`, `name`, `status`, `url`, `site`, `icon`, `logo`, `art` and `color`. It's a copy of part of the full program record, so a guide list is enough to show a program's name and logo. It leaves out the description, the guide counts, `submit` and `help`.

## Program fields

| Field | Type | When it's empty | Missing today |
| --- | --- | --- | --- |
| `slug` | string | never empty | none |
| `name` | string | never empty | none |
| `description` | string | `""` | none |
| `status` | `running`, `upcoming` or `ended` | never empty | none |
| `url` | string | never empty | none |
| `site` | string or null | `null` | none |
| `icon` | string or null | `null` | 4 |
| `logo` | string or null | `null` | 13 |
| `art` | string or null | `null` | 2 |
| `color` | string | a color picked for it | none |
| `submit` | string or null | `null` | 55, so all of them |
| `help` | object or null | `null` | 51 |
| `guideCount` | number | `0` | 13 programs have no guides |
| `guideSlugs` | string array | `[]` | the same 13 |

`color` always has a value, even for a program whose page doesn't set one. The site picks one from Hack Club's palette by the program's name.

`submit` is `null` for every program right now. The site has a place for it, and a guide for a running program ends with a "Submit" button when one is set, but nobody has filled it in yet.

## Topic fields

| Field | Type | When it's empty |
| --- | --- | --- |
| `slug` | string | never empty. The name in lower case. |
| `name` | string | never empty |
| `description` | string | `""` for topics the site has no description for |
| `url` | string | never empty. The home page with the topic picked. |
| `guideCount` | number | at least 1 |
| `guideSlugs` | string array | never empty |

Every topic in `src/lib/topics.ts` has a description. A topic a guide uses that isn't listed there gets `""`.

## Which file has what

| File | Guide fields | Notes |
| --- | --- | --- |
| `guides.json`, `catalog.json`, `guides/{slug}.json`, `by-program` and `by-topic` | All of them | |
| `search-index.json` | `slug`, `title`, `description`, `url`, `external`, `topics`, `languages`, `tags`, `difficulty`, `time`, `minutes`, `ysws`, `program` | `program` shrinks to `{ slug, name }` or `null` |

The lists are wrapped in `apiVersion`, `generatedAt`, `count` and an array named after what's in it. The single-record files have no wrapper. [What you can get](/docs/api/endpoints/) shows both.

## What this doesn't cover

It doesn't say what the values mean in a guide's own words, like what counts as `beginner`. [Difficulty and time](/docs/write/difficulty-and-time/) has that, and it's what the writers follow. It also doesn't promise the numbers in the last column. If one of them matters to your code, read the live file and count.
