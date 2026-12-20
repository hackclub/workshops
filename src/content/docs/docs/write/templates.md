---
title: Start from a template
description: The guide templates, what each is for, and how to start a new guide from one.
---

A template is the body of a guide with the headings and a few notes already in place. You fill in each section and delete the notes. They live in `.github/templates/`.

## Which one

| Template | Use it for | Sections |
| --- | --- | --- |
| `build.md` (the default) | A project the reader makes, like a weather station or a Discord bot | What you'll build, What you need, numbered Steps, Test it, What's next, Credits. The guide ends with a "You built it" card. |
| `reference.md` | An idea, a tool or a set of rules, with nothing to finish, like "How Git commits work" | What it is, Why it matters, How it works, Words to know, Try it, Common mistakes, What to read next, Credits. It sets `finish: false`, so there's no "You built it" card. |

So how do you choose? Ask whether the reader could finish the page without making anything. If they could, it's a reference: a walkthrough of a concept, a list of commands, how a club works. If not, use build.

A guide that lives on another site has no template. The script writes one line with a link, and the card opens it.

## With the script

```sh
npm run new-guide -- --template reference
```

Leave the flag out and the script asks "Kind of guide". Pressing Enter picks build. It copies the template into `src/content/docs/guides/<your-guide>.md` under the front matter and drops the long note at the top of the template. Then you open the file and fill it in.

## By hand

1. Create `src/content/docs/guides/your-guide.md`.
2. Paste the front matter from [the fields page](/docs/write/front-matter/). For a reference guide, add `finish: false` on a line of its own.
3. Paste the body of `.github/templates/build.md` (or `reference.md`), starting at the first `##` heading.

Delete the `<!-- ... -->` notes as you go. Readers never see them, but the [checklist](/docs/write/checklist/) asks you to remove them before the pull request.

## A new template

Maybe the guides you write keep needing the same sections, for a club project or a hardware kit. Then it's worth adding a template for them.

Put a Markdown file in `.github/templates/`, like `club.md`, with your notes for the writer in an HTML comment at the top, the way the others do. Then teach the script about it. In `scripts/new-guide.mjs`, add the file to the `templates` object and to the list of kinds in the `template` check, and add a line for it to the question's text and to `--help`.

And tell the reviewers of your pull request what the template is for, so people use it for the right guides.
