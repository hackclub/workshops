---
title: Examples you can copy
description: Short JavaScript and Python programs for common jobs with the guides API.
---

Each example starts by downloading a list, then filters it in your code. In the JavaScript ones, set `BASE` first:

```js
const BASE = 'https://guides.dino.icu';
```

## Quick beginner Python guides under an hour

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

## Every guide in one topic, grouped by program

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

## Python: count guides per language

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
const program = await (await fetch(`${BASE}/api/v1/programs/advent.json`)).json();
const all = await (await fetch(`${BASE}/api/v1/guides.json`)).json();

const guides = all.guides.filter((g) => program.guideSlugs.includes(g.slug));
```
