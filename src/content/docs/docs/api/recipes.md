---
title: Filtering and sorting recipes
description: Short, copy-ready JavaScript and Python snippets for the questions people ask the guides API most, from "beginner guides under an hour" to a CSV for a spreadsheet.
---

You have 166 guides in a list and you need ten of them for Saturday's workshop. Which ones? The API can't filter for you, since it only serves files, so you download the list once and ask your own questions of it. This page is a pile of those questions, each with a snippet you can paste.

Every recipe starts from the same place, a `guides` list. Load it once at the top, then use whichever recipe you like. The numbers in the comments are from the day we wrote this, and yours will be a bit different.

## Load the list

```js
const res = await fetch('https://workshops.hackclub.com/api/v1/guides.json');
const { guides } = await res.json();
```

```python
import json
from urllib.request import urlopen

with urlopen("https://workshops.hackclub.com/api/v1/guides.json") as response:
    guides = json.load(response)["guides"]
```

The JavaScript works in a Node 18 module (a file that ends in `.mjs`) or in the console of a page on this site. The Python needs nothing installed.

One thing to know before you start. Some fields can be `null`, and a comparison with `null` can surprise you. In JavaScript, `null <= 60` is `true`. So any recipe that compares `minutes` checks for `null` first. [Tips and troubleshooting](/docs/api/tips/#empty-fields) lists which fields can be empty.

## Filter

### Beginner guides under an hour

```js
const quick = guides.filter(
  (g) => g.difficulty === 'beginner' && g.minutes !== null && g.minutes <= 60,
); // 93 guides
```

```python
quick = [
    g for g in guides
    if g["difficulty"] == "beginner" and g["minutes"] is not None and g["minutes"] <= 60
]
```

### One topic

A guide can have several topics, and the first one is its main one. `includes` finds every guide that touches the topic. Comparing the first topic finds the guides filed under it.

```js
const anyHardware = guides.filter((g) => g.topics.includes('Hardware')); // 35
const mainHardware = guides.filter((g) => g.topics[0] === 'Hardware'); // 19
```

```python
any_hardware = [g for g in guides if "Hardware" in g["topics"]]
main_hardware = [g for g in guides if g["topics"][:1] == ["Hardware"]]
```

Topic names are case sensitive here, so `Hardware`, not `hardware`. For a topic's whole list in one request, use [`/api/v1/guides/by-topic/hardware.json`](/api/v1/guides/by-topic/hardware.json).

### One language

Some guides list `JS` and `JavaScript` side by side, and a few spell it only one way. Compare in lower case and you won't miss any.

```js
const js = guides.filter((g) => g.languages.some((l) => l.toLowerCase() === 'javascript')); // 55
```

```python
js = [g for g in guides if any(l.lower() == "javascript" for l in g["languages"])]
```

### Guides for a running program

`program` is `null` for guides that aren't part of one, so look inside it carefully.

```js
const live = guides.filter((g) => g.program?.status === 'running'); // 21
```

```python
live = [g for g in guides if g["program"] and g["program"]["status"] == "running"]
```

### One author

Authors are matched by their GitHub username, which not every author has.

```js
const mine = guides.filter((g) => g.authors.some((a) => a.github === 'AD-Archer')); // 3
```

```python
mine = [g for g in guides if any(a.get("github") == "AD-Archer" for a in g["authors"])]
```

### Words in the title, description or tags

Every word has to appear somewhere, in any order.

```js
const words = 'discord bot'.split(/\s+/);
const found = guides.filter((g) => {
  const text = [g.title, g.description, ...g.tags].join(' ').toLowerCase();
  return words.every((w) => text.includes(w));
});
```

```python
words = "discord bot".split()
found = [
    g for g in guides
    if all(w in " ".join([g["title"], g["description"]] + g["tags"]).lower() for w in words)
]
```

For a faster version that you can run on every keypress, see [Build a search box](/docs/api/build-a-search-box/).

### Guides with a video, or only the link guides

```js
const withVideo = guides.filter((g) => g.video !== null); // none today
const linkGuides = guides.filter((g) => g.external !== null); // none today
```

```python
with_video = [g for g in guides if g["video"] is not None]
link_guides = [g for g in guides if g["external"] is not None]
```

A link guide is a card that opens another site, so `external` is its address and there's nothing to read on this one.

## Sort

### Shortest first

Put guides with no time at the end, and leave link guides out, since they never have one.

```js
const shortest = guides
  .filter((g) => g.type !== 'link')
  .sort((a, b) => (a.minutes ?? Infinity) - (b.minutes ?? Infinity));
```

```python
shortest = sorted(
    (g for g in guides if g["type"] != "link"),
    key=lambda g: (g["minutes"] is None, g["minutes"] or 0),
)
```

A `time` can be words the site can't read as a length, and then `minutes` is `null`. Such a guide ends up last, and that's right.

### Easiest first

Difficulty is a word, so give each word a rank. A guide with no difficulty goes last.

```js
const rank = { beginner: 0, intermediate: 1, advanced: 2 };
const easiest = [...guides].sort(
  (a, b) => (rank[a.difficulty] ?? 3) - (rank[b.difficulty] ?? 3) || a.title.localeCompare(b.title),
);
```

```python
rank = {"beginner": 0, "intermediate": 1, "advanced": 2}
easiest = sorted(guides, key=lambda g: (rank.get(g["difficulty"], 3), g["title"]))
```

### Recently checked

The `lastChecked` date is `YYYY-MM-DD`, so sorting it as text sorts it by date. Only some guides have one.

```js
const recent = guides
  .filter((g) => g.lastChecked !== null)
  .sort((a, b) => b.lastChecked.localeCompare(a.lastChecked));
```

```python
recent = sorted(
    (g for g in guides if g["lastChecked"]),
    key=lambda g: g["lastChecked"],
    reverse=True,
)
```

## Count and group

### Guides per topic

```js
const perTopic = {};
for (const g of guides) {
  for (const t of g.topics) perTopic[t] = (perTopic[t] ?? 0) + 1;
}
console.log(Object.entries(perTopic).sort((a, b) => b[1] - a[1]));
```

```python
from collections import Counter

per_topic = Counter(t for g in guides for t in g["topics"])
print(per_topic.most_common())
```

A guide with two topics counts under both, so the numbers add up to more than the number of guides.

### Guides per program

```js
const perProgram = {};
for (const g of guides) {
  if (g.program) (perProgram[g.program.name] ??= []).push(g.title);
}
```

```python
from collections import defaultdict

per_program = defaultdict(list)
for g in guides:
    if g["program"]:
        per_program[g["program"]["name"]].append(g["title"])
```

### Hours of beginner games guides

How long would it take to work through all of them? Add up `minutes`, and skip the guides that don't have any.

```js
const hours =
  guides
    .filter((g) => g.topics.includes('Games') && g.difficulty === 'beginner' && g.minutes !== null)
    .reduce((sum, g) => sum + g.minutes, 0) / 60; // 22.6
```

```python
minutes = sum(
    g["minutes"] for g in guides
    if "Games" in g["topics"] and g["difficulty"] == "beginner" and g["minutes"] is not None
)
hours = minutes / 60
```

A range like `"2-3 hours"` counts as 2, its lower end, so a total like this is the least a beginner would need.

## Pick and check

### A random beginner guide

```js
const pool = guides.filter((g) => g.type !== 'link' && g.difficulty === 'beginner');
const pick = pool[Math.floor(Math.random() * pool.length)];
```

```python
import random

pool = [g for g in guides if g["type"] != "link" and g["difficulty"] == "beginner"]
pick = random.choice(pool)
```

### Guides nobody has checked

```js
const unchecked = guides.filter((g) => g.unverified); // 133
const stale = guides.filter((g) => g.outdated); // 0
```

```python
unchecked = [g for g in guides if g["unverified"]]
stale = [g for g in guides if g["outdated"]]
```

`unverified` means there's no `lastChecked` date. It doesn't say the guide is broken. `outdated` means the date is more than a year old. That's the list to hand to someone who wants to fix guides, and [Update a guide](/docs/write/update/) says how.

## Take it out of the code

### A CSV for a spreadsheet

A spreadsheet opens a CSV file. Quotes inside a cell get doubled, which is what the first helper does.

```js
import { writeFileSync } from 'node:fs';

const cell = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
const rows = [
  ['title', 'difficulty', 'time', 'url'],
  ...guides.map((g) => [g.title, g.difficulty, g.time, g.url]),
];
writeFileSync('guides.csv', rows.map((r) => r.map(cell).join(',')).join('\n') + '\n');
```

```python
import csv

with open("guides.csv", "w", newline="", encoding="utf-8") as f:
    out = csv.writer(f)
    out.writerow(["title", "difficulty", "time", "url"])
    for g in guides:
        out.writerow([g["title"], g["difficulty"] or "", g["time"] or "", g["url"]])
```

In Google Sheets or Excel, import the file. We haven't tried the spreadsheet formulas that read an address directly, such as `IMPORTDATA`, so we can't say how they cope with nested JSON. A file you make yourself is the safe route.

## What this doesn't cover

These recipes work on a list you've already downloaded, so they're only as fresh as that download. [How fresh is the data](/docs/api/how-fresh-is-the-data/) says what to expect. They also don't rank by how well a guide matches, and they don't forgive a typo.
