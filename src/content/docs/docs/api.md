---
title: JSON API
description: A public, read-only JSON API for every guide, YSWS program, topic and site statistic, with examples in JavaScript, Python and curl.
---

The guide library is available as plain JSON. Use it to build a club dashboard, a search box, a bot, a study planner or a list of guides for a workshop. There is no sign-up, no API key and no rate limit, and every response is public.

- **Base URL:** the address this site is served from (the examples use `https://hackclub-guides.vercel.app`).
- **Start here:** [`/api/v1/index.json`](/api/v1/index.json) lists every endpoint. The [OpenAPI 3.1 document](/api/v1/openapi.json) describes the same endpoints for code generators.
- **Format:** UTF-8 JSON over `GET` or `HEAD`. Nothing is written back.

## Quick start

```bash
curl https://hackclub-guides.vercel.app/api/v1/stats.json
```

```js
const res = await fetch('https://hackclub-guides.vercel.app/api/v1/guides.json');
const { guides } = await res.json();
console.log(`${guides.length} guides`);
```

```python
import json
from urllib.request import urlopen

with urlopen("https://hackclub-guides.vercel.app/api/v1/guides.json") as r:
    guides = json.load(r)["guides"]
print(len(guides), "guides")
```

## How the API is built

The API is generated when the site is built. Each endpoint is a static file, so there is no server to query, no database and no pagination. Download the list you need, then filter it in your code. The whole guide list is about 600 KB, which is quick to load once and cache.

Because the files are static:

- A response never changes between builds. `generatedAt` says when the build that produced it ran.
- Requests cannot fail because of load, and there are no query parameters to learn.
- Unknown paths return the normal `404` page of the host.

## Endpoints

| Endpoint | Returns | Top-level keys |
| --- | --- | --- |
| [`/api/v1/index.json`](/api/v1/index.json) | Links to every endpoint, the OpenAPI document and the legacy feeds | `apiVersion`, `description`, `openapi`, `endpoints`, `legacy` |
| [`/api/v1/catalog.json`](/api/v1/catalog.json) | Everything in one response: guides, programs, topics and stats | `apiVersion`, `generatedAt`, `stats`, `guides`, `programs`, `topics` |
| [`/api/v1/guides.json`](/api/v1/guides.json) | Full record for every guide | `apiVersion`, `generatedAt`, `count`, `guides` |
| `/api/v1/guides/{slug}.json` | One full guide record, such as `/api/v1/guides/javascript-snake.json` | the guide record itself |
| [`/api/v1/programs.json`](/api/v1/programs.json) | Every YSWS program | `apiVersion`, `generatedAt`, `count`, `programs` |
| `/api/v1/programs/{slug}.json` | One program, such as `/api/v1/programs/advent.json` | the program record itself |
| [`/api/v1/topics.json`](/api/v1/topics.json) | Every topic | `apiVersion`, `generatedAt`, `count`, `topics` |
| `/api/v1/topics/{slug}.json` | One topic, such as `/api/v1/topics/hardware.json` | the topic record itself |
| [`/api/v1/search-index.json`](/api/v1/search-index.json) | A smaller guide record, for search boxes and filters | `apiVersion`, `generatedAt`, `count`, `guides` |
| `/api/guides.json`, `/api/programs.json`, `/api/topics.json` | The unversioned feeds, kept for existing users (see [Versions and compatibility](#versions-and-compatibility)) | Each has its own smaller shape; the same as before the v1 API |
| [`/api/v1/stats.json`](/api/v1/stats.json) | Counts by type, difficulty and program status | `apiVersion`, `generatedAt`, `guideCount`, `programCount`, `topicCount`, `linkCount`, `unverifiedGuideCount`, `outdatedGuideCount`, `byType`, `byDifficulty`, `byProgramStatus` |

List responses share a small envelope: `apiVersion` (the API version, currently `1.0.0`), `generatedAt` (an ISO 8601 time) and `count` (the length of the array). Single-record endpoints return the record directly, without an envelope, so `guides/javascript-snake.json` is the guide object itself.

The `guides` array in `catalog.json` is the same as in `guides.json`. Use `catalog.json` when you need several lists at once, and the single list when you only need one.

## Guide record

Each guide in `guides.json` and `catalog.json` has these fields:

| Field | Type | Meaning |
| --- | --- | --- |
| `slug` | string | The page ID, such as `guides/javascript-snake`. Use it for the single-guide endpoint, after removing the `guides/` prefix. |
| `title` | string | The title shown on the site. |
| `description` | string | A one-sentence summary. May be empty. |
| `type` | string | `guide`, `workshop`, `jam`, `batch` or `link`. |
| `url` | string | The guide's page on this site. |
| `external` | string or null | For `type: "link"`, the address the guide sends people to. Otherwise `null`. |
| `authors` | array | Each author has a `name`, and a `github` username when the author has one. `github` is left out otherwise. |
| `credits` | array | Other contributions. Each has `name`, `for` (what the person contributed) and, when there is one, a `url`. Empty when there are none. |
| `topics` | string array | The topics the guide belongs to, such as `["Web", "Games"]`. |
| `languages` | string array | The programming and markup languages used, such as `["Python"]`. |
| `tags` | string array | Free-text tags from the guide's front matter. |
| `difficulty` | string or null | `beginner`, `intermediate`, `advanced`, or `null` when the guide does not say. |
| `time` | string or null | The author's time estimate, such as `"2 hours"`. |
| `minutes` | number or null | `time` as a number of minutes. `null` when `time` cannot be read. |
| `ysws` | string or null | The program slug, such as `advent`, when the guide belongs to one. |
| `program` | object or null | A compact program record: `slug`, `name`, `status`, `url`, `site`, `icon`, `logo`, `art` and `color`. The [program record](#program-record) section says what each one means. |
| `source` | string or null | Where the guide was first written, when it was imported. |
| `license` | string or null | The license the source states, such as `"No license in the source repo"`. |
| `lastChecked` | string or null | The date (`YYYY-MM-DD`) the guide was last reviewed. |
| `unverified` | boolean | `true` when there is no review date. |
| `outdated` | boolean | `true` when the review date is more than one year old. An unverified guide is not marked outdated. |
| `thumbnail` | string or null | An image address, when the guide has its own picture. |
| `cover` | string | The guide's picture, or a generated one when it has none. Always set. |
| `slides` | string or null | A link to slides for a workshop. |
| `video` | string or null | A link to a recording of the workshop. |
| `buildNext` | string array | Slugs of the guides the author suggests reading next. |
| `finish` | boolean | `false` when the guide has no "You built it" card at the end. |

Image addresses are absolute URLs, so you can use them directly.

### Example guide record

```json
{
  "slug": "guides/javascript-snake",
  "title": "JavaScript Snake",
  "type": "workshop",
  "url": "https://hackclub-guides.vercel.app/guides/javascript-snake/",
  "topics": ["Games"],
  "languages": ["JavaScript"],
  "difficulty": "beginner",
  "time": "45 minutes",
  "minutes": 45,
  "ysws": null,
  "program": null,
  "lastChecked": null,
  "unverified": true,
  "outdated": false,
  "buildNext": [],
  "finish": true
}
```

The values above are an example. Read the live file for current data. The live `type` for this guide is `workshop`.

## Program record

`programs.json` and each `programs/{slug}.json` include:

| Field | Meaning |
| --- | --- |
| `slug`, `name`, `description` | The program's identity and summary. |
| `status` | `running`, `upcoming` or `ended`. |
| `url` | The program's page on this site. |
| `site` | The program's own website, or `null`. |
| `icon`, `logo` | Absolute image addresses, or `null` when the program has none. |
| `art` | Attribution for the artwork, or `null`. |
| `color` | The program's accent colour as a hex code. |
| `submit` | A link to submit a project, or `null`. |
| `help` | `{ channel, url }` for the program's help channel, or `null`. |
| `guideCount` | How many guides belong to the program. |
| `guideSlugs` | The slugs of those guides, for looking them up in `guides.json`. |

## Topic record

`topics.json` and each `topics/{slug}.json` include `slug`, `name`, `description`, `url` (the filtered home-page list), `guideCount` and `guideSlugs`.

## Search index

`search-index.json` is built for search boxes. Each guide has `slug`, `title`, `description`, `url`, `external`, `topics`, `languages`, `tags`, `difficulty`, `time`, `minutes`, `ysws` and `program`. It leaves out the authors, credits, images and links, so it is much smaller than `guides.json`.

Use it to build a client-side search. Split the query into words and match each word against `title`, `description`, `topics`, `languages`, `tags` and the program name, the way the site search does.

## Recipes

### Quick beginner Python guides under an hour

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

### Every guide in one topic, grouped by program

```js
const { guides } = await (await fetch(`${BASE}/api/v1/guides.json`)).json();

const byProgram = new Map();
for (const g of guides.filter((g) => g.topics.includes('Hardware'))) {
  const key = g.ysws ?? 'No program';
  byProgram.set(key, [...(byProgram.get(key) ?? []), g.title]);
}
console.log(byProgram);
```

### Search with the index

```js
const { guides } = await (await fetch(`${BASE}/api/v1/search-index.json`)).json();
const words = 'arduino led'.toLowerCase().split(/\s+/);

const hits = guides.filter((g) => {
  const text = [g.title, g.description, ...g.topics, ...g.languages, ...g.tags, g.program?.name ?? ''].join(' ').toLowerCase();
  return words.every((w) => text.includes(w));
});
```

### Python: count guides per language

```python
import json
from collections import Counter
from urllib.request import urlopen

with urlopen("https://hackclub-guides.vercel.app/api/v1/guides.json") as r:
    guides = json.load(r)["guides"]

languages = Counter(lang for g in guides for lang in g["languages"])
for lang, n in languages.most_common(10):
    print(f"{lang}: {n}")
```

### Load one program and its guides

```js
const program = await (await fetch(`${BASE}/api/v1/programs/advent.json`)).json();
const all = await (await fetch(`${BASE}/api/v1/guides.json`)).json();

const guides = all.guides.filter((g) => program.guideSlugs.includes(g.slug));
```

Replace `BASE` with the site's address in these examples.

## Handling missing data

Many guides are missing some fields, so check before you use them:

- `difficulty`, `time`, `minutes`, `ysws`, `program`, `source`, `license`, `lastChecked`, `thumbnail`, `slides` and `video` can be `null`. `minutes` is `null` whenever `time` is missing or unusual, so compare with `!== null` before you do maths.
- `languages`, `tags`, `credits`, `buildNext` and `topics` are arrays and can be empty. Use `.includes()` on them, never `=== ''`.
- Most imported guides have `unverified: true`. This does not mean they are wrong. It means no one has reviewed them since they were added.
- A `license` other than the site's own is the source's stated license. Read it before you reuse text or pictures.

## Errors and status codes

| Situation | Response |
| --- | --- |
| A file that exists | `200 OK`, with `Content-Type: application/json; charset=utf-8` |
| A slug that does not exist, such as `/api/v1/guides/nope.json` | `404 Not Found` (the host's normal page) |
| A method other than `GET` or `HEAD` | Not answered by the API. The API has no write operations, so send only `GET` or `HEAD`. |

Because the API is static, there are no `4xx` errors for bad input. A typo in a URL is a `404`.

## Caching and freshness

Responses are sent with `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`: browsers keep a copy for five minutes, the edge for an hour, and an old copy can be used for up to a day while a new one is fetched. For most uses that is fine. If you build something that must always see the newest data, check `generatedAt` against the time you last fetched.

Keep a copy in your own app. Fetch `guides.json` once a day, or when you start up, rather than on every page view.

## Cross-origin use and access

The API allows public cross-origin `GET` and `HEAD` requests with `Access-Control-Allow-Origin: *`. It does not use cookies or credentials, so you can call it straight from a browser page on any site. Other static hosts need the same CORS header if you serve this site yourself.

## Versions and compatibility

Every response has an `apiVersion`. The current version is `1.0.0`, and its path is `/api/v1/`.

- Within a version, new fields and new endpoints may be added. Your code should ignore fields it does not know.
- Existing fields keep their names and meanings within `v1`. A change that removes or renames a field would come with a new version path.
- The older unversioned feeds at `/api/guides.json`, `/api/programs.json` and `/api/topics.json` remain for existing users. They have a smaller shape. New code should use `/api/v1/`.

## Using the OpenAPI document

[`/api/v1/openapi.json`](/api/v1/openapi.json) describes every endpoint and its response. Most code generators can read it, so you can create a typed client without writing the types by hand. For example, with `openapi-typescript`:

```bash
npx openapi-typescript https://hackclub-guides.vercel.app/api/v1/openapi.json -o guides-api.d.ts
```

## Licensing and attribution

The API describes guides; it does not give you the rights to their pictures or text. Each guide's `license` field says what the source states. When you show guide titles and links, link back to `url` so readers can find the original. When you show a guide's content, follow the license in `license` and credit the `authors` and `credits`.

## Something missing or wrong?

Open an issue or a pull request on the [GitHub repository](https://github.com/fazin-ahamed/hackclub-guides). For a wrong guide record, the fix is in the guide's front matter, and the next build updates the API.
