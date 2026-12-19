---
title: Front matter (the fields)
description: Every field at the top of a guide, what it's for, the values it accepts, and what the build checks.
---

The lines between the two `---` lines at the top of a file are the front matter. It's how the site knows the title, the topics, the difficulty and the time. The script writes it for you. If you make the file by hand, start from this:

```md
---
title: "Make a weather station"
description: "Read temperature with an ESP32 and show it on a web page."
type: guide
authors:
  - name: "Orpheus"
    github: "orpheus"
ysws: forge
topics: ["Hardware", "Web"]
languages: ["C++", "Arduino"]
difficulty: beginner
time: "2 hours"
last_checked: 2026-12-18
---
```

Text in quotes is safest, especially text with a colon in it. Lists go in `[ ]` on one line, or one item per line with a `-`.

## Required fields

| Field | Allowed values | Example |
| --- | --- | --- |
| `title` | Text, up to 120 characters. It also becomes the file name. | `"Make a weather station"` |
| `description` | One line about what the reader makes, up to 200 characters | `"Read temperature with an ESP32…"` |
| `authors` | A list of `name`, plus an optional `github` username that shows your picture | `- name: "Orpheus"` |
| `topics` | One or more of Web, Games, Hardware, CAD, Bots, Terminal, AI, Clubs. The first is the main one. | `["Hardware", "Web"]` |
| `difficulty` | `beginner`, `intermediate` or `advanced` | `beginner` |
| `time` | A length with a unit. Time the whole guide with a reader in mind, not your own quick run. | `"45 minutes"`, `"2-3 hours"` |
| `last_checked` | The date you last checked the guide works, as `YYYY-MM-DD`. Guides older than a year show as outdated. | `2026-12-18` |

Link guides (`type: link`) need a `url` instead of `topics`, `difficulty` and `time`. Only the title and the topics are required for them in the build.

## Optional fields

| Field | What it does | Example |
| --- | --- | --- |
| `type` | `guide` (the default), or `link` for a guide on another site | `link` |
| `url` | For `type: link`: the guide's address, starting with `https://` | `"https://example.com/guide"` |
| `author` | One name, if you don't need `authors` | `"Orpheus"` |
| `languages` | Languages and tools, spelled like other guides | `["Python"]` |
| `tags` | Extra words the search finds the guide by, shown as chips | `["version control", "pcb"]` |
| `ysws` | The file name of a program in `src/content/docs/ysws/`, without `.mdx` | `tty` |
| `credits` | Anyone else to thank: art, photos, testing. Each has `name`, `for` and an optional `url`. | `[{ name: "Orpheus", for: "the photos" }]` |
| `source` | Where the guide first lived, if it was moved from somewhere | `"https://workshops.hackclub.com/…"` |
| `thumbnail` | A picture for the guide's card. Without one, the card gets a drawing for its topic. | `"https://cdn.hackclub.com/…"` |
| `video` | A walkthrough video, shown above the guide. A YouTube or Vimeo link. | `"https://youtu.be/…"` |
| `slides` | A slide deck for the guide, shown above it. A Google Slides link. | `"https://docs.google.com/presentation/…"` |
| `build_next` | Up to 3 guide file names, without `.md`, for "What to build next". Left out, the site picks them. | `["blink", "keyboard"]` |
| `finish` | Set `false` to hide the "You built it!" card. Reference guides need it. | `false` |
| `license` | The original's licence, if the guide isn't under this repo's licence | `"CC BY-SA 4.0"` |

## What the build checks

The build fails if:

- a guide has no `title`, no `topics`, no `difficulty` or no `time`,
- a link guide has no `url`,
- `ysws` isn't a program that exists,
- `topics` has a name that isn't in the list above, or `build_next` names a guide that doesn't exist.

Everything else is checked when someone reviews the pull request. Every guide ends with a Credits box built from `authors`, `credits` and `source`, plus a link to everyone who edited the file on GitHub.

:::tip[Want to share a link instead?]
If the guide lives on another site, set `type: link` and `url:`. It shows up in the library like any other guide, and its card opens the link.
:::
