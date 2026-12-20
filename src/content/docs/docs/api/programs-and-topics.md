---
title: Programs, topics and search
description: The program, topic and search index records in the guides API.
---

## Programs

Every program in `programs.json`, `programs/{slug}.json` and `programs/status/{status}.json` has these fields:

| Field | Meaning |
| --- | --- |
| `slug`, `name`, `description` | Who the program is: its short name for addresses, its display name and a one-line summary. |
| `status` | `running`, `upcoming` or `ended`. |
| `url` | The program's page on this site. |
| `site` | The program's own website, or `null`. |
| `icon`, `logo` | Full image addresses, or `null` when the program has none. Most are on this site, but some point at the program's own repository. |
| `art` | Who made the artwork, or `null`. |
| `color` | The program's accent color as a hex code. |
| `submit` | Where to submit a project, or `null`. |
| `help` | `{ channel, url }`, the program's Slack help channel and a link to it, or `null`. |
| `guideCount` | How many guides belong to the program. |
| `guideSlugs` | Their slugs, to look up in `guides.json`. |

How do you get a program's guides? You can look each `guideSlugs` entry up in `guides.json`, as [this example](/docs/api/examples/#load-one-program-and-its-guides) does. Or fetch [`/api/v1/guides/by-program/{slug}.json`](/docs/api/endpoints/#the-guides-of-one-program-or-topic) and get the full records in one request. A running program can still have `guideCount: 0`. Advent is one right now, because its guides live on its own site.

## Topics

Every topic in `topics.json` and `topics/{slug}.json` has `slug`, `name`, `description`, `url`, `guideCount` and `guideSlugs`. The `url` is the home page with that topic picked, such as `https://guides.dino.icu/?topic=Hardware`.

Not every topic has a description. One that isn't in the site's own topic list, like APIs or Writing, comes back with an empty string.

## Search index

`search-index.json` is made for search boxes. Each guide in it has `slug`, `title`, `description`, `url`, `external`, `topics`, `languages`, `tags`, `difficulty`, `time`, `minutes`, `ysws` and `program`, and `program` is cut down to `{ slug, name }` or `null`. Authors, credits, images and dates are left out, which is why the file is so much smaller than `guides.json`.

To build a search with it, split what the person typed into words and keep a guide when every word appears in its `title`, `description`, `topics`, `languages`, `tags` or program name. The [examples](/docs/api/examples/#search-with-the-index) show it in a few lines. It's a plain text match, so it won't forgive a typo.
