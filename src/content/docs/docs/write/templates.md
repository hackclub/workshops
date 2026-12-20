---
title: Start from a template
description: The guide templates, what each is for, and how to start a new guide from one.
---

Staring at an empty file is the worst part of writing a guide. So we made two templates. Each one is just a guide with the headings already in place and a few notes telling you what goes where. You fill it in, delete the notes, and you're done. They live in `.github/templates/`.

## Which one do I use?

Ask yourself one thing: could someone finish this page without making anything?

If they couldn't, because the whole point is to build a weather station or a Discord bot, you want `build.md`. It's the default. If they could, because the page explains how Git commits work or lists the commands you need, you want `reference.md`.

| Template | Sections |
| --- | --- |
| `build.md` | What you'll build, What you need, numbered Steps, Test it, What this doesn't cover, What's next, Credits. The guide ends with a "You built it" card. |
| `reference.md` | What it is, Why it matters, How it works, What this doesn't cover, Words to know, Try it, Common mistakes, What to read next, Credits. It sets `finish: false`, so there's no "You built it" card. |

A guide that lives on another site doesn't use a template at all. The script writes one line with the link, and the card opens that site.

## Keep it small

Pretty much every guide that goes wrong goes wrong the same way: it tries to cover too much. "Learn JavaScript" is a course. "Make a button that counts your clicks" is a guide.

Here's a quick test. Can you say what the reader ends up with in one sentence, without the word "and"? If you can't, split it into two guides and link them. Two short guides are easier to finish than one long one, and people actually finish them.

## With the script

```sh
npm run new-guide -- --template reference
```

Leave the flag out and the script asks "Kind of guide". Press Enter and you get build. It copies the template into `src/content/docs/guides/<your-guide>.md`, under the front matter, and drops the long note at the top of the template. Then you open the file and start writing.

## By hand

1. Create `src/content/docs/guides/your-guide.md`.
2. Paste the front matter from [the fields page](/docs/write/front-matter/). For a reference guide, add `finish: false` on a line of its own.
3. Paste the body of `.github/templates/build.md` (or `reference.md`), starting at the first `##` heading.

Delete the `<!-- ... -->` notes as you go. Readers never see them, but the [checklist](/docs/write/checklist/) asks you to remove them before you open the pull request. And if there's a section you don't need, delete that too. Nobody checks that you used all of them.

## Adding a new template

Say you keep writing guides for a club project or a hardware kit, and they all need the same sections. Then it's worth having a template for them.

Put a Markdown file in `.github/templates/`, like `club.md`, with your notes for the writer in an HTML comment at the top, the way the others do. After that, teach the script about it. In `scripts/new-guide.mjs`, add the file to the `templates` object and to the list of kinds in the `template` check, then add a line for it to the question text and to `--help`.

And when you open the pull request, say what the template is for. Otherwise people will use it for the wrong guides.
