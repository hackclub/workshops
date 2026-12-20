---
title: What a guide looks like
description: Every field of a guide in the guides API, with an example.
---

## An example

This is a real record, from [`/api/v1/guides/javascript-snake.json`](/api/v1/guides/javascript-snake.json). Open the live file to see how it looks today.

```json
{
  "slug": "guides/javascript-snake",
  "title": "JavaScript Snake",
  "description": "A snake game made with HTML, CSS, and JavaScript!",
  "type": "workshop",
  "url": "https://guides.dino.icu/guides/javascript-snake/",
  "external": null,
  "authors": [{ "name": "GurshanBrar", "github": "GurshanBrar" }],
  "credits": [],
  "topics": ["Games", "Web"],
  "languages": ["JavaScript", "HTML", "CSS"],
  "tags": [],
  "difficulty": "beginner",
  "time": "2 hours",
  "minutes": 120,
  "ysws": null,
  "program": null,
  "source": "https://workshops.hackclub.com/javascript_snake/",
  "license": "CC BY-SA 4.0",
  "lastChecked": null,
  "unverified": true,
  "outdated": false,
  "thumbnail": "https://cdn.hackclub.com/01a28fec-4841-72c5-83f1-9bb71dcbc668/0javascript_snake_cover.png",
  "cover": "https://cdn.hackclub.com/01a28fec-4841-72c5-83f1-9bb71dcbc668/0javascript_snake_cover.png",
  "slides": null,
  "video": null,
  "buildNext": [],
  "finish": true
}
```

## Fields

Every guide in `guides.json`, `catalog.json`, `guides/{slug}.json` and the `by-program` and `by-topic` lists has these fields. Where a type says "or null", check the value before you use it.

| Field | Type | Meaning |
| --- | --- | --- |
| `slug` | string | The page ID, such as `guides/javascript-snake`. For the single-guide address, drop the `guides/`. |
| `title` | string | The title shown on the site. |
| `description` | string | A one-line summary. It can be an empty string. |
| `type` | string | `guide`, `workshop`, `jam`, `batch` or `link`. Everything except `link` is a normal guide page. |
| `url` | string | The guide's page on this site. |
| `external` | string or null | For `type: "link"`, the address the card opens. `null` for every other type. |
| `authors` | array | One entry per author, each with a `name` and, when the author has one, a `github` username. A guide that names no author is credited to Hack Club. |
| `credits` | array | Other contributions. Each has `name`, `for` (what the person did) and, if there is one, a `url`. Empty when there are none. |
| `topics` | string array | The topics the guide belongs to, main one first, such as `["Web", "Games"]`. |
| `languages` | string array | The languages and tools used, such as `["Python"]`. |
| `tags` | string array | Extra search words from the guide's front matter. |
| `difficulty` | string or null | `beginner`, `intermediate` or `advanced`. `null` when the guide doesn't say, which only happens for link guides. |
| `time` | string or null | The author's own wording, such as `"2 hours"`. |
| `minutes` | number or null | `time` as a number of minutes. A range like `"2-3 hours"` gives its lower end. `null` when `time` is missing or can't be read. |
| `ysws` | string or null | The slug of the program the guide belongs to, such as `embassy`. |
| `program` | object or null | A short program record: `slug`, `name`, `status`, `url`, `site`, `icon`, `logo`, `art` and `color`. [Programs, topics and search](/docs/api/programs-and-topics/) explains them. |
| `source` | string or null | Where the guide first appeared, when it was moved here. |
| `license` | string or null | The licence the source states, such as `"CC BY-SA 4.0"`, `"MIT"` or `"No license in the source repo"`. |
| `lastChecked` | string or null | The date, as `YYYY-MM-DD`, when someone last checked that the guide works. |
| `unverified` | boolean | `true` when there's no `lastChecked`. |
| `outdated` | boolean | `true` when `lastChecked` is more than a year old. An unverified guide isn't marked outdated. |
| `thumbnail` | string or null | The guide's own picture, as a full address, when it has one. |
| `cover` | string | A picture to show for the guide: its `thumbnail`, or a drawing made for its topic when it has none. Always set. |
| `slides` | string or null | A link to slides. |
| `video` | string or null | A link to a video of the guide. |
| `buildNext` | string array | Slugs, like `guides/blink`, of guides the author suggests next. Empty when the author left it to the site to choose. |
| `finish` | boolean | `false` when the guide has no "You built it" card at the end. Link guides have none. |

Image addresses are full URLs, so you can use them as they are.

One thing to watch: `unverified` is `true` for most guides today. That's about a missing date, so it says nothing about whether the guide works.
