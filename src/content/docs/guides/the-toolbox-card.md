---
title: "The Toolbox card"
description: "Build a tool you\u2019ll actually use. Something that fixes a small, real annoyance in your own day!"
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Terminal]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/toolbox"
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Build a **tool you’ll actually use**. Something that fixes a small, real annoyance in your own day!

## What counts

It’s a tool for you first. Think about the last week: what did you do over and over, what did you copy and paste by hand, what made you sigh at your computer? That’s your project.

- A script that sorts your Downloads folder into folders by type
- A browser extension that hides the parts of a website you never use (the [Userscript guide](https://crescent.hackclub.com/guides/userscript) is a good place to start)
- A timetable page that tells you which class is next and how long until the bell
- A converter for the units your physics homework keeps giving you
- A tiny app that tells you when your bus is actually coming

If you’d keep using it after Crescent is over, it counts.

## The easiest thing that counts

A command-line script that does one boring job for you. Write down the steps you do by hand, then turn each step into a line of code. Python is great for this: `pathlib` for files, `shutil` for moving them, `argparse` for options.

Then use it for a few days. You’ll find the things that annoy you about your own tool, and fixing those is what makes it good!

## Going further

- **Make it fast to reach.** A keyboard shortcut, a menu bar icon, a [Raycast](https://www.raycast.com) extension, a bookmarklet…
- **Make it safe.** If it moves or deletes things, give it a `--dry-run` that only says what it would do.
- **Make it for your friends too.** If someone else has the same annoyance, make it easy for them to install.

## Before you ship

There’s a few things every project needs before we can approve it:

- **It works.** It doesn’t have to be finished, but the main thing it does should actually work.
- **All of your code is public**, on GitHub or somewhere like it.
- **Anyone can try it**, even someone who doesn’t code, in under two minutes of setup.
- **Someone else could rebuild it** from your repo and README.

What that looks like depends on what kind of tool it is:

- **On the web**: a public link that stays up, with no login in front of it.
- **On the command line**: something people can install in one command ( `pipx install`, `npm install -g`, `cargo install`…) or a GitHub release with files to download. The source code on its own isn’t enough.
- **As an extension**: a link to the Chrome Web Store or Firefox Add-ons, or a release with clear steps to load it.

## Shipping one

- **Demo**: a link where we can try it or install it.
- **Screenshot**: your tool in the middle of doing its job. For a terminal tool, a screenshot of the terminal is perfect.
- **README**: the annoyance it fixes, how to install it, and how to use it.

## On this page

- [What counts](#what-counts)
- [The easiest thing that counts](#the-easiest-thing-that-counts)
- [Going further](#going-further)
- [Before you ship](#before-you-ship)
- [Shipping one](#shipping-one)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/toolbox). Moved here with small layout changes.*
