---
title: Examples you can copy
description: Short JavaScript and Python programs for common jobs with the guides API.
---

You've got the idea, and now you'd like to see it do a real job. These are short programs, each one for a thing people actually ask. Every one does the same two moves: download a list, then filter it in your code. For smaller snippets, like one filter or one sort, look at the [recipes](/docs/api/recipes/).

The JavaScript ones expect this near the top, and they work in a browser console on this site or in a Node 18 or newer module (a file that ends in `.mjs`):

```js
const BASE = 'https://workshops.hackclub.com';
```

## Quick beginner Python guides

Say you want something a beginner can finish in under an hour. Some guides have `minutes: null`, so the check for that comes first. Without it, `null <= 60` is `true` in JavaScript, and a guide with no time would count as quick.

```js
const { guides } = await (await fetch(`${BASE}/api/v1/guides.json`)).json();

const quickPython = guides.filter(
  (g) =>
    g.difficulty === 'beginner' &&
    g.languages.includes('Python') &&
    g.minutes !== null &&
    g.minutes <= 60,
);

for (const g of quickPython) console.log(g.title, g.url);
```

## One topic by program

Which programs have the most Hardware guides? Group them by `ysws`. A guide with no program has `ysws: null`, so give those a label of their own.

```js
const { guides } = await (await fetch(`${BASE}/api/v1/guides.json`)).json();

const byProgram = new Map();
for (const g of guides.filter((g) => g.topics.includes('Hardware'))) {
  const key = g.ysws ?? 'No program';
  byProgram.set(key, [...(byProgram.get(key) ?? []), g.title]);
}
console.log(byProgram);
```

## Search with the index

```js
const { guides } = await (await fetch(`${BASE}/api/v1/search-index.json`)).json();
const words = 'arduino led'.toLowerCase().split(/\s+/);

const hits = guides.filter((g) => {
  const text = [g.title, g.description, ...g.topics, ...g.languages, ...g.tags, g.program?.name ?? ''].join(' ').toLowerCase();
  return words.every((w) => text.includes(w));
});
console.log(hits.map((g) => g.title));
```

## Guides per language

This one is Python, and it needs nothing outside the standard library.

```python
import json
from collections import Counter
from urllib.request import urlopen

with urlopen("https://workshops.hackclub.com/api/v1/guides.json") as r:
    guides = json.load(r)["guides"]

languages = Counter(lang for g in guides for lang in g["languages"])
for lang, n in languages.most_common(10):
    print(f"{lang}: {n}")
```

The count is of spellings, not of languages. Some guides write `JS` where others write `JavaScript`, and a few list both, so the two numbers are close but not the same. If you need the real total, lower-case the names and join the ones you know are one language.

## Load one program and its guides

```js
const program = await (await fetch(`${BASE}/api/v1/programs/embassy.json`)).json();
const all = await (await fetch(`${BASE}/api/v1/guides.json`)).json();

const guides = all.guides.filter((g) => program.guideSlugs.includes(g.slug));
console.log(`${program.name}: ${guides.length} guides`);
```

If you don't need the program's own details, `/api/v1/guides/by-program/embassy.json` gives you the same list in one request.

## A Markdown list for a README

Your club's README has a "Start here" section, and you'd like it to list the five quickest beginner guides in a topic. This prints Markdown you can paste into it.

```js
const topic = 'cad';
const { guides } = await (await fetch(`${BASE}/api/v1/guides/by-topic/${topic}.json`)).json();

const lines = guides
  .filter((g) => g.difficulty === 'beginner' && g.minutes !== null)
  .sort((a, b) => a.minutes - b.minutes)
  .slice(0, 5)
  .map((g) => `- [${g.title}](${g.url}) (${g.time})`);

console.log(lines.join('\n'));
```

Change `cad` to any topic's slug. If a topic has fewer than five beginner guides with a time, you get fewer lines.

## Fit guides into a meeting

You've got 90 minutes and you'd like a plan: one beginner guide to start, then more until the time runs out. This picks the shortest first and stops before it goes over.

```python
import json
from urllib.request import urlopen

with urlopen("https://workshops.hackclub.com/api/v1/guides/by-topic/web.json") as r:
    guides = json.load(r)["guides"]

budget = 90
plan = []
beginners = [g for g in guides if g["difficulty"] == "beginner" and g["minutes"]]
for g in sorted(beginners, key=lambda g: g["minutes"]):
    if g["minutes"] <= budget:
        plan.append(g)
        budget -= g["minutes"]

for g in plan:
    print(g["minutes"], "min:", g["title"])
print("Left over:", budget, "minutes")
```

It's a greedy plan, which means it takes the shortest guides first and won't find the best fit. For a meeting that's fine. Note that `g["minutes"]` in the filter is false for `None`, and also for `0`, which no guide has.

## What this doesn't cover

None of these handle a failed download. If the request returns a 404 or the network drops, the program stops with an error. That's fine for a script you run by hand. For a bot that runs unattended, check `res.ok` as [Your first request](/docs/api/your-first-request/#test-it) shows, and decide what it should do.

## What's next

[Build a search box](/docs/api/build-a-search-box/) turns the search example into a page, and [Post a guide a day](/docs/api/post-a-guide-a-day/) puts a filter on a timer.
