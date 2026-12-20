---
title: How fresh is the data
description: When the API's files change, how to tell whether you have the latest, and how to keep a local copy without downloading half a megabyte every time.
---

A guide was merged an hour ago and your bot still doesn't list it. Is the API broken? Almost certainly not. The files change when the site is rebuilt, and your program is looking at a copy that's older than that. This page explains how the copy gets old, and how to keep yours new without being annoying about it.

## When the files change

There's no database behind the API. Every file is written when the site is built, and then it sits there. A build runs when someone merges a pull request into `main`, and when the daily picture job commits new image links and starts one. After the build, a deploy step publishes the files. Between builds, nothing changes. That's why the API can't tell you what happened a minute ago, and why it's quick to answer.

Every list and `stats.json` carry a `generatedAt`, which is the time of the build. All the files from one build share the same value. So you can tell whether anything new has been published by comparing it with the value you saw last time.

A new `generatedAt` doesn't promise that a guide changed. A build can come from a code change and leave the guides as they were. It only says "there's a newer set of files".

## What it costs to ask

The files aren't small, and the live host doesn't compress them. These are the sizes we measured:

| File | Size |
| --- | --- |
| [`stats.json`](/api/v1/stats.json) | 485 bytes |
| [`topics.json`](/api/v1/topics.json) | 19 KB |
| [`programs.json`](/api/v1/programs.json) | 41 KB |
| [`search-index.json`](/api/v1/search-index.json) | 204 KB |
| [`guides.json`](/api/v1/guides.json) | 501 KB |
| [`catalog.json`](/api/v1/catalog.json) | 561 KB |

They grow as guides are added. A bot that downloads `guides.json` every minute moves about 700 MB a day to learn nothing new, so please don't. The next sections show a better way.

## What the host sends

Open the headers of a live response with `curl -I https://guides.dino.icu/api/v1/stats.json` and you'll see `Content-Type`, an `ETag` and a `Last-Modified`. You won't see a `Cache-Control`.

The site's code does ask for one. It sets `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`, which means five minutes in a browser, an hour in a shared cache, and up to a day of serving an old copy while a new one is fetched. `vercel.json` sets the same. But those headers are only sent where something runs the route, such as the dev server, or where the host is told to add them. On the live host nothing adds them, so how long a browser or a proxy keeps a copy is its own decision. Don't count on five minutes.

What you can count on is the `ETag`. It changes when the file changes, and you can send it back:

```sh
curl -s -o /dev/null -w "%{http_code}\n" -H 'If-None-Match: "the-etag-you-saw"' https://guides.dino.icu/api/v1/stats.json
```

If the file is the same, the host answers `304 Not Modified` with no body. We tried this against the live site, and it works. Browsers and many HTTP libraries do it for you. A plain `fetch` in Node doesn't keep a cache, so there you do the checking yourself.

## Keep a copy

Here's the plan that costs the least. Ask `stats.json` first, since it's tiny and has the `generatedAt`. If it matches the one you saved, use your saved list. If not, download `guides.json` and save it.

```js title="load-guides.mjs"
import { readFile, writeFile } from 'node:fs/promises';

const BASE = 'https://guides.dino.icu/api/v1';
const FILE = 'guides-copy.json';

export async function loadGuides() {
  // stats.json is tiny and carries the same generatedAt as every other file from that build.
  const stats = await (await fetch(`${BASE}/stats.json`)).json();

  try {
    const copy = JSON.parse(await readFile(FILE, 'utf8'));
    if (copy.generatedAt === stats.generatedAt) {
      console.log(`Using the copy from ${copy.generatedAt}`);
      return copy.guides;
    }
  } catch {
    // No copy yet, or it can't be read. Download a fresh one.
  }

  const { generatedAt, guides } = await (await fetch(`${BASE}/guides.json`)).json();
  await writeFile(FILE, JSON.stringify({ generatedAt, guides }));
  console.log(`Downloaded ${guides.length} guides from ${generatedAt}`);
  return guides;
}

const guides = await loadGuides();
console.log(guides[0].title);
```

Run it twice with `node load-guides.mjs`. The first time you see `Downloaded 370 guides from ...`, and the second time `Using the copy from ...`. The guide list and the date will be whatever is current for you.

The same thing in Python:

```python title="load_guides.py"
import json
from pathlib import Path
from urllib.request import urlopen

BASE = "https://guides.dino.icu/api/v1"
FILE = Path("guides-copy.json")


def get(name):
    with urlopen(f"{BASE}/{name}.json") as response:
        return json.load(response)


def load_guides():
    # stats.json is tiny and carries the same generatedAt as every other file from that build.
    stamp = get("stats")["generatedAt"]

    if FILE.exists():
        copy = json.loads(FILE.read_text(encoding="utf-8"))
        if copy["generatedAt"] == stamp:
            print("Using the copy from", copy["generatedAt"])
            return copy["guides"]

    data = get("guides")
    FILE.write_text(json.dumps({"generatedAt": data["generatedAt"], "guides": data["guides"]}), encoding="utf-8")
    print("Downloaded", len(data["guides"]), "guides from", data["generatedAt"])
    return data["guides"]


guides = load_guides()
print(guides[0]["title"])
```

Why compare `generatedAt` and not `guideCount`? A count only changes when guides are added or removed. A guide that was edited, or got a new `lastChecked` date, keeps the same count and still changes the data.

## How often to check

Once when your program starts, or once a day, is plenty. Builds happen when people merge, which isn't every minute, and a check that costs 485 bytes is cheap anyway. If your app is a web page that many people open, don't have each visitor's browser download `guides.json` from the live site. Save a copy of the file with your own site, and refresh it on a schedule.

## What this doesn't cover

There's no way to be told when something changes. The API has no webhooks and no feed, so you have to ask. It also can't say what changed. You compare two lists yourself, and [Get told about new guides](/docs/api/watch-for-new-guides/) shows how. And there's no "date added" on a guide. Nothing in the content records one.

If you need the live host to send proper cache headers, or to allow pages on other sites to read the API, that's a change where the files are served. [How the API is built](/docs/website/how-the-api-is-built/#headers) explains the gap.
