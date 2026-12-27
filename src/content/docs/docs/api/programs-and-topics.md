---
title: Programs, topics and search
description: The program, topic and search index records in the guides API.
---

A guide is only one of three kinds of record. Say you want to show a program's logo next to its guides, or list the topics as buttons. For that you need the other two, and the small search index that sits beside them. This page covers all three.

## Programs

A program is a YSWS ("You Ship, We Ship") program such as TTY or Embassy. Every program in `programs.json`, `programs/{slug}.json` and `programs/status/{status}.json` has these fields:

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

Here's a real one, from [`/api/v1/programs/tty.json`](/api/v1/programs/tty.json), with its guide list shortened:

```json
{
  "slug": "tty",
  "name": "TTY",
  "description": "Ship terminal apps and earn prizes in Hack Club's terminal app program.",
  "status": "running",
  "url": "https://workshops.hackclub.com/ysws/tty/",
  "site": "https://tty.hackclub.com",
  "icon": "https://workshops.hackclub.com/programs/tty/icon.png",
  "logo": "https://workshops.hackclub.com/programs/tty/logo.webp",
  "art": "Logo and icon are from the program's listing on hackclub.com/programs and its own site.",
  "color": "#ec3750",
  "submit": null,
  "help": null,
  "guideCount": 5,
  "guideSlugs": ["guides/tty-bubbletea", "guides/tty-ideas", "..."]
}
```

How do you get a program's guides? You can look each `guideSlugs` entry up in `guides.json`, as [this example](/docs/api/examples/#load-one-program-and-its-guides) does. Or fetch [`/api/v1/guides/by-program/{slug}.json`](/docs/api/endpoints/#the-guides-of-one-program-or-topic) and get the full records in one request.

### Things that look odd

A running program can still have `guideCount: 0`. Advent is one right now. A program page exists, but no guides are listed under it yet. Check the count before you show a list that might be empty.

`submit` is `null` for every program today, and `help` is `null` for most. They're there for the programs that fill them in. Don't build something that needs either one to exist.

`color` always has a value. It's the background the icon and logo sit on, so use it as their background if you show them, since a white logo on a white page disappears.

Programs come back with the running ones first, then the others by name. A program that's `ended` still has its page and its guides. [Programs](/docs/website/programs/) says how a status is chosen, for people who want to fix one.

## Topics

Every topic in `topics.json` and `topics/{slug}.json` has `slug`, `name`, `description`, `url`, `guideCount` and `guideSlugs`. The `url` is the home page with that topic picked, such as `https://workshops.hackclub.com/?topic=Hardware`. Here's one:

```json
{
  "slug": "cad",
  "name": "CAD",
  "description": "Design parts and cases, then print or cut them.",
  "url": "https://workshops.hackclub.com/?topic=CAD",
  "guideCount": 25,
  "guideSlugs": ["guides/3d-armory", "guides/bakebuild", "..."]
}
```

Not every topic has a description. One that isn't in the site's own topic list, like APIs or Writing, comes back with an empty string. Topics come in the order the home page shows them, with the unlisted ones last.

A topic is every topic any guide uses, so a topic with only one or two guides still gets an entry. The home page leaves a few small ones off its tabs, but the API doesn't. So the list can be longer than the tabs you see.

## Search index

`search-index.json` is made for search boxes. Each guide in it has `slug`, `title`, `description`, `url`, `external`, `topics`, `languages`, `tags`, `difficulty`, `time`, `minutes`, `ysws` and `program`, and `program` is cut down to `{ slug, name }` or `null`. Authors, credits, images and dates are left out, which is why the file is so much smaller than `guides.json`.

```json
{
  "slug": "guides/playground-godot-pet",
  "title": "Build a Desktop Pet in Godot",
  "description": "Make a little pet that lives on your desktop: a Godot game with no window frame and no background that walks around your screen and can be dragged.",
  "url": "https://workshops.hackclub.com/guides/playground-godot-pet/",
  "external": null,
  "topics": ["Games"],
  "languages": ["Godot"],
  "tags": [],
  "difficulty": "intermediate",
  "time": "3 hours",
  "minutes": 180,
  "ysws": "playground",
  "program": { "slug": "playground", "name": "Playground" }
}
```

To build a search with it, split what the person typed into words and keep a guide when every word appears in its `title`, `description`, `topics`, `languages`, `tags` or program name. The [examples](/docs/api/examples/#search-with-the-index) show it in a few lines, and [Build a search box](/docs/api/build-a-search-box/) makes a whole page of it. It's a plain text match, so it won't forgive a typo.

## What this doesn't cover

The site's own search is a different thing. It matches the start of words, ranks title matches first and also looks inside the text of guides, and none of that is in the index. If you want what the site's search does, you can't get it from the API. If a field you need isn't in the index, such as `thumbnail`, switch to `guides.json`.
