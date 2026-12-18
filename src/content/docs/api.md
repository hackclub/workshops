---
title: JSON API
description: Read-only JSON files with every guide, topic and YSWS program, for finding guides from code.
---

The site publishes three JSON files at build time. They are plain files, so there is no key and no rate limit. Fetch them, filter them in your own code, and link to the guide `url` in each entry.

| Endpoint | What it lists |
| --- | --- |
| [`/api/guides.json`](/api/guides.json) | Every guide, with its topics, languages, tags, difficulty, time and program |
| [`/api/topics.json`](/api/topics.json) | Each topic and how many guides it has |
| [`/api/programs.json`](/api/programs.json) | Each YSWS program, its status and how many guides it has |

The files are rebuilt each time the site is deployed, so they match the library you see on the site.

## Guide fields

`/api/guides.json` returns `{ "count": 312, "guides": [...] }`. Each guide has:

- `slug`: the page id, like `guides/weather-grapher`
- `title`, `description`
- `url`: the full address of the guide page
- `external`: the other site a link guide opens, or `null`
- `topics`: for example `["Games", "Web"]`
- `languages`: for example `["JavaScript"]`
- `tags`: extra words the guide is found by
- `difficulty`: `beginner`, `intermediate`, `advanced` or `null`
- `time`: the text as written, like `"2 hours"`, or `null`
- `minutes`: the time as a number of minutes, or `null` if it has none
- `ysws`: the program's slug, like `advent`, or `null`
- `program`: the program's name, or `null`
- `lastChecked`: the date (`YYYY-MM-DD`) it was last checked, or `null`
- `outdated`: `true` if it has not been checked in a year
- `thumbnail`: a picture address, or `null`

`/api/topics.json` returns `{ "count": 9, "topics": [{ "name": "Web", "guides": 163 }, ...] }`.

`/api/programs.json` returns `{ "count": 37, "programs": [...] }`. Each program has `slug`, `name`, `description`, `status` (`running`, `upcoming` or `ended`), `guides`, `url` (its page on this site) and `site` (its own website, or `null`).

## Example: filter guides in JavaScript

This finds beginner Python guides that take an hour or less:

```js
const res = await fetch('https://hackclub-guides.vercel.app/api/guides.json');
const { guides } = await res.json();

const quickPython = guides.filter(
  (g) =>
    g.difficulty === 'beginner' &&
    g.languages.includes('Python') &&
    g.minutes !== null &&
    g.minutes <= 60,
);

for (const g of quickPython) {
  console.log(g.title, g.url);
}
```

Use the site address your copy is served from in place of the example one. Text search works the same way: check `g.title`, `g.description` and `g.tags` for the word you want.
