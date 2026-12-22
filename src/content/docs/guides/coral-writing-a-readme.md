---
title: "Writing a README"
description: "What to put in a project README, with Markdown basics and a template to copy."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://coral.hackclub.com/docs/shipping/writing-a-readme"
ysws: coral
topics: [Writing]
languages: ["Markdown"]
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
---

hey! your README is usually the first thing people see when they open your repository. It's your chance to explain what you made, show what it looks like, and help someone try it out.

READMEs are written in Markdown. It looks a bit weird at first, but it's pretty simple once you know the basics. Here are some of the formatting tricks you'll probably use all the time:

## A few Markdown basics

| What it does | How to write it |
| --- | --- |
| Title / heading | `# Big title   ## Smaller   ### Smaller again` |
| Bold | `**bold text**` |
| Italic | `*italic text*` |
| Bold + italic | `***bold italic text***` |
| Strikethrough | `~~crossed out~~` |
| Link | `[text to show](https://your-link.com)` |
| Image / GIF | `![alt text](https://your-link.com/image.gif)` |
| Inline code | `` `code` `` |
| Code block | `language ...` |
| Bullet list | `- item` |
| Numbered list | `1. item` |
| Quote | `> quoted text` |

## What should go in your README?

### 1. Project name and what it does

Start with the project name, then add one or two sentences explaining what it actually does. Write for someone who's never heard of it before. You can also add a quick line about why you decided to make it.

### 2. Screenshot, photo, or GIF

Add a screenshot, photo, or GIF near the top so people can see the project straight away.

- Website or app: a screenshot of the main screen.
- Game: a gameplay GIF or screenshot.
- Hardware: a photo of the build, plus a design image if it helps.
- CLI: a screenshot or recording of a real command being run.

Here's an example of a README with project info and visuals:

![Example project README](https://cdn.hackclub.com/019faa3a-e3a5-7762-83fe-26dee71aaaea/paste-1785267413776.png)

### 3. Demo link

Add a clear link to the live demo, playable build, release, or video. Your repository link isn't automatically a demo. Make it obvious what someone should click to actually try your project. Don’t assume pleaaasseee..

### 4. Features and tech stack

List the main things your project can do. Keep each feature specific and honest. It's also worth listing your tech stack: the languages, frameworks, libraries, engines, and hardware you used.

### 5. How to install or try it

Explain what someone needs and the exact steps to get started. Include important versions or dependencies if they matter.

For a web app, this might be a live link. For a desktop project, it could be install commands. For hardware, add assembly steps and a parts list. If someone needs to install dependencies, show the actual commands in a code block.

### 6. How it works

Give a quick explanation of the interesting technical or design choices. Why did you build it this way? What was tricky? What did you have to figure out? You don't need an essay, just enough for someone to understand how it works.

### 7. Credits and AI disclosure

Credit people who helped, plus any libraries, tutorials, 3D models, fonts, art, or other assets you used. Be clear about AI too: say which tools you used and what you used them for.

## A README template to get you started

Copy this template and replace the bits in square brackets. Delete any sections that do not apply to your project:

````
# [Project name]
hey guyss! [One or two sentences explaining what your project does.]

## Why I made it
[What made you want to build this?]

## Screenshots
![Screenshot or GIF description](link-to-image)

## Demo
[Link to the live demo, playable build, download, or video.]

## Tech stack
[List the languages, frameworks, libraries, engines, or hardware you used.]

## Features
- [Feature one]
- [Feature two]
- [Feature three]

## How to run it
[What someone needs to install, plus the steps to run it. Add the actual commands in a code block.]

## Development (example for a Bun project)
```sh
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
bun install
bun run dev
bun run build
```

[These are example commands. Replace them with the commands that actually work for your project.]

## How it works

[Explain the interesting technical or design choices.]

## What I learned

[What was tricky? What did you learn?]

## Credits

[People, tutorials, libraries, fonts, assets, and other help.]

## AI disclosure

[Which AI tools did you use, and what did you use them for?]
````

## A few things to avoid

- Pasting in a full AI-written README. You know your project best, so explain it in your own words and check that everything is accurate.
- Only listing the tools you used without explaining what the project actually does.
- Forgetting screenshots, a demo link, or a way to try the project.
- Leaving out setup steps or commands, or giving instructions that don't work.
- Forgetting to credit outside help, assets, libraries, or AI use.
- Saying a feature works when it's unfinished or broken. Be honest about what's ready and what isn't.

Before sharing, check that someone else can tell what your project does and how to try it.
