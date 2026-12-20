---
title: Examples you can copy
description: Short JavaScript and Python programs for common jobs with the guides API.
---

Every example does the same two things: download a list, then filter it in your code. The JavaScript ones expect this near the top, and they work in a browser console or in a Node 18 or newer module:

```js
const BASE = 'https://guides.dino.icu';
```

## Quick beginner Python guides

Say you want something a beginner can finish in under an hour. Some guides have `minutes: null`, so the check for that comes first.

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
```

## Guides per language

This one is Python, and it needs nothing outside the standard library.

```python
import json
from collections import Counter
from urllib.request import urlopen

with urlopen("https://guides.dino.icu/api/v1/guides.json") as r:
    guides = json.load(r)["guides"]

languages = Counter(lang for g in guides for lang in g["languages"])
for lang, n in languages.most_common(10):
    print(f"{lang}: {n}")
```

## Load one program and its guides

```js
const program = await (await fetch(`${BASE}/api/v1/programs/embassy.json`)).json();
const all = await (await fetch(`${BASE}/api/v1/guides.json`)).json();

const guides = all.guides.filter((g) => program.guideSlugs.includes(g.slug));
```

If you don't need the program's own details, `/api/v1/guides/by-program/embassy.json` gives you the same list in one request.
