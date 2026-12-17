---
title: Write a guide
description: Add a guide to the library with one pull request.
---

Every guide is one Markdown file. Copy the template, fill in the details at the top, write your guide and open a pull request. When you open the pull request, the site is built and the build tells you if your file is missing something.

## 1. Make a file

Create `src/content/docs/guides/your-guide-name.md`:

```md
---
title: Make a weather station
description: Read temperature with an ESP32 and show it on a web page.
authors:
  - name: your name
    github: your-github-username   # optional: shows your GitHub picture
ysws: hackpad          # optional: the program this guide was made for
credits:               # optional: anyone else to thank
  - name: Orpheus
    for: the photos of the finished board
source: https://workshops.hackclub.com/weather_station/   # optional: where the guide first lived
topics: [Hardware]
languages: [C++, Arduino]
difficulty: beginner   # beginner, intermediate or advanced
time: 2 hours
last_checked: 2026-12-17
---

Your guide starts here.
```

Every guide ends with a Credits section built from these lines, plus a link to everyone who edited the file on GitHub.

## 2. Add pictures, videos and files

Put pictures next to your guide and use normal Markdown. After your pull request is merged, a script moves them to cdn.hackclub.com for you.

- **A picture:** `![the finished board](./board.png)`. Write the alt text for someone who can't see it. Readers can tap any picture to see it full screen.
- **A caption:** add it in quotes after the path: `![the finished board](./board.png "Mine took an hour to solder")`.
- **Pictures side by side:** put two to four picture lines right under each other, with no empty line between them. They show as a row, and swipe as a gallery when opened.
- **A short clip:** write an `.mp4` like a picture: `![the LED blinking](./blink.mp4)`. It loops quietly while it's on screen, like a GIF but much smaller. Keep clips under 10 seconds.
- **Anything else:** paste the link on a line by itself, and it becomes the right thing:
  - YouTube or Vimeo: a video that loads when someone presses play.
  - A PDF: its pages, drawn right in the guide, with Open and Download buttons. Works on phones too.
  - Google Slides or a PowerPoint link: the slides in the page.
  - An `.stl` 3D model: a model readers can turn with a finger or the mouse.
  - Other files (`.zip`, `.3mf`, `.step`, `.f3d`, KiCad, Gerber, `.uf2`, `.hex`, `.gcode`, `.dxf`): a download card with the file's size.

Files you add to the repo go in `public/files/`, and you link them as `/files/your-file.pdf`.

## 3. Open a pull request

The build runs on every pull request. If it fails, its log lists what to fix in your file. Run `npm run dev` to see your guide on your own computer first.

:::note[Adding a YSWS program]
Add `src/content/docs/ysws/<program>.mdx` and put its icon and wordmark in `public/programs/<program>/`. Set `icon`, `logo` and `color` (the background its logo sits on) under `program:`. The icon shows in the sidebar next to the program and its guides, and the logo shows on its card and on its guides. Look at `ysws/stardance.mdx` for an example.
:::

:::tip[Just want to share a link?]
If your guide lives somewhere else, add a file with `type: link` and `url:` pointing to it. It shows up in the library like any other guide, and its card opens the link.
:::
