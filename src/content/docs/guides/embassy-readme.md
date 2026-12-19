---
title: "Write a README that ships"
description: "Write a README that gets your project reviewed: what it is, how to run it, and what you built it with."
topics: [Tools]
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/embassy/blob/main/content/guides/readme.md
license: "No license in the source repo"
---

# Write a README that ships

A README is the first thing a reviewer opens. It is also the most common reason a project comes back: not code quality, not hours, just a repository with no instructions.

## What has to be in it

- **what the project is** in one or two sentences, and who it is for
- **a screenshot or a demo link**, so someone can see it without running anything
- **how to run it** from a fresh clone, including dependencies
- **what you built it with**, language, framework, hardware
- **how much AI you used and where**, if any

That last one is not a trap. Using an AI assistant is allowed. Shipping a project you cannot explain is not.

## Markdown, briefly

READMEs are markdown. The whole syntax you need:

| what it does | how you write it |
| --- | --- |
| title | `# big`, `## smaller`, `### small` |
| bold | `**bold**` |
| italic | `*italic*` |
| link | `[text](https://link)` |
| image | `![alt text](https://link/image.png)` |
| inline code | `` `like this` `` |
| code block | three backticks, then the language name |
| list | `- item` |
| numbered list | `1. item` |
| quote | `> text` |

A full cheat sheet lives at [markdownguide.org](https://www.markdownguide.org/cheat-sheet/).

## A skeleton you can copy

```md
# Project name

One sentence about what it does.


## Demo

- live: https://your-project.example
- video: https://youtu.be/...

## Run it

1. Clone the repo
   ```sh
   git clone https://github.com/you/project && cd project
   ```
2. Install dependencies
   ```sh
   bun install
   ```
3. Start it
   ```sh
   bun run dev
   ```

## How it works

Two or three paragraphs. What was hard, what you are proud of, what you would do next.

## Built with

- TypeScript, Bun, SQLite

## AI use

Autocomplete for boilerplate; all design decisions and the game loop are mine.
```

## Things that get a project sent back

- **AI-written prose.** Reviewers can tell, and "the README was generated" reads as "the project was generated".
- **No install steps.** "This is my game, here is a video" is not a repository someone can run.
- **A dead screenshot link.** Commit images into the repo or use a permanent host.
- **Broken setup instructions.** Run your own steps on a clean folder before submitting. If step 2 fails, the review stops at step 2.

## Before you submit

1. Open the repo in a private window. Does it make sense cold?
2. Follow your own install steps in a fresh folder.
3. Check every link.
4. Read the whole thing once for typos.
