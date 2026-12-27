---
title: Make a workshop handout
description: A short Python script that turns one topic or program into a Markdown list you can print for a club meeting.
---

It's the night before your meeting and somebody asks, "So what should the new people build?" You could scroll the site and copy links one by one. Or you could ask the API, and get a list in a few seconds.

## What you'll build

A Python script that takes a topic, like `hardware`, and writes a Markdown file with the beginner guides for it, quickest first, each with its time and link.

## What you need

Python 3. The script uses only what comes with it, so there's nothing to install.

## 1. Get one topic

You don't need to download every guide for this. [`/api/v1/guides/by-topic/{slug}.json`](/docs/api/endpoints/#the-guides-of-one-program-or-topic) hands you the full records for one topic. Make a file called `handout.py`:

```python title="handout.py"
import json
import sys
from urllib.request import urlopen

topic = sys.argv[1] if len(sys.argv) > 1 else "web"

with urlopen(f"https://workshops.hackclub.com/api/v1/guides/by-topic/{topic}.json") as r:
    guides = json.load(r)["guides"]

print(f"{len(guides)} guides in {topic}")
```

Run `python handout.py hardware`. The slug is the topic in lower case, so `Hardware` is `hardware` and `CAD` is `cad`. A topic that doesn't exist gives a 404, and Python raises an error.

## 2. Keep the beginner ones

Add these lines after the `print`:

```python title="handout.py"
easy = [
    g for g in guides
    if g["difficulty"] == "beginner" and g["type"] != "link"
]

# Guides without a time go last.
easy.sort(key=lambda g: (g["minutes"] is None, g["minutes"] or 0))
```

The `sort` key is a pair. The first part is `True` for a guide with no time, which puts those at the end. The second part sorts the rest from shortest to longest. We skip link guides because they open another site and we can't tell how long that takes.

## 3. Write the file

```python title="handout.py"
lines = [f"# Beginner {topic} guides", ""]
for g in easy[:15]:
    time = g["time"] or "time not set"
    lines.append(f"- [{g['title']}]({g['url']}) ({time})")

with open(f"{topic}-handout.md", "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")

print(f"Wrote {len(lines) - 2} guides to {topic}-handout.md")
```

Open `hardware-handout.md`. Any Markdown viewer shows it as a list with working links, and pasting it into a doc keeps the links. If you print it, the links don't work on paper, so print the title and add the address underneath, or use a QR code for the page.

## Test it

- **`HTTP Error 404`.** The topic slug is wrong. Check [`/api/v1/topics.json`](/api/v1/topics.json) for the real slugs.
- **The file is empty.** The topic has no beginner guides. Try another one, or take out the `difficulty` check.
- **Odd characters in the file.** Open it as UTF-8. The script already writes it that way.

## What this doesn't cover

The list is sorted by time and not by what to learn first, so two guides about the same thing can sit next to each other. A person should look it over before it goes on the table. It also only lists what's in the data. A guide can be out of date even when it's listed (the `unverified` field says nobody has checked it recently).

## What's next

Change the topic to a program with `by-program/{slug}.json`, so the handout is all the Embassy guides. Or add a second list for `intermediate`. Both are one-line changes.
