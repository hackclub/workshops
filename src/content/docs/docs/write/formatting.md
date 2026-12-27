---
title: Format the text
description: How to write headings, lists, checklists, code, callouts and tables so the guide looks right on the site.
---

You wrote a step, opened the preview, and the code came out as one long line of plain text. That's Markdown doing what you told it, which wasn't what you meant. Guides are written in plain Markdown, which is text with a few symbols that turn into headings, lists and code. It's the same Markdown you write in a GitHub README or comment, with no imports or components, so a guide reads the same in your pull request's preview as on the site. You only need a handful of symbols, and this page has those. Each example shows what you type.

## Headings

Use `##` for each section and `###` for each step. Skip `#`, because the title is already one.

```md
## What you need

### 1. Wire the LED
```

The headings build the table of contents beside the page, so the number and name of a step are what readers scan for. Keep each one short and plain, like "The wiring". And don't skip a level, like a `###` straight under the title.

## Text and code

Leave an empty line between paragraphs. Use `**bold**` for a word the reader mustn't miss and `*italic*` for a new word the first time it appears. Use backticks for code, file names and commands:

```md
Open `index.html` and add **one line** at the top.
Run `npm install` once.
```

## Lists

Start an item with `-`, or with `1.` for numbered steps. Keep items short. An item that runs to four lines is usually two items.

```md
- A breadboard
- Three jumper wires
- An ESP32
```

## Checklists

Start an item with `- [ ]` and it becomes a box the reader can tick. Imagine someone gathering parts for your guide, ticking each one off as it comes out of the drawer. That's what it's for.

```md
- [ ] A breadboard
- [ ] Three jumper wires
- [ ] An ESP32
```

The ticks are remembered in the reader's browser, for that page only, so they can close the tab and come back to the same place. Clicking the words ticks the box too, but clicking a link inside them doesn't. Nobody else sees the ticks, because they never leave that browser. And if the reader clears their browser data, they're gone.

Use a checklist for parts to gather or things to check. The steps themselves belong under numbered headings.

## Links

Put the words the reader clicks in square brackets, then the address in parentheses:

```md
Read the [Arduino docs](https://docs.arduino.cc/).
```

To link to another guide, use its page address: `[the Git basics guide](/guides/git-basics/)`. A link with its own words stays a plain link, even when it points at a file: `[the parts list](/files/parts.pdf)`.

## Code blocks

Put the code between three backticks, with its language after the first set:

````md
```python title="blink.py"
from machine import Pin
led = Pin(2, Pin.OUT)
```
````

The language colors the code. Common ones are `js`, `python`, `cpp`, `sh`, `json`, `md` and `txt`. `title="…"` names the file, so readers know where the code goes. Numbers in braces highlight lines: ```` ```js {2,4} ```` lights up lines 2 and 4. For a terminal command, use `sh`. Readers copy a block with the button in its corner.

## Callouts

A callout is for something the reader mustn't miss. Write it the way GitHub does, as a quote that starts with the kind:

```md
> [!NOTE]
> This works with the 3.3 V board only.

> [!TIP]
> Copy the whole folder instead of each file.

> [!WARNING]
> Unplug the board before you touch the wires.
```

The kinds are `NOTE` (plain information), `TIP` (a shortcut or a good idea), `IMPORTANT` (something the reader needs to know), `WARNING` (something that can go wrong) and `CAUTION` (something that can break things or hurt someone). GitHub shows the same box in your pull request, so you can see it before the guide is merged.

When a callout needs its own heading, put it between `:::` lines instead, with the title in square brackets:

```md
:::note
This works with the 3.3 V board only.
:::

:::tip[A faster way]
Copy the whole folder instead of each file.
:::

:::caution
Unplug the board before you touch the wires.
:::
```

Here the kinds are `note`, `tip`, `caution` and `danger`. A `[Title]` after the kind gives the callout a heading. Both ways look the same on the site.

Use them sparingly. Why? When every step has one, none of them stands out.

Callouts at the very top of a guide, before the first paragraph, fold into a single "before you start" line on a phone, so the guide itself starts on the first screen. So keep those short.

## Tables

A table suits things you compare, like parts and prices, or a list of pins:

```md
| Pin | Wire to |
| --- | --- |
| 2 | the LED's long leg |
| GND | the LED's short leg |
```

## Pictures and files

Pictures, clips, videos and downloads have their own page: [pictures, videos and files](/docs/write/media/).

## Comments

Text between `<!--` and `-->` is for you, and readers never see it. The templates use comments for their notes. Delete them before you open the pull request.

## Avoid

A `#` heading, since `##` does the job. Raw HTML like `<div>` or `<img>`, because Markdown covers everything the site needs. And a code block with no language or `title=`, which leaves readers guessing what they're looking at.

## What this doesn't cover

This is the small set of Markdown a guide needs. The full language has more, and we haven't tried all of it here. If you use something unusual, check how it looks with `npm run dev` before you open the pull request.
