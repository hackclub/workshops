---
title: What you can get
description: Every address in the guides API and what each one returns.
---

You know the API has guides in it, but which address do you actually ask for? That depends on what you're doing, so this page lists every address, what comes back, and which one to pick.

Every address starts with `https://workshops.hackclub.com`. [`/api/v1/index.json`](/api/v1/index.json) lists all of them, so a program can find them without being told. It has the version, a link to the OpenAPI document, an `endpoints` object with each address (the ones that take a slug show a `{slug}` in it) and a `legacy` object with the older three.

## Lists

These return everything of one kind at once.

| Address | What you get |
| --- | --- |
| [`/api/v1/guides.json`](/api/v1/guides.json) | Every guide, with all its fields. |
| [`/api/v1/programs.json`](/api/v1/programs.json) | Every YSWS program. |
| [`/api/v1/topics.json`](/api/v1/topics.json) | Every topic, such as Web or Hardware. |
| [`/api/v1/search-index.json`](/api/v1/search-index.json) | Every guide, with only the fields a search box needs. Much smaller than `guides.json`. |
| [`/api/v1/catalog.json`](/api/v1/catalog.json) | The guides, programs, topics and stats in one file. |
| [`/api/v1/stats.json`](/api/v1/stats.json) | Counts of guides, programs and topics, and how they split by type, difficulty and program status. |
| [`/api/v1/programs/status/running.json`](/api/v1/programs/status/running.json) | Only the programs with one status. Swap `running` for `upcoming` or `ended`. |

A list comes wrapped like this, with the items in an array named after what they are:

```json
{
  "apiVersion": "1.1.0",
  "generatedAt": "2026-12-20T19:24:00.174Z",
  "count": 573,
  "guides": [ ... ]
}
```

`count` is the length of the array, and `generatedAt` is when the site was built. These numbers will be different when you look, since guides get added.

`stats.json` has no array. It's the same wrapper without `count`, with the counts sitting beside `apiVersion`. This is the real file from the day we wrote this:

```json
{
  "apiVersion": "1.1.0",
  "generatedAt": "2026-12-20T19:24:00.174Z",
  "guideCount": 573,
  "programCount": 68,
  "topicCount": 11,
  "linkCount": 0,
  "unverifiedGuideCount": 469,
  "outdatedGuideCount": 0,
  "byType": { "guide": 392, "workshop": 152, "jam": 22, "batch": 7 },
  "byDifficulty": { "beginner": 390, "intermediate": 146, "advanced": 37 },
  "byProgramStatus": { "running": 30, "ended": 35, "upcoming": 3 }
}
```

`byDifficulty` only counts guides that have a difficulty. A link guide doesn't need one, so when the site has link guides, `byDifficulty` adds up to less than `guideCount`. `byType` counts them under `link`.

`catalog.json` has `apiVersion`, `generatedAt`, then `stats` (the same counts), `guides`, `programs` and `topics`. It leaves out the search index.

### How big is each one?

Sizes grow as guides are added, but the order stays the same: `stats.json` is under a kilobyte, `topics.json` and `programs.json` are tens of kilobytes, `search-index.json` is about 200 KB, `guides.json` about 500 KB and `catalog.json` a little over that. [How fresh is the data](/docs/api/how-fresh-is-the-data/) has the exact numbers, and a way to download less.

## One item

Put an item's slug in the address to get only that item. The record comes back by itself, with no wrapper.

| Address | Example |
| --- | --- |
| `/api/v1/guides/{slug}.json` | [`/api/v1/guides/javascript-snake.json`](/api/v1/guides/javascript-snake.json) |
| `/api/v1/programs/{slug}.json` | [`/api/v1/programs/embassy.json`](/api/v1/programs/embassy.json) |
| `/api/v1/topics/{slug}.json` | [`/api/v1/topics/hardware.json`](/api/v1/topics/hardware.json) |

A guide's `slug` in the lists looks like `guides/javascript-snake`. Leave off the `guides/` when you use it in the address. A program's slug is the same as its `ysws` value on a guide, such as `embassy`. A topic's slug is its name in lower case, so `Hardware` is `hardware` and `CAD` is `cad`.

How do you find a slug you don't know? Open the list that has it, `guides.json` for a guide, and look for the title. Or search it in your own code, with a recipe from [Filtering and sorting recipes](/docs/api/recipes/#words-in-the-title-description-or-tags).

## The guides of one program or topic

Say you only want the Embassy guides. You could filter `guides.json` yourself, but these return the full guide records for one program or topic in a single request.

| Address | Example |
| --- | --- |
| `/api/v1/guides/by-program/{slug}.json` | [`/api/v1/guides/by-program/embassy.json`](/api/v1/guides/by-program/embassy.json) |
| `/api/v1/guides/by-topic/{slug}.json` | [`/api/v1/guides/by-topic/hardware.json`](/api/v1/guides/by-topic/hardware.json) |

Both are wrapped like the other lists, with `apiVersion`, `generatedAt`, `count` and a `guides` array. A program with no guides gives `count: 0` and an empty array, so a program like Advent, which has no guides here yet, answers with nothing in the list. A slug that doesn't exist gives a 404.

A guide with two topics turns up in both topics' lists, so the counts add up to more than the number of guides.

## Which one to use

For showing or filtering guides, use `guides.json`. For a search box, use `search-index.json`, because it loads faster. For one guide's page in your app, use `guides/{slug}.json`. For a dashboard with several lists, use `catalog.json`, which is one download instead of three. And to check whether anything has changed before you download a big file, ask `stats.json`.

## Older addresses

`/api/guides.json`, `/api/programs.json` and `/api/topics.json` are from before version 1, and they stay for apps that already use them. They have fewer fields and no `apiVersion` or `generatedAt`. A guide's `program` is only the program's name, and a program or topic has a `guides` count in place of `guideCount` and `guideSlugs`. New code should use `/api/v1/`.

## What this doesn't cover

It doesn't list query strings like `?topic=web`, because there aren't any. The files are fixed, and an address with a query on the end gives you the same file. And it can't give you a guide's text. The API describes guides, and the writing itself is on the guide's page, at the `url` in its record.
