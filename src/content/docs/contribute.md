---
title: Write a guide
description: Add a guide to the library with one pull request.
---

Every guide is one Markdown file in `src/content/docs/guides/`. You answer a few questions, write the guide and open a pull request. The build checks your file and tells you if anything is missing.

First time? Fork [the repo](https://github.com/fazin-ahamed/hackclub-guides), clone your fork and run `npm install` once.

## The five steps

1. **Choose a topic.** Every guide has one main topic: Web, Games, Hardware, CAD, Bots, Terminal, AI or Clubs. Search the library first. If there's already a guide like yours, improve that one instead.
2. **Make the file.** Run `npm run new-guide` and answer its questions (see below). Or copy the [front matter](#the-fields) into a new file and paste the body from `.github/guide-template.md` under it.
3. **Write.** Fill in each section of the template, following the [writing style](#writing-style).
4. **Check it locally.** Run `npm run dev` and open `http://localhost:4321/guides/your-guide-name/`.
5. **Open a pull request.** Go through the [checklist](#before-you-open-a-pull-request). The pull request asks you to tick the same boxes. If the build fails, its log says what to fix.

## Make the file with the script

```sh
npm run new-guide
```

It asks for the title, a one-line description, your name and GitHub username, the YSWS program (if any), topics, languages, difficulty, time, and whether the guide is a link to another site. It checks every answer as you go. Then it makes `src/content/docs/guides/<title-as-file-name>.md` with the front matter filled in and today's date as `last_checked`. It never replaces a file that's already there.

A short session looks like this:

```txt
Title: Make a weather station
Description: Read temperature with an ESP32 and show it on a web page.
Your name: Orpheus
GitHub username (optional): orpheus
Program number (0 for none): 0
Topic numbers, like 3 or 3, 1: 3, 1
Languages (optional): C++, Arduino
Difficulty: beginner
Time: 2 hours
Link guide? (y/N): n

Made src/content/docs/guides/make-a-weather-station.md
```

You can also answer with flags, which helps for scripts. Run `npm run new-guide -- --help` to see them.

## The fields

The lines between the `---` at the top of the file are the front matter. The script writes them for you. If you make the file by hand, start from this:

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
last_checked: 2026-12-17
---
```

| Field | Required? | Allowed values | Example |
| --- | --- | --- | --- |
| `title` | Yes | Text, up to 120 characters. It also becomes the file name. | `"Make a weather station"` |
| `description` | Yes | One line about what the reader makes, up to 200 characters | `"Read temperature with an ESP32…"` |
| `type` | No | `guide` (the default) or `link` | `guide` |
| `authors` | Yes | A list of `name`, plus an optional `github` username that shows your picture | `- name: "Orpheus"` |
| `topics` | Yes | One or more of Web, Games, Hardware, CAD, Bots, Terminal, AI, Clubs. The first is the main one. | `["Hardware", "Web"]` |
| `difficulty` | Yes | `beginner`, `intermediate` or `advanced` | `beginner` |
| `time` | Yes | A length with a unit | `"45 minutes"`, `"2-3 hours"` |
| `last_checked` | Yes | The date you last checked that the guide works, as `YYYY-MM-DD`. Guides older than a year show as outdated. | `2026-12-17` |
| `url` | Link guides only | The guide's address, starting with `https://` | `"https://example.com/guide"` |
| `ysws` | No | The file name of a program in `src/content/docs/ysws/`, without `.mdx` | `tty` |
| `languages` | No | Any languages or tools, spelled like other guides | `["Python"]` |
| `credits` | No | A list of `name`, `for` and an optional `url`, for anyone else to thank | `[{ name: "Orpheus", for: "the photos" }]` |
| `source` | No | Where the guide first lived | `"https://workshops.hackclub.com/…"` |
| `thumbnail` | No | A picture for the guide's card. Without one, the card gets a drawing for its topic. | `"https://cdn.hackclub.com/…"` |
| `build_next` | No | Up to 3 guide file names, without `.md`, for "What to build next". Left out, the site picks them. | `["blink", "keyboard"]` |

The build fails if any guide has no `title`, if a written guide is missing `topics`, `difficulty` or `time`, if a link guide has no `url`, or if `ysws` isn't a program. The other required fields are checked in review. Every guide ends with a Credits box built from `authors`, `credits` and `source`, plus a link to everyone who edited the file on GitHub.

:::tip[Just want to share a link?]
If your guide lives on another site, answer `y` to the script's last question, or set `type: link` and `url:` yourself. It shows up in the library like any other guide, and its card opens the link.
:::

## Writing style

- **Headings.** Use the template's sections: What you'll build, What you need, Steps, Test it, What's next. Use `##` for sections and `###` for steps. Don't use `#`: the title already is one.
- **Number the steps.** Give each step its own heading: `### 1. Wire the LED`, `### 2. Make it blink`. The numbers show up in the page's table of contents.
- **One idea per step.** If a step needs more than a screen, split it in two.
- **Say what to do, then what they should see.** Start with the action ("Open `index.html` and add this line"), show the code or picture, then end with what the reader should see now: "Save and refresh. Your name shows in red." That way readers know they're on track.
- **Alt text for every picture.** Describe what it shows for someone who can't see it: "the LED glowing red on the breadboard", not "image" or "screenshot".
- **Write to the reader.** Say "you", keep sentences short, and explain a new word the first time you use it (or link to a guide that does).
- **Label code.** Give each code block its language and, for a file, its name: `` ```js title="script.js" ``.

## Pictures, videos and files

Put pictures and clips next to your guide in `src/content/docs/guides/` and use normal Markdown. After your pull request is merged, a script moves them to cdn.hackclub.com for you.

- **A picture:** `![the finished board](./board.png)`. Readers can tap any picture to see it full screen.
- **A caption:** add it in quotes after the path: `![the finished board](./board.png "Mine took an hour to solder")`.
- **Pictures side by side:** put two to four picture lines right under each other, with no empty line between them. They show as a row, and swipe as a gallery when opened.
- **A short clip:** add an `.mp4` like a picture: `![the LED blinking](./blink.mp4)`. It loops quietly while it's on screen, like a GIF but much smaller. Keep clips under 10 seconds.
- **Anything else:** paste the link on a line by itself, and it becomes the right thing:
  - YouTube or Vimeo: a video that loads when someone presses play.
  - A PDF: its pages, drawn right in the guide, with Open and Download buttons. Works on phones too.
  - Google Slides or a PowerPoint link: the slides in the page.
  - An `.stl` 3D model: a model readers can turn with a finger or the mouse.
  - Other files (`.zip`, `.3mf`, `.step`, `.f3d`, KiCad, Gerber, `.uf2`, `.hex`, `.gcode`, `.dxf`): a download card with the file's size.

Other files you add to the repo go in `public/files/`. Link them as `/files/your-file.pdf`.

:::note[Adding a YSWS program]
Add `src/content/docs/ysws/<program>.mdx` and put its icon and wordmark in `public/programs/<program>/`. Under `program:`, set `icon`, `logo` and `color` (the background its logo sits on). The icon shows in the sidebar next to the program and its guides. The logo shows on its card and on its guides. See `src/content/docs/ysws/tty.mdx` for an example. Once the page exists, the script offers the program in its list.
:::

## Before you open a pull request

- [ ] The guide shows up and looks right with `npm run dev`.
- [ ] The front matter is complete. See [the fields](#the-fields).
- [ ] Every picture and clip has alt text.
- [ ] Topics are from the list with the main one first, and languages are spelled like other guides.
- [ ] Every step has a numbered heading and says what the reader should see.
- [ ] The template's notes (`<!-- ... -->`) and any empty sections are deleted.
- [ ] If you added a YSWS program, its page, icon and logo are in.
- [ ] If you edited an existing guide, `last_checked` is today's date.
