---
title: Build a topic page for your club site
description: One HTML file that lets visitors pick a topic and a level, and lists the matching guides from the API. No libraries.
---

Your club's site has a "Learn" page with three links on it, and they're all a year old. Someone joins on a Tuesday and asks what to do first, and you point them at the Hack Club guides. So let's make the page do that for you: a dropdown of topics, a dropdown of levels, and a list that's always up to date.

## What you'll build

One page. You pick Hardware and it lists every Hardware guide with its level and time. You pick Beginner and the list shrinks. And you can link to a topic with `?topic=hardware` on the end of the address, so a club mentor can send someone straight to it.

## What you need

- A text editor and a browser.
- Node 18 or newer, only for the copy step near the end. Check with `node --version`.
- About twenty minutes.

## 1. The page

Make a file called `learn.html` and paste this in:

```html title="learn.html"
<!doctype html>
<meta charset="utf-8">
<title>Guides for our club</title>
<h1>Guides for our club</h1>
<label>Topic <select id="topic"></select></label>
<label>Level
  <select id="level">
    <option value="">Any level</option>
    <option>beginner</option>
    <option>intermediate</option>
    <option>advanced</option>
  </select>
</label>
<p id="status">Loading</p>
<ul id="list"></ul>
```

Open it in your browser. You should see a heading, two empty boxes and the word "Loading". It doesn't do anything yet.

## 2. Fill in the topics

Add this at the bottom of the file:

```html title="learn.html"
<script type="module">
  const API = 'https://workshops.hackclub.com/api/v1';
  const res = await fetch(`${API}/topics.json`);
  const { topics } = await res.json();

  const topicBox = document.querySelector('#topic');
  topicBox.replaceChildren(...topics.map((t) => new Option(`${t.name} (${t.guideCount})`, t.slug)));
  document.querySelector('#status').textContent = `${topics.length} topics loaded`;
</script>
```

Reload. The Topic box should now hold names like `Web (118)` and `Hardware (84)`, and the page says "11 topics loaded", or however many there are today. The text is what visitors see, and the second part of each `Option` is the value, which is the topic's slug. That's what goes into the address in the next step.

If the box is still empty, jump to "Test it", which says how to tell what went wrong.

## 3. Show the guides

Replace the script with this one:

```html title="learn.html"
<script type="module">
  const API = 'https://workshops.hackclub.com/api/v1';
  const topicBox = document.querySelector('#topic');
  const levelBox = document.querySelector('#level');
  const status = document.querySelector('#status');
  const list = document.querySelector('#list');

  let guides = [];

  async function getJson(path) {
    const res = await fetch(`${API}/${path}`);
    if (!res.ok) throw new Error(`${path} answered ${res.status}`);
    return res.json();
  }

  function draw() {
    const level = levelBox.value;
    const shown = guides.filter((g) => !level || g.difficulty === level);
    status.textContent = `${shown.length} of ${guides.length} guides`;
    list.replaceChildren(
      ...shown.map((g) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = g.external ?? g.url;
        a.textContent = g.title;
        li.append(a, ` (${g.difficulty ?? 'opens another site'}, ${g.time ?? 'no time given'}) `, g.description);
        return li;
      }),
    );
  }

  async function pickTopic(slug) {
    status.textContent = 'Loading';
    try {
      guides = (await getJson(`guides/by-topic/${slug}.json`)).guides;
      draw();
    } catch (err) {
      status.textContent = `Could not load that topic. ${err.message}`;
    }
  }

  const { topics } = await getJson('topics.json');
  topicBox.replaceChildren(...topics.map((t) => new Option(`${t.name} (${t.guideCount})`, t.slug)));

  topicBox.addEventListener('change', () => pickTopic(topicBox.value));
  levelBox.addEventListener('change', draw);
  pickTopic(topicBox.value);
</script>
```

Reload. The first topic, Web, loads straight away, and you should see a line like "118 of 118 guides" with a list under it. Pick Games and the list changes. Now try the Level box.

It already works, because `draw()` reads the Level box every time it runs. Pick Beginner and the count drops, since the filter is the line `!level || g.difficulty === level`. That means "no level picked, or the guide's level matches".

## 4. Link straight to a topic

A visitor opens `learn.html?topic=hardware` and should land on Hardware. Add these two lines after the line that fills the Topic box, and before the `addEventListener` lines:

```js
  const wanted = new URLSearchParams(location.search).get('topic');
  if (topics.some((t) => t.slug === wanted)) topicBox.value = wanted;
```

The check matters. If someone types a topic that doesn't exist, the box keeps its first value and the page shows Web, instead of an empty list.

To try an address with a query on it, open the file through a small server instead of by double-clicking. In the folder with your file, run `python -m http.server` and visit `http://localhost:8000/learn.html?topic=games`. That makes the address behave the way it will on a real site, and the last section needs the server anyway.

## How it works

`topics.json` gives the names and the slugs. `guides/by-topic/{slug}.json` gives the full guide records for one topic in one request, so the page never downloads the whole `guides.json`. A topic's slug is its name in lower case, which is why `CAD` is `cad`. The `by-topic` list has a `guides` array like every other list.

We link to `g.external ?? g.url`. A link guide is a card that opens another site, and its `external` is that address. Every other guide has `external: null`, so the `??` falls through to the guide's page here. Link guides have no level or time, which is why the line says `opens another site` when `difficulty` is `null`.

The text goes in with `textContent` and `append`, not by pasting strings into the page. Guide descriptions are written by many people, and building the page this way means a stray `<` in one can't break it.

## Test it

- **The Topic box stays empty and the page says "Loading".** Open the browser's console (F12). The red message there says what failed. A 404 means the address in `fetch` is wrong, so compare it with the addresses in [the endpoints list](/docs/api/endpoints/). A failed request with no status usually means a connection problem, so check your connection and reload. If it still fails while other sites load, the copy below puts the files on your own site, so the page reads them from the same place as itself.
- **A topic says "Could not load that topic".** The slug in the address doesn't match a file. Use the slugs from `topics.json`.
- **The count says 0 guides.** The level you picked has nothing in that topic. Try Any level.

### Keep your own copy

Download the files you need and serve them from your own site. This script saves the topic list and every topic's guides into a folder called `api`. Save it as `copy-api.mjs`, next to `learn.html`:

```js title="copy-api.mjs"
import { mkdir, writeFile } from 'node:fs/promises';

const API = 'https://workshops.hackclub.com/api/v1';

async function get(path) {
  const res = await fetch(`${API}/${path}`);
  if (!res.ok) throw new Error(`${path} answered ${res.status}`);
  return res.json();
}

await mkdir('api/guides/by-topic', { recursive: true });

const topics = await get('topics.json');
await writeFile('api/topics.json', JSON.stringify(topics));

for (const t of topics.topics) {
  const list = await get(`guides/by-topic/${t.slug}.json`);
  await writeFile(`api/guides/by-topic/${t.slug}.json`, JSON.stringify(list));
}
console.log(`Saved ${topics.topics.length} topics into the api folder`);
```

Run `node copy-api.mjs`. You should see `Saved 11 topics into the api folder`, or however many topics there are, and an `api` folder of roughly half a megabyte. Then change one line in `learn.html`:

```js
  const API = './api';
```

Reload from your server. It works, because the files now come from the same place as the page. The cost is that they're a copy, so run the script again now and then. [How fresh is the data](/docs/api/how-fresh-is-the-data/) says how often is enough.

## What this doesn't cover

It doesn't search, and it doesn't sort. The list is in the order the API gives it, which is by title. It also doesn't remember your choice when you reload, and it has no styling beyond the browser's own. Each of those is a few lines on top of what you have. For the search part, [Build a search box](/docs/api/build-a-search-box/) does it.

## What's next

Show the program a guide belongs to by adding `g.program?.name` to the line. Or filter by language with a third box, using the recipe in [Filtering and sorting recipes](/docs/api/recipes/#one-language). To make the page look like your club, that's CSS, and it won't touch the script.
