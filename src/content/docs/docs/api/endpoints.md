---
title: What you can get
description: Every address in the guides API and what each one returns.
---

All addresses start with `https://guides.dino.icu`. [`/api/v1/index.json`](/api/v1/index.json) lists them all, so a program can find them by itself.

## Lists

These give you everything of one kind at once.

| Address | What you get |
| --- | --- |
| [`/api/v1/guides.json`](/api/v1/guides.json) | Every guide, with all its details. |
| [`/api/v1/programs.json`](/api/v1/programs.json) | Every YSWS program. |
| [`/api/v1/topics.json`](/api/v1/topics.json) | Every topic, such as Web or Hardware. |
| [`/api/v1/search-index.json`](/api/v1/search-index.json) | Every guide, but only the fields a search box needs, so it's much smaller. |
| [`/api/v1/catalog.json`](/api/v1/catalog.json) | All of the above in one file, plus the stats. |
| [`/api/v1/stats.json`](/api/v1/stats.json) | Counts: guides, programs and topics, by type, difficulty and program status. |
| [`/api/v1/programs/status/running.json`](/api/v1/programs/status/running.json) | Only the programs with one status. Replace `running` with `upcoming` or `ended`. |

Each list comes wrapped like this, with the items in a named array:

```json
{
  "apiVersion": "1.0.0",
  "generatedAt": "2026-12-19T20:00:00.000Z",
  "count": 475,
  "guides": [ ... ]
}
```

`count` is how many items are in the array, and `generatedAt` is when the site was built.

## One item

Put an item's slug in the address to get just that item. These come back as the item itself, with no wrapper.

| Address | Example |
| --- | --- |
| `/api/v1/guides/{slug}.json` | [`/api/v1/guides/javascript-snake.json`](/api/v1/guides/javascript-snake.json) |
| `/api/v1/programs/{slug}.json` | [`/api/v1/programs/advent.json`](/api/v1/programs/advent.json) |
| `/api/v1/topics/{slug}.json` | [`/api/v1/topics/hardware.json`](/api/v1/topics/hardware.json) |

A guide's slug in the lists looks like `guides/javascript-snake`. Drop the `guides/` part when you use it in the address.

## Guides for one program or topic

These give you the full guide records for one program or one topic, so you don't have to filter `guides.json` yourself.

| Address | Example |
| --- | --- |
| `/api/v1/guides/by-program/{slug}.json` | [`/api/v1/guides/by-program/advent.json`](/api/v1/guides/by-program/advent.json) |
| `/api/v1/guides/by-topic/{slug}.json` | [`/api/v1/guides/by-topic/hardware.json`](/api/v1/guides/by-topic/hardware.json) |

Both come wrapped like the other lists, with `apiVersion`, `generatedAt`, `count` and a `guides` array.

## Which one should I use?

- **Showing or filtering guides:** `guides.json`.
- **A search box:** `search-index.json`, since it loads faster.
- **One guide's page in your app:** `guides/{slug}.json`.
- **A dashboard with several lists:** `catalog.json`, so it's one download instead of three.

## Older addresses

`/api/guides.json`, `/api/programs.json` and `/api/topics.json` are from before version 1 and stay for apps that already use them. They have fewer fields. New code should use `/api/v1/`.
