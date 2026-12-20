---
title: Write a guide
description: The ways to make a guide, the steps from idea to pull request, and where each part is explained.
---

You built something last weekend, a game or a little circuit or a bot, and a friend asked how you did it. That's a guide waiting to happen. It's one plain Markdown file in `src/content/docs/guides/`, with no imports or components to learn. You fill in a few fields at the top, write the steps underneath and open a pull request.

So what does the site check? The build reads the fields and fails with a list if one is missing or wrong. It doesn't read your writing, so that part is up to you and the person who reviews it.

If this is your first time, fork [the repo](https://github.com/fazin-ahamed/hackclub-guides), clone your fork and run `npm install` once.

## Four ways in

| Way | Good for | How |
| --- | --- | --- |
| The script | Most people | Run `npm run new-guide` and answer its questions. It checks each answer and writes the file with the fields filled in. |
| A template | Writing by hand | Copy the front matter from [the fields page](/docs/write/front-matter/) and the body from a [template](/docs/write/templates/) into a new file. |
| GitHub.com | Working in the browser with nothing installed | Open `src/content/docs/guides/` on GitHub, choose **Add file**, then **Create new file**. Name it `your-guide.md`, paste in the front matter and body, and open a pull request. You can't preview the page this way, so the build is your only check. |
| A link | A guide that already lives on another site | Answer `y` to the script's link question, or set `type: link` and `url:` yourself. The guide's card opens that link. |

The script takes flags too, for people who'd rather type one long command. Run `npm run new-guide -- --help` to see them. The one worth knowing is `--template reference`, which starts a guide that explains an idea instead of building something. [Start from a template](/docs/write/templates/) says which one to pick.

## Idea to pull request

1. Pick a topic. Every guide has a main one, like Web, Hardware or Games, and the script lists them all. Search the library first, though. If a guide like yours already exists, [update that one](/docs/write/update/) instead.
2. Make the file, with one of the four ways above. A [template](/docs/write/templates/) gives you the sections to fill in.
3. Write it. Follow the [writing style](/docs/write/style/), [format the text](/docs/write/formatting/) and add pictures and videos as [the media page](/docs/write/media/) says. Put a picture next to the guide, or drag it into your pull request and paste the link GitHub gives you. After merge, both move to the Hack Club CDN by themselves.
4. Check it. Run `npm run dev` and open `http://localhost:4321/guides/your-guide-name/`.
5. Open the pull request and go through the [checklist](/docs/write/checklist/). The pull request form has the same boxes.

Say the build fails. What now? The log names the file and the field, so you fix that one thing, push again and it runs again.

:::tip[Not sure what a field means?]
Each one has a row on [the front matter page](/docs/write/front-matter/), with the values it accepts and an example.
:::

## Nothing to write about

Some older guides carry a note saying they were written for Replit, and that we'd like someone to redo them for another platform. Any of those is a good place to start, and [Update a guide](/docs/write/update/#guides-written-for-replit) says how.

## Adding a program

A YSWS program has its own page in `src/content/docs/ysws/`. Add `<program>.mdx` there and put its icon and wordmark in `public/programs/<program>/`. Under `program:` in the front matter, set `icon`, `logo` and `color`, which is the background the logo sits on.

The icon appears in the sidebar next to the program and its guides, and the logo appears on its card and on its guides. `src/content/docs/ysws/tty.mdx` is a complete example, and the [programs page](/docs/website/programs/) lists the other fields. Once the page exists, the script offers the program in its list.

## What this doesn't cover

This section is about guides. It doesn't say how the site is built or how to change its code, and [the website pages](/docs/website/) do. It also can't tell you what's worth writing. If you're unsure, [Start from a template](/docs/write/templates/) has a quick test: can you say what the reader ends up with in one sentence?
