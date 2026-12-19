---
title: Start from a template
description: The guide templates, what each is for, and how to start a new guide from one.
---

A template is the body of a guide, with headings and notes already in place. You fill in each section and delete the notes. Templates live in `.github/templates/`.

## The templates

| Template | Use it for | What it gives you |
| --- | --- | --- |
| **build** (the default) | A project the reader makes, like a weather station or a Discord bot | What you'll build, What you need, numbered Steps, Test it, What's next, Credits. The guide ends with a "You built it!" card. |
| **reference** | An idea, tool or set of rules, with nothing to finish, like "How Git commits work" | What it is, Why it matters, How it works, Words to know, Try it, Common mistakes, What to read next, Credits. The page has no "You built it!" card (`finish: false`). |
| **link** | A guide that lives on another site | No body: the script writes one line with a link. The card opens the link. |

Pick **build** unless the reader would finish the page without making anything. A walkthrough of a concept, a list of commands or a club's process is a reference.

## Start from a template with the script

```sh
npm run new-guide -- --template reference
```

The script asks "Kind of guide" too, and Enter picks build. It copies the template into `src/content/docs/guides/<your-guide>.md` after the front matter, and it removes the notes at the top of the template. Then open the file and fill it in.

## Start from a template by hand

1. Create `src/content/docs/guides/your-guide.md`.
2. Paste the front matter from [the fields page](/docs/write/front-matter/). For a reference guide, add `finish: false` on its own line.
3. Paste everything after the notes at the top of `.github/templates/build.md` (or `reference.md`), starting at the first `##` heading.

Delete the `<!-- ... -->` notes as you go. Readers never see them, but the checklist asks you to remove them before you open a pull request.

## Make a new template

Say the guides you write keep needing the same sections, like a club project or a hardware kit. Then add a template:

1. Add a Markdown file to `.github/templates/`, like `club.md`. Put the notes for the writer in an HTML comment at the top, as the other templates do.
2. Teach the script about it. In `scripts/new-guide.mjs`, add it to the `templates` object and to the list of kinds in the `template` check, then give it a row in the question's text. The script's `--help` lists the flags, so add it there too.

Tell the people who review your pull request what the template is for, so it gets used for the right guides.
