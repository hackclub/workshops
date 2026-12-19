---
title: Write a guide
description: The ways to make a guide, the steps from idea to pull request, and where each part is explained.
---

A guide is one Markdown file in `src/content/docs/guides/`. You fill in a few fields at the top, write the steps below them and open a pull request. The build checks the file and tells you what's missing, so you can't publish a broken guide by accident.

First time? Fork [the repo](https://github.com/fazin-ahamed/hackclub-guides), clone your fork and run `npm install` once.

## Four ways to make one

| Way | Best for | How |
| --- | --- | --- |
| **The script** | Most people | Run `npm run new-guide` and answer its questions. It checks each answer and writes the file with the fields filled in. |
| **Copy a template** | Writing by hand | Copy the front matter from [the fields page](/docs/write/front-matter/) and the body from a [template](/docs/write/templates/) into a new file. |
| **On GitHub.com** | Editing in a browser, no install | Go to `src/content/docs/guides/` on GitHub, choose **Add file**, then **Create new file**. Name it `your-guide.md`, paste the front matter and body, and open a pull request. You can't preview it this way, so the build is your check. |
| **A link to another site** | A guide that lives somewhere else | Answer `y` to the script's link question, or set `type: link` and `url:` yourself. The card opens that link. |

The script takes flags too, for scripts and for people who prefer one line: run `npm run new-guide -- --help` to see them, including `--template reference` for a guide that explains an idea.

## The five steps

1. **Choose a topic.** Every guide has one main topic: Web, Games, Hardware, CAD, Bots, Terminal, AI or Clubs. Search the library first. If there's already a guide like yours, [update that one](/docs/write/update/) instead.
2. **Make the file.** Use one of the four ways above. [Templates](/docs/write/templates/) give you the sections to fill in.
3. **Write it.** Follow the [writing style](/docs/write/style/) and [format the text](/docs/write/formatting/). Add pictures and videos with the [media](/docs/write/media/) rules.
4. **Check it locally.** Run `npm run dev` and open `http://localhost:4321/guides/your-guide-name/`.
5. **Open a pull request.** Go through the [checklist](/docs/write/checklist/). The pull request asks you to tick the same boxes. If the build fails, its log says what to fix.

:::tip[Not sure what a field means?]
Each field has its own row in [the front matter page](/docs/write/front-matter/), with the values it accepts and an example.
:::

## Adding a YSWS program

Programs have their own page in `src/content/docs/ysws/`. Add `<program>.mdx` there, and put its icon and wordmark in `public/programs/<program>/`. Under `program:` set `icon`, `logo` and `color` (the background its logo sits on). The icon shows in the sidebar next to the program and its guides, and the logo shows on its card and its guides. `src/content/docs/ysws/tty.mdx` is a complete example. Once the page exists, the script offers the program in its list.
