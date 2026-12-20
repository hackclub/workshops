---
title: What you can get
description: Every address in the guides API and what each one returns.
---

Every address starts with `https://guides.dino.icu`. [`/api/v1/index.json`](/api/v1/index.json) lists all of them, so a program can find them without being told.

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
  "apiVersion": "1.0.0",
  "generatedAt": "2026-12-20T11:49:12.609Z",
  "count": 457,
  "guides": [ ... ]
}
```

`count` is the length of the array, and `generatedAt` is when the site was built. These numbers will be different when you look, since guides get added.

`stats.json` has no array. It's the same wrapper without `count`, with the counts sitting beside `apiVersion`:

```json
{
  "apiVersion": "1.0.0",
  "generatedAt": "2026-12-20T11:49:12.609Z",
  "guideCount": 457,
  "programCount": 55,
  "topicCount": 14,
  "linkCount": 4,
  "unverifiedGuideCount": 372,
  "outdatedGuideCount": 0,
  "byType": { "guide": 301, "workshop": 127, "jam": 18, "link": 4, "batch": 7 },
  "byDifficulty": { "beginner": 312, "intermediate": 120, "advanced": 21 },
  "byProgramStatus": { "running": 27, "ended": 25, "upcoming": 3 }
}
```

`catalog.json` has `apiVersion`, `generatedAt`, then `stats` (the same counts), `guides`, `programs` and `topics`. It leaves out the search index.

## One item

Put an item's slug in the address to get only that item. The record comes back by itself, with no wrapper.

| Address | Example |
| --- | --- |
| `/api/v1/guides/{slug}.json` | [`/api/v1/guides/javascript-snake.json`](/api/v1/guides/javascript-snake.json) |
| `/api/v1/programs/{slug}.json` | [`/api/v1/programs/embassy.json`](/api/v1/programs/embassy.json) |
| `/api/v1/topics/{slug}.json` | [`/api/v1/topics/hardware.json`](/api/v1/topics/hardware.json) |

A guide's `slug` in the lists looks like `guides/javascript-snake`. Leave off the `guides/` when you use it in the address. A topic's slug is its name in lower case, so `Hardware` is `hardware` and `CAD` is `cad`.

## The guides of one program or topic

Say you only want the Embassy guides. You could filter `guides.json` yourself, but these return the full guide records for one program or topic in a single request.

| Address | Example |
| --- | --- |
| `/api/v1/guides/by-program/{slug}.json` | [`/api/v1/guides/by-program/embassy.json`](/api/v1/guides/by-program/embassy.json) |
| `/api/v1/guides/by-topic/{slug}.json` | [`/api/v1/guides/by-topic/hardware.json`](/api/v1/guides/by-topic/hardware.json) |

Both are wrapped like the other lists, with `apiVersion`, `generatedAt`, `count` and a `guides` array. A program with no guides gives `count: 0` and an empty array. A slug that doesn't exist gives a 404.

## Which one to use

For showing or filtering guides, use `guides.json`. For a search box, use `search-index.json`, because it loads faster. For one guide's page in your app, use `guides/{slug}.json`. And for a dashboard with several lists, use `catalog.json`, which is one download instead of three.

## Older addresses

`/api/guides.json`, `/api/programs.json` and `/api/topics.json` are from before version 1, and they stay for apps that already use them. They have fewer fields and no `apiVersion` or `generatedAt`. A guide's `program` is only the program's name, and a program or topic has a `guides` count in place of `guideCount` and `guideSlugs`. New code should use `/api/v1/`.
