---
title: What a guide looks like
description: Every field of a guide in the guides API, with an example.
---

## An example first

This is a shortened guide, so you can see the shape before the details:

```json
{
  "slug": "guides/javascript-snake",
  "title": "JavaScript Snake",
  "type": "workshop",
  "url": "https://guides.dino.icu/guides/javascript-snake/",
  "topics": ["Games"],
  "languages": ["JavaScript"],
  "difficulty": "beginner",
  "time": "45 minutes",
  "minutes": 45,
  "ysws": null,
  "program": null,
  "lastChecked": null,
  "unverified": true,
  "outdated": false,
  "buildNext": [],
  "finish": true
}
```

The values are only an example: open [the live file](/api/v1/guides/javascript-snake.json) to see the real record.

## Every field

Every guide in `guides.json`, `catalog.json` and `guides/{slug}.json` has these fields. Fields marked "or null" can be empty, so check them before you use them.

| Field | Type | Meaning |
| --- | --- | --- |
| `slug` | string | The page ID, such as `guides/javascript-snake`. Use it for the single-guide endpoint, after removing the `guides/` prefix. |
| `title` | string | The title shown on the site. |
| `description` | string | A one-sentence summary. May be empty. |
| `type` | string | `guide`, `workshop`, `jam`, `batch` or `link`. |
| `url` | string | The guide's page on this site. |
| `external` | string or null | For `type: "link"`, the address the guide sends people to. Otherwise `null`. |
| `authors` | array | Each author has a `name`, and a `github` username when the author has one. `github` is left out otherwise. |
| `credits` | array | Other contributions. Each has `name`, `for` (what the person contributed) and, when there is one, a `url`. Empty when there are none. |
| `topics` | string array | The topics the guide belongs to, such as `["Web", "Games"]`. |
| `languages` | string array | The programming and markup languages used, such as `["Python"]`. |
| `tags` | string array | Free-text tags from the guide's front matter. |
| `difficulty` | string or null | `beginner`, `intermediate`, `advanced`, or `null` when the guide does not say. |
| `time` | string or null | The author's time estimate, such as `"2 hours"`. |
| `minutes` | number or null | `time` as a number of minutes. `null` when `time` cannot be read. |
| `ysws` | string or null | The program slug, such as `advent`, when the guide belongs to one. |
| `program` | object or null | A compact program record: `slug`, `name`, `status`, `url`, `site`, `icon`, `logo`, `art` and `color`. See [Programs, topics and search](/docs/api/programs-and-topics/) for what each one means. |
| `source` | string or null | Where the guide was first written, when it was imported. |
| `license` | string or null | The license the source states, such as `"No license in the source repo"`. |
| `lastChecked` | string or null | The date (`YYYY-MM-DD`) the guide was last reviewed. |
| `unverified` | boolean | `true` when there is no review date. |
| `outdated` | boolean | `true` when the review date is more than one year old. An unverified guide is not marked outdated. |
| `thumbnail` | string or null | An image address, when the guide has its own picture. |
| `cover` | string | The guide's picture, or a generated one when it has none. Always set. |
| `slides` | string or null | A link to slides for a workshop. |
| `video` | string or null | A link to a recording of the workshop. |
| `buildNext` | string array | Slugs of the guides the author suggests reading next. |
| `finish` | boolean | `false` when the guide has no "You built it" card at the end. |

Image addresses are absolute URLs, so you can use them directly.
