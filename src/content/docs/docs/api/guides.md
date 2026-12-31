---
title: What a guide looks like
description: Every field of a guide in the guides API, with an example.
---

You've downloaded `guides.json` and you're staring at a wall of braces. What's in one guide, and which parts can you count on? This page takes one real record apart, then goes through the fields that catch people out. For a quick lookup table, [Fields at a glance](/docs/api/field-reference/) has one.

## An example

This is a real record, from [`/api/v1/guides/atari-breakout.json`](/api/v1/guides/atari-breakout.json). Open the live file to see how it looks today.

```json
{
  "slug": "guides/atari-breakout",
  "title": "Atari Breakout",
  "description": "Build the classic Atari Breakout game using p5.js.",
  "type": "workshop",
  "url": "https://workshops.hackclub.com/guides/atari-breakout/",
  "external": null,
  "authors": [{ "name": "shayanhalder", "github": "shayanhalder" }],
  "credits": [],
  "topics": ["Games", "Web"],
  "languages": ["JavaScript", "HTML"],
  "tags": [],
  "difficulty": "intermediate",
  "time": "1.5 hours",
  "minutes": 90,
  "ysws": null,
  "program": null,
  "source": "https://workshops.hackclub.com/atari_breakout/",
  "license": "CC BY-SA 4.0",
  "lastChecked": "2026-12-30",
  "unverified": false,
  "outdated": false,
  "thumbnail": "https://cdn.hackclub.com/01a28fe7-e862-72bd-acee-417cb1a40dc4/0atari_breakout_workshop_cover_image.png",
  "cover": "https://cdn.hackclub.com/01a28fe7-e862-72bd-acee-417cb1a40dc4/0atari_breakout_workshop_cover_image.png",
  "slides": null,
  "slidesSource": null,
  "slidesPdf": null,
  "notes": null,
  "poster": null,
  "video": null,
  "parts": [],
  "translations": [],
  "buildNext": [],
  "finish": true
}
```

## Fields

Every guide in `guides.json`, `catalog.json`, `guides/{slug}.json` and the `by-program` and `by-topic` lists has these fields. Where a type says "or null", check the value before you use it.

| Field | Type | Meaning |
| --- | --- | --- |
| `slug` | string | The page ID, such as `guides/atari-breakout`. For the single-guide address, drop the `guides/`. |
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
| `license` | string or null | The licence the source states, such as `"CC BY-SA 4.0"` or `"MIT"`. A source with no open licence says `"none"`. |
| `lastChecked` | string or null | The date, as `YYYY-MM-DD`, when someone last checked that the guide works. |
| `unverified` | boolean | `true` when there's no `lastChecked`. |
| `outdated` | boolean | `true` when `lastChecked` is more than a year old. An unverified guide isn't marked outdated. |
| `thumbnail` | string or null | The guide's own picture, as a full address, when it has one. |
| `cover` | string | A picture to show for the guide: its `thumbnail`, or a drawing made for its topic when it has none. Always set. |
| `slides` | string or null | A link to the slides people present. |
| `slidesSource` | string or null | The same slides where they can be copied and edited. |
| `slidesPdf` | string or null | The slides as a PDF. |
| `notes` | string or null | Speaker notes or a sheet to hand out. |
| `poster` | string or null | A poster to hang up before the workshop. |
| `video` | string or null | A link to a video of the guide. |
| `parts` | array | For a workshop in parts: one entry per part, with its number in `part` and the same six fields as above. Empty for every other guide. |
| `translations` | array | The guide in other languages. Each has a `locale`, such as `pt-br`, and a `url`. Empty when there are none. |
| `buildNext` | string array | Slugs, like `guides/dodge`, of guides the author suggests next. Empty when the author left it to the site to choose. |
| `finish` | boolean | `false` when the guide has no "You built it" card at the end. Link guides have none. |

Image addresses are full URLs, so you can use them as they are.

## A link guide

A card can also open another site, and that record looks a little different: its `type` is `link`. No guide is one today, but writers can add them, so your code should expect them:

```json
{
  "slug": "guides/example-link",
  "title": "A guide on another site",
  "type": "link",
  "url": "https://workshops.hackclub.com/guides/example-link/",
  "external": "https://example.com/guide",
  "difficulty": null,
  "time": null,
  "minutes": null,
  "finish": false
}
```

Three things to take from it. `external` is where the card really goes, so link to that and not to `url`, which is a stub page on this site. `difficulty`, `time` and `minutes` can be `null`, because a link guide doesn't have to carry them. And `finish` is `false`, since there's no "You built it" card on a guide that lives somewhere else.

## Fields that need a closer look

**`unverified` and `outdated`.** `unverified: true` is the normal state for most guides today. It only means nobody has put a `lastChecked` date on the guide. It says nothing about whether the guide works. `outdated: true` means a date exists and it's more than a year old, and it's the better signal that a guide needs a look.

**`thumbnail` and `cover`.** A guide can have a picture of its own, and most don't. When `thumbnail` is `null`, `cover` is a drawing the site makes for the guide's topic, like `https://workshops.hackclub.com/covers/shipfinity-onshape.svg`. `cover` is never empty, so use it when you need something to show.

**`buildNext`.** It lists the guides an author picked for "What to build next", with `guides/` added to each name. Most guides leave it to the site. The site's own suggestions on a guide's page aren't in the API, so an empty `buildNext` doesn't mean the page has no suggestions.

**`finish`.** It's `true` for guides that end with a "You built it" card, and `false` for reference pages, tips and link guides. It's a good hint that a guide isn't a project to make. Nearly half of the guides have it set to `false`.

**`minutes` and `time`.** They can disagree. `time` is the writer's words, so it can say something the site can't turn into a number, like `"a weekend"`. Then `minutes` is `null` and `time` isn't. Sort and filter on `minutes`, and show `time` to people.

**`topics`.** The first one is the main one, and the guide's place in the sidebar is under it. A guide with two topics shows up in both topics' lists.

## What this doesn't cover

The record describes a guide. It doesn't hold the guide's text, its steps or its pictures, apart from the cover. For those, send people to `url`. And it can't tell you whether a guide is good, only the things its writer and the site have filled in.
