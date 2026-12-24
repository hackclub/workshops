---
title: "Write a README and Markdown files"
description: "Explain what your project does, show how to try and run it, and use Markdown for clear READMEs and project journals."
type: guide
authors:
  - { name: "Taran The Idiot" }
  - { name: "Alex Ren", github: "qcoral" }
  - { name: "Hack Club", github: "hackclub" }
credits:
  - { name: "Highway", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/highway" }
  - { name: "Violet", for: "original README guide for Phantom", url: "https://github.com/purestellenium/phantom" }
  - { name: "cloudglides", for: "original README guide for Embassy and MIT copyright holder (2026)", url: "https://github.com/cloudglides" }
source: "https://github.com/hackclub/highway/blob/main/app/views/guides/markdown.md"
license: "MIT"
topics: [Tools]
languages: [Markdown]
difficulty: beginner
time: "45 minutes"
last_checked: "2026-12-19"
imported: true
finish: false
---

:::note[About the original source]
Highway has ended, so its points, tiers and prizes no longer apply. The Markdown and README advice in this guide is still useful.
:::

A README is the front page of a project. It should help someone understand what the project does, see it in action, and run it without guessing. Project journals use the same Markdown syntax to record progress and decisions.

## Plan your README

Before writing, answer these questions:

- What does the project do, and who is it for?
- What should someone see before they install it?
- What steps work from a fresh clone?
- What languages, frameworks, libraries or hardware did you use?
- What choices, challenges or next steps would help a reader understand the project?

A README usually includes a short description, a demo or screenshot, working run instructions, and a list of the main tools. Remove any section that does not apply to your project.

## Start with this template

Replace the bracketed notes with details and commands from your own project:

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

Use commands that work for your project. For a Node project, for example, the commands might look like this:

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
4. Build the site:
   ```sh
   bun run build
   ```
````

A Node project might use `npm install` and `npm run dev` instead. Link to any extra tools or accounts a reader needs. Run the steps from a fresh clone before publishing them.

## Markdown basics

Markdown is plain text with a few symbols for headings, lists, links and other formatting. These patterns work in a README or a project journal.

### Headings

Use one `#` for the page title and more `#` characters for smaller sections. Put a space after the marks:

```md
# Project name
## Installation
### Troubleshooting
```

### Paragraphs and line breaks

A blank line starts a new paragraph. A single newline usually continues the same paragraph. To force a line break without starting a new paragraph, end the line with two spaces or a backslash:

```md
First line\
Second line
```

### Lists and checklists

Use hyphens for a bullet list and numbers for an ordered list:

```md
- First item
- Second item

1. First step
2. Second step
```

A task list uses square brackets. Put an `x` inside when a task is complete:

```md
- [ ] Add setup instructions
- [x] Check the links
```

### Links and images

Put the link text in square brackets, then the destination in parentheses. Add `!` before an image link and describe what the image shows:

```md
[Hack Club](https://hackclub.com)
![A screenshot of the project](https://example.com/screenshot.png)
```

Store images with the project or use a stable image host, and check that each link opens.

### Inline code and code blocks

Use one backtick around a short command or file name, and three backticks around a block. Add a language name after the opening marks to enable syntax highlighting:

````md
Run `bun install` to install dependencies.

```sh
bun run dev
```
````

### Tables, quotes and dividers

A table uses pipes between cells and a row of at least three hyphens under the headings:

```md
| Tool | Purpose |
| --- | --- |
| Git | Track changes |
| Markdown | Format text |
```

Start a quote with `>` and a horizontal divider with three or more hyphens on a line by themselves:

```md
> Keep instructions short and specific.

---
```

## Before you submit

- Read the README as someone who has never seen the project.
- Follow the install and run steps from a fresh clone, and fix anything that fails.
- Check that every demo and resource link works.
- Store screenshots and other assets in the repository or use a stable host.
- Make sure the README's description and claims match the project.
- If you used AI, say so clearly and accurately. Review generated text and code, and don't claim work you can't explain.

## Examples to learn from

- [phthallo's site](https://github.com/phthallo/site-v1)
- [SnakeByte by Baishnabi Kumari](https://github.com/baishnabikumari/SnakeByte---Mini-Compiler)
- [Radio Keychain by Alex Park](https://github.com/alx-alexpark/radio-keychain)
- [Person Site by Evan Gan](https://github.com/evan-gan/evangan.com)

## Sources and license

This merged guide combines Markdown advice from the [Highway guide](https://github.com/hackclub/highway/blob/main/app/views/guides/markdown.md), README advice from Violet's [Phantom guide](https://github.com/purestellenium/phantom), and cloudglides' [Embassy README guide](https://github.com/hackclub/embassy/blob/main/content/guides/readme.md). The Hack Club MIT notice is retained below; the Embassy source's full MIT notice is preserved in [embassy-MIT.txt](/licenses/embassy-MIT.txt).

## License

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
