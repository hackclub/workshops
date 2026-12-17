---
title: Write a guide
description: Add a guide to the library with one pull request.
---

Every guide is one Markdown file. Copy the template, fill in the details at the top, write your guide and open a pull request. The site checks your file automatically and tells you if something is missing.

## 1. Make a file

Create `src/content/docs/guides/your-guide-name.md`:

```md
---
title: Make a weather station
description: Read temperature with an ESP32 and show it on a web page.
author: your Slack name
ysws: hackpad          # optional: the program this guide belongs to
topics: [Hardware]
languages: [C++, Arduino]
difficulty: beginner   # beginner, intermediate or advanced
time: 2 hours
last_checked: 2026-12-17
---

Your guide starts here.
```

## 2. Add pictures

Put images next to your guide and link them normally, like `![the finished board](./board.png)`. After your pull request is merged, a script moves them to cdn.hackclub.com for you.

## 3. Open a pull request

The checks run on every pull request and show a preview of the site with your guide in it.

:::tip[Just want to share a link?]
If your guide lives somewhere else, add a file with `type: link` and `url:` pointing to it. It shows up in the library like any other guide.
:::
