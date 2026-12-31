---
title: Front matter (the fields)
description: Every field at the top of a guide, what it's for, the values it accepts, and what the build checks.
---

You've made a new file and you're not sure what goes at the very top. That part is the front matter, the lines between the two `---` marks, and it's how the site learns a guide's title, topics, difficulty and time. The script writes it for you. But if you're making the file by hand, start from this:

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

Put text in quotes, especially text with a colon in it, because a colon in bare text can break the file. A list can sit in `[ ]` on one line, or run down the page with a `-` before each item.

## Every guide needs

| Field | What goes in it | Example |
| --- | --- | --- |
| `title` | Up to 120 characters. The script turns it into the file name. | `"Make a weather station"` |
| `description` | One line about what the reader makes, up to 200 characters. It shows on the guide's card and under its title. | `"Read temperature with an ESP32…"` |
| `authors` | A list of people. Each has a `name`, and a `github` username if you want your picture and a link to your profile. | `- name: "Orpheus"` |
| `topics` | One or more topics, main one first: Web, Games, Hardware, Software, CAD, PCB, Bots, Terminal, AI, Clubs or Tools (shown as Tools and resources). | `["Hardware", "Web"]` |
| `difficulty` | `beginner`, `intermediate` or `advanced`. [How to choose.](/docs/write/difficulty-and-time/) | `beginner` |
| `time` | How long a beginner needs, with a unit. [How to work it out.](/docs/write/difficulty-and-time/) | `"45 minutes"`, `"2-3 hours"` |
| `last_checked` | The day you last made sure the guide works, as `YYYY-MM-DD`. | `2026-12-18` |

Which of these does the build actually insist on? Only `title`, `topics`, `difficulty` and `time`. A missing `description`, `authors` or `last_checked` goes through, but each one leaves a gap. A guide with no `authors` is credited to Hack Club. One with no `last_checked` is marked unverified and sorts last under "Recently checked". And one whose date is more than a year old shows a notice saying a step may have changed.

The first topic is the main one. It decides which sidebar group and breadcrumb the guide sits under. A topic that isn't in the script's list is accepted by the build, but it gets no description and a gray tile on the home page, so stick to the list.

`time` can be anything the site can read as a length: `"45 minutes"`, `"2 hours"`, `"2-3 hours"`, `"1h30m"`. The Time filter and the "Shortest first" sort use it, and a range counts as its lower end. The script turns down a time with no unit, and anything over 30 characters.

## Optional fields

| Field | What it does | Example |
| --- | --- | --- |
| `type` | `guide` (the default), or `link` for a guide on another site. `workshop`, `jam` and `batch` are also accepted and appear on older guides. | `link` |
| `url` | For `type: link`: where the card goes. It has to start with `https://` or `http://`. | `"https://example.com/guide"` |
| `author` | One name, if you don't need `authors`. | `"Orpheus"` |
| `category` | The subcategory inside the main topic, such as `Raspberry Pi` under Hardware or `Servers and self-hosting` under Web. The lists are in `src/lib/categories.ts`. Leave it out and the site picks one from the title. | `"Raspberry Pi"` |
| `order` | The guide's place in a series inside its subcategory: 1, 2, 3. Guides with an order come first, in that order. | `2` |
| `languages` | Languages and tools, spelled the way other guides spell them. `js` and `ts` count as JavaScript and TypeScript. | `["Python"]` |
| `tags` | Extra words the search matches, shown as chips. | `["version control", "pcb"]` |
| `ysws` | The file name, without `.mdx`, of a program in `src/content/docs/ysws/`. | `tty` |
| `credits` | Anyone else to thank, such as for art, photos or testing. Each has a `name`, a `for` and an optional `url`. | `[{ name: "Orpheus", for: "the photos" }]` |
| `source` | Where the guide first appeared, if you moved it here. | `"https://workshops.hackclub.com/…"` |
| `thumbnail` | A picture for the guide's card and banner: a web address, or a path to a file in `public/`. Without one, the card gets a drawing in its topic's color. A `./cover.png` next to the guide only shows once the image upload has run after a merge. | `"https://cdn.hackclub.com/…"` |
| `video` | A walkthrough, shown above the guide. It has to be a YouTube link or a link to an `.mp4`, `.webm` or `.mov` file. A Vimeo link here only shows as a "Watch the recording" link, with no player, so put it in the body instead. | `"https://youtu.be/…"` |
| `slides` | A slide deck, shown above the guide. Google Slides, Figma, Canva, Pitch and Slides.com links, OneDrive or SharePoint embed links, and PowerPoint files at a web address play in the page. Any other link, such as Keynote, shows as an "Open in ..." link. | `"https://docs.google.com/presentation/…"` |
| `slides_source` | The same deck where people can copy and edit it, when that's another address. Shows as "Edit your own copy". | `"https://www.figma.com/file/…"` |
| `slides_pdf` | The deck as a PDF, for when the deck's site is slow or blocked. | `"https://cdn.hackclub.com/…"` |
| `notes` | Speaker notes, or a sheet to hand out. | `"https://cdn.hackclub.com/…"` |
| `poster` | A poster to hang up before the workshop. | `"https://cdn.hackclub.com/…"` |
| `parts` | For a workshop in parts: the slides, notes and video of each part. `part: 2` belongs to the heading `## Part 2: …`. | `[{ part: 1, slides: "https://…" }]` |
| `build_next` | Up to 3 guide file names, without `.md`, for "What to build next". Leave it out and the site picks guides for you. | `["dodge", "pico-8-maze"]` |
| `finish` | Set it to `false` to hide the "You built it" card at the end. Reference guides do this. | `false` |
| `license` | The original's licence, if the guide isn't under this repo's. Write `none` if the source has no open licence. | `"CC BY-SA 4.0"` |
| `changed` | Set it when the guide here isn't the author's own version any more: `improved` for fixes and new steps, `rewritten` when most of the text is new. The page says so under its title and links the `source`. | `improved` |
| `imported` | Set by the import script on guides it copied in. Leave it off your own. | `true` |

A link guide gets no Credits box and no "You built it" card, so `finish` doesn't matter for it.

## What the build checks

The build fails when:

- a guide has no `difficulty`, no `time` or no `topics` (a link guide is exempt from all three),
- a link guide has no `url`, or its `url` doesn't start with `http://` or `https://`,
- `ysws` isn't the name of a program page,
- `build_next` names a guide that doesn't exist, or lists more than three,
- a field has the wrong kind of value, like a `difficulty` that isn't one of the three words.

The message names the file and what to change. What it doesn't check is topic names. A typo in `topics` goes straight through, so a reviewer has to catch it.

Under every guide, a Credits box shows `authors`, `credits`, `source`, `license` and the program, with a link to everyone who has edited the file on GitHub.

:::tip[Linking to a guide on another site?]
Set `type: link` and `url:`. The guide shows up in the library like any other, and its card opens the link. Give it `topics`, `difficulty` and `time` too, so it turns up under the right topic and filters. The script asks for them anyway.
:::
