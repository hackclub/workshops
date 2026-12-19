---
title: Format the text
description: How to write headings, lists, code, callouts and tables so the guide looks right on the site.
---

A guide is written in Markdown. You type plain text, and a few symbols turn it into headings, lists and code. This page has the ones you'll use most. Each example shows what you type, then what readers see.

## Headings

Use `##` for each section and `###` for each step. Don't use `#`: the title already is one.

```md
## What you need

### 1. Wire the LED
```

The headings make the table of contents on the right of the page, so a step's number and name are what readers scan for.

## Paragraphs, bold and code

Leave an empty line between paragraphs. Use `**bold**` for a word that matters, `*italic*` for a new word the first time you use it, and backticks for code, file names and commands:

```md
Open `index.html` and add **one line** at the top.
Run `npm install` once.
```

## Lists

Use `-` for a list and `1.` for numbered steps. Keep items short; a list item that runs to four lines is usually two items.

```md
- A breadboard
- Three jumper wires
- An ESP32
```

## Links

Write the words the reader clicks on, in square brackets, then the address:

```md
Read the [Arduino docs](https://docs.arduino.cc/).
```

Link to another guide by its page: `[the Git basics guide](/guides/git-basics/)`. A link with its own words stays a plain link, even to a file: `[the parts list](/files/parts.pdf)`.

## Code blocks

Put the code between three backticks, and say what language it is after the first set:

````md
```python title="blink.py"
from machine import Pin
led = Pin(2, Pin.OUT)
```
````

- The **language** colours the code. Common ones: `js`, `python`, `cpp`, `sh`, `json`, `md`, `txt`.
- **`title="…"`** names the file, so readers know where the code goes.
- **Line numbers in braces** highlight the lines that matter: write ```` ```js {2,4} ```` and lines 2 and 4 light up.
- For a terminal command, use `sh` and show the prompt only if it helps. Readers copy the code with the button in its corner.

## Callouts

Use a callout for something the reader must not miss. Put it on its own, with `:::` lines around it:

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

The kinds are `note` (plain information), `tip` (a shortcut or a good idea), `caution` (something that can go wrong) and `danger` (something that can break things or hurt someone). Add `[Title]` after the kind to give it a heading. Use callouts sparingly: a guide with one on every step stops standing out.

## Tables

Use a table for things to compare, like parts and their prices, or a list of pins:

```md
| Pin | Wire to |
| --- | --- |
| 2 | the LED's long leg |
| GND | the LED's short leg |
```

## Pictures and video

Pictures, clips, videos and downloads have their own page: [pictures, videos and files](/docs/write/media/).

## Comments

Text between `<!--` and `-->` is for you. Readers never see it. The templates use comments for their notes, so delete them before you open a pull request.

## Things to avoid

- A `#` heading. Use `##`.
- Skipping a heading level, like a `###` straight under the title.
- Raw HTML, like `<div>` or `<img>`. Markdown does everything the site needs.
- Long lines of code without a `title=` or language, so readers can't tell what they're looking at.
