---
title: JSON API
description: Use the public, read-only API for guides, YSWS programs, topics and site statistics.
---

Hack Club Guides publishes a static JSON API for other websites, apps and tools. It has no authentication and is rebuilt whenever this site is deployed. Every API response is public catalog metadata; guide pages remain at their `url` values.

Start at [`/api/v1/index.json`](/api/v1/index.json) for endpoint links, or use the [OpenAPI 3.1 document](/api/v1/openapi.json) to generate a client.

## Endpoints

| Endpoint | Returns |
| --- | --- |
| [`/api/v1/catalog.json`](/api/v1/catalog.json) | Everything: guides, programs, topics and aggregate counts |
| [`/api/v1/guides.json`](/api/v1/guides.json) | Full metadata for every guide |
| `/api/v1/guides/{slug}.json` | One guide, such as `/api/v1/guides/weather-grapher.json` |
| [`/api/v1/programs.json`](/api/v1/programs.json) | Every YSWS program, logos, links and associated guide IDs |
| `/api/v1/programs/{slug}.json` | One program, such as `/api/v1/programs/advent.json` |
| [`/api/v1/topics.json`](/api/v1/topics.json) | Every topic and the guide IDs in it |
| `/api/v1/topics/{slug}.json` | One topic, such as `/api/v1/topics/hardware.json` |
| [`/api/v1/search-index.json`](/api/v1/search-index.json) | Compact guide metadata for client-side search and filters |
| [`/api/v1/stats.json`](/api/v1/stats.json) | Counts by guide type, difficulty and program status |

The list responses include `apiVersion`, `generatedAt`, `count` and the corresponding array. The catalog groups the same data in one response. Individual record endpoints return the record directly. Unknown detail routes receive the static host's normal `404` response.

The API is static: it has no server-side query parameters, pagination or write operations. Download the search index or guide list and filter it in the client. `generatedAt` is the time the catalog was generated. The site CDN treats responses as fresh for an hour, then may serve stale data while it revalidates for up to a day.

## Guide fields

Each guide record includes:

- `slug`, `title`, `description`, `type` and `url`. `slug` is the page ID, such as `guides/weather-grapher`; `url` is the full guide page address.
- `external`: the destination of a link guide, otherwise `null`.
- `authors`: contributor names and optional GitHub usernames; `credits`: other contributions and optional source links.
- `topics`, `languages` and `tags`: arrays for browsing and search.
- `difficulty`: `beginner`, `intermediate`, `advanced` or `null`.
- `time`: the original estimate, such as `"2 hours"`; `minutes`: a parsed number of minutes, or `null` when unavailable.
- `ysws`: the associated program slug, or `null`; `program`: a compact program record, or `null`.
- `source` and `license`: original source address and stated license, or `null`.
- `lastChecked`: the `YYYY-MM-DD` review date, or `null`; `unverified` is true when no review date exists. `outdated` is true when a known review date is more than one year old. An unverified guide is not automatically considered outdated.
- `thumbnail` and `cover`: absolute image addresses where available. `cover` falls back to the site's generated guide artwork.
- `slides`, `video`, `buildNext` and `finish`: optional learning resources and the guide's build flow.

## Program and topic fields

Program records include `slug`, `name`, `description`, `status` (`running`, `upcoming` or `ended`), the local `url`, external `site`, `icon`, `logo`, `color`, the `art` attribution, `submit` and `help` links, `guideCount` and `guideSlugs`. Image paths are absolute URLs when served from the configured site origin.

Topic records include `slug`, `name`, `description`, the filtered-library `url`, `guideCount` and `guideSlugs`. Use the IDs to find complete records in the guide list.

## Example: find quick beginner Python guides

```js
const response = await fetch('https://hackclub-guides.vercel.app/api/v1/guides.json');
const { guides } = await response.json();

const quickPython = guides.filter(
  (guide) =>
    guide.difficulty === 'beginner' &&
    guide.languages.includes('Python') &&
    guide.minutes !== null &&
    guide.minutes <= 60,
);

for (const guide of quickPython) {
  console.log(guide.title, guide.url);
}
```

Use the address where this site is served instead of the example host. For text search, match against `title`, `description`, `topics`, `languages` and `tags` from the search index.

## Compatibility and access

The original unversioned feeds remain available at `/api/guides.json`, `/api/programs.json` and `/api/topics.json` for existing consumers. They keep their compact response shape; use `/api/v1/` for the expanded contract. The v1 path is versioned so additive improvements and new endpoints can be introduced without changing its core record fields.

The API allows public cross-origin `GET` and `HEAD` requests and does not use cookies or credentials. Unknown detail routes receive the static host's normal `404` response. On the Vercel deployment, JSON responses are cached at the edge for one hour with stale-while-revalidate. Other static hosts need equivalent CORS headers if their browser clients fetch from a different origin.
