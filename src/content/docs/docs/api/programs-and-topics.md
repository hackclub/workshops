---
title: Programs, topics and search
description: The program, topic and search index records in the guides API.
---

## Programs

Every program in `programs.json` and `programs/{slug}.json` has:

| Field | Meaning |
| --- | --- |
| `slug`, `name`, `description` | The program's identity and summary. |
| `status` | `running`, `upcoming` or `ended`. |
| `url` | The program's page on this site. |
| `site` | The program's own website, or `null`. |
| `icon`, `logo` | Absolute image addresses, or `null` when the program has none. |
| `art` | Attribution for the artwork, or `null`. |
| `color` | The program's accent colour as a hex code. |
| `submit` | A link to submit a project, or `null`. |
| `help` | `{ channel, url }` for the program's help channel, or `null`. |
| `guideCount` | How many guides belong to the program. |
| `guideSlugs` | The slugs of those guides, for looking them up in `guides.json`. |

To list a program's guides, look up each of its `guideSlugs` in `guides.json`. The [examples](/docs/api/examples/#load-one-program-and-its-guides) show how.

## Topics

Every topic in `topics.json` and `topics/{slug}.json` has `slug`, `name`, `description`, `url` (the home page filtered to that topic), `guideCount` and `guideSlugs`.

## Search index

`search-index.json` is built for search boxes. Each guide has `slug`, `title`, `description`, `url`, `external`, `topics`, `languages`, `tags`, `difficulty`, `time`, `minutes`, `ysws` and `program`. It leaves out the authors, credits, images and links, so it is much smaller than `guides.json`.

Use it to build a client-side search. Split the query into words and match each word against `title`, `description`, `topics`, `languages`, `tags` and the program name, the way the site search does.
