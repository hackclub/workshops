---
title: "Write a README"
description: "Show what your project does, how to try it, and how to run it from a fresh clone."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
credits:
  - { name: "Violet", for: "original README guide for Phantom" }
  - { name: "cloudglides", for: "original README guide for Embassy and MIT copyright holder (2026)", url: "https://github.com/cloudglides" }
ysws: phantom
topics: [Tools]
languages: [Markdown]
difficulty: beginner
time: "30 minutes"
license: "MIT"
source: "https://github.com/purestellenium/phantom"
finish: false
last_checked: 2026-12-19
---

A `README.md` is the front page of your project. A reader should be able to understand what it does, see it in action, and run it without guessing. For a project review, clear setup steps and an honest description of your work help someone get to the interesting part quickly.

## What to include

- **What the project is:** explain what it does and who it is for in a sentence or two.
- **A demo:** add a live link, video, screenshot, or GIF so people can see it before installing anything.
- **How to run it:** give working steps from a fresh clone, including dependencies and commands.
- **What it was built with:** list the main languages, frameworks, libraries, and hardware.
- **How it works:** describe important choices, challenges, or things you are proud of.
- **AI use:** say whether you used AI and what you used it for. AI assistance is allowed; disclose it accurately and make sure you can explain the project and its code.

If you are stuck, answer these three questions first:

- **What** does the project do?
- **Why** did you make it?
- **How** did you build it?

## Markdown basics

READMEs use Markdown. These are the pieces you will use most often:

| What it does | How you write it |
| --- | --- |
| Heading | `# Big`, `## Smaller`, `### Small` |
| Bold | `**bold**` |
| Italic | `*italic*` |
| Strikethrough | `~~crossed out~~` |
| Link | `[text](https://example.com)` |
| Image or GIF | `![description](https://example.com/image.png)` |
| Inline code | `` `like this` `` |
| Code block | Three backticks, then the language name |
| Bullet list | `- item` |
| Numbered list | `1. item` |
| Quote | `> quoted text` |

See the [Markdown Guide cheat sheet](https://www.markdownguide.org/cheat-sheet/) for more.

## A skeleton you can copy

Replace the bracketed notes with details and commands from your own project. Remove any section that does not apply.

````md
# Project name

One or two sentences: what it does and who it is for.

## Demo

- Live demo: [link]
- Video: [link]
- Screenshot: ![Describe what the screenshot shows](path/to/image.png)

## Run it locally

1. Clone the repository:
   ```sh
   git clone https://github.com/you/project.git
   cd project
   ```
2. Install dependencies:
   ```sh
   [your install command]
   ```
3. Start the project:
   ```sh
   [your run command]
   ```

## How it works

Explain the main parts of the project, a challenge you solved, or what you would build next.

## Built with

- [Language, framework, library, or hardware]

## AI use

[Say whether you used AI, what you used it for, and what you reviewed or changed.]
````

## Show the real commands

Use the commands that actually work for your project. Here is an example from [phthallo's site](https://github.com/phthallo/site-v1):

````md
### Development

1. Clone the source code:
   ```sh
   git clone https://github.com/phthallo/site-v1 && cd site-v1
   ```
2. Install the project's dependencies:
   ```sh
   bun install
   ```
3. Start the development server at `localhost:4321`:
   ```sh
   bun run dev
   ```
4. Build the site to `/dist`:
   ```sh
   bun run build
   ```
````

Your commands may be different. For example, a Node project might use `npm install` and `npm run dev`. Link to any extra tools or accounts a reader needs.

## A short example

This example shows a small site README with a demo, stack, run steps, and a specific AI disclosure:

````md
# Horizons Guide Site

A collection of guides for building with Hack Club.

![Screenshot of the guide site](https://user-cdn.hackclub-assets.com/019f0195-7b3c-7a6b-a8c9-ba589c575ae6/blahajmeow.gif)

## Built with

This site uses [Astro](https://astro.build) with the [Starlight](https://starlight.astro.build/) template.

## Run locally

1. Clone the repository:
   ```sh
   git clone https://github.com/vivithequeen/horizons-guides.git
   cd horizons-guides
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
4. Build the site:
   ```sh
   npm run build
   ```

## AI use

I used AI to copy CSS styling from template screenshots, then reviewed and adapted the result.
````

## Before you submit

- Open the repository in a private window. Does it make sense to someone who has never seen it?
- Follow the install and run steps from a fresh clone. Fix anything that fails.
- Check that every demo and resource link works.
- Put screenshots and other assets in the repository or use a stable host.
- Read the README once for typos and make sure its claims match what the project does.
- For AI use, write a clear, accurate disclosure. Review generated text and code, and do not claim work you cannot explain.

## Examples to learn from

- [phthallo's site](https://github.com/phthallo/site-v1)
- [SnakeByte by Baishnabi Kumari](https://github.com/baishnabikumari/SnakeByte---Mini-Compiler)
- [Radio Keychain by Alex Park](https://github.com/alx-alexpark/radio-keychain)
- [Person Site by Evan Gan](https://github.com/evan-gan/evangan.com)

## Sources and license

This guide combines Violet's README advice from the [Phantom repository](https://github.com/purestellenium/phantom), which builds on Hack Club's Horizons guides, and cloudglides' [Embassy README guide](https://github.com/hackclub/embassy/blob/main/content/guides/readme.md), copyright (c) 2026 cloudglides. The Phantom/Horizons MIT notice and Hack Club copyright are retained below; Embassy's full MIT notice is preserved in [embassy-MIT.txt](/licenses/embassy-MIT.txt).

## Licence

```text
MIT License

Copyright (c) 2026 Hack Club

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
