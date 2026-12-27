---
title: Get told about new guides
description: A short Node script that remembers the guides it has seen and tells you which are new, which were checked again and which are gone.
---

You run the club's workshop night, and every few weeks someone says "wait, there's a guide for that now?" You'd like to hear about new guides before the meeting, not after. The API can't tell you what's new, because it has no "date added" on a guide. But you can work it out yourself, by remembering what you saw last time.

## What you'll build

A script that downloads the guide list, compares it with a file it saved on the last run, and prints three things: the guides that are new, the ones that were checked again, and the ones that have gone. Then it saves the list for next time.

## What you need

- Node 18 or newer. Check with `node --version`.
- An empty folder to put the script and its memory in.

## 1. Remember today's list

Make a file called `whats-new.mjs` and paste this in:

```js title="whats-new.mjs"
import { readFile, writeFile } from 'node:fs/promises';

const FILE = 'seen.json';

const res = await fetch('https://workshops.hackclub.com/api/v1/guides.json');
if (!res.ok) throw new Error(`The API answered ${res.status}`);
const { generatedAt, guides } = await res.json();

// slug -> the date it was last checked (or null), for every guide today
const now = Object.fromEntries(guides.map((g) => [g.slug, g.lastChecked]));

let before = null;
try {
  before = JSON.parse(await readFile(FILE, 'utf8')).guides;
} catch {
  // No file yet, so this is the first run.
}

if (before === null) {
  console.log(`First run. Remembering ${guides.length} guides. Run it again later to see what's new.`);
} else {
  const added = guides.filter((g) => !(g.slug in before));
  const removed = Object.keys(before).filter((slug) => !(slug in now));
  const rechecked = guides.filter((g) => g.slug in before && g.lastChecked !== before[g.slug]);

  console.log(`${added.length} new, ${rechecked.length} checked again, ${removed.length} gone`);
  for (const g of added) console.log(`+ ${g.title} (${g.difficulty ?? 'link'}, ${g.time ?? 'no time'}) ${g.url}`);
  for (const g of rechecked) console.log(`~ ${g.title}: checked ${g.lastChecked}`);
  for (const slug of removed) console.log(`- ${slug}`);
}

await writeFile(FILE, JSON.stringify({ generatedAt, guides: now }, null, 1));
```

Run it with `node whats-new.mjs`. The first time, you should see:

```txt
First run. Remembering 573 guides. Run it again later to see what's new.
```

The number will be whatever the site has today. A new file, `seen.json`, now sits next to the script. Run it again straight away and you'll see `0 new, 0 checked again, 0 gone`, because nothing has changed in the last few seconds.

## 2. See it work

You don't have to wait for a new guide to find out whether the script notices one. Fake the change instead. Open `seen.json` in an editor. Each guide is on its own line.

1. Delete one line in the middle of the list, one that starts with `"guides/`. To the script, that guide now looks new.
2. Find a line whose date isn't `null`, such as `"guides/uno": "2026-12-19",`, and change the date to an old one. That guide now looks checked again.
3. Right under `"guides": {`, add the line `"guides/old-guide": null,`. A guide in your file that isn't on the site looks gone.

Save, and run the script again. You should see something like this:

```txt
1 new, 1 checked again, 1 gone
+ Making 3D Worlds in HTML (beginner, 90 minutes) https://workshops.hackclub.com/guides/3d-website/
~ Arduino Uno Rev3 Reference: checked 2026-12-19
- guides/old-guide
```

The titles will be the ones you picked. Run it once more and it's back to zeroes, since the script saved the list again at the end.

## How it works

Each guide has a `slug`, which is its ID and doesn't change. The script keeps one entry per slug in `seen.json`, and the value is the guide's `lastChecked` date. A slug that's on the site and not in the file is new. A slug that's in the file and not on the site is gone. A slug in both whose date has changed was checked again, usually because someone updated it.

We save the dates and not only the slugs for that reason. A guide that was fixed last week has a new `lastChecked`, and that's worth hearing about even though it isn't new.

`lastChecked` is `null` for most guides today, so a guide that was edited but never dated shows nothing. And for a guide that goes from `null` to a date, `~` is printed, which is right, since someone has now checked it.

## Run it on a schedule

Daily is plenty, since the site only changes when people merge. [How fresh is the data](/docs/api/how-fresh-is-the-data/) says why. On your own computer, a scheduled task (cron on Mac and Linux, Task Scheduler on Windows) can run `node whats-new.mjs` each morning. Send the output where you'll see it, to a file or to your chat. [Post a guide a day](/docs/api/post-a-guide-a-day/) shows how to post to Slack with a webhook and run a script from a GitHub Action.

## Test it

- **It prints `First run` every time.** The script can't find `seen.json`. It saves the file in the folder you ran it from, so run it from the same folder each time.
- **Everything is new.** The file is empty or broken. Delete `seen.json` and start again.
- **The script throws "The API answered 404".** The address is wrong. Check it for a typo.

## What this doesn't cover

It can't tell you when a guide was added, only that it wasn't there last time. If you run the script once a month, a guide that came and went in between is never seen. It doesn't say who wrote a guide or why it was checked again. And a GitHub Action starts from a clean copy of your repository each time, so `seen.json` wouldn't survive between runs unless you commit it back or keep it in a cache. We haven't tried that.

## What's next

Send the lines to a Slack channel, as [Post a guide a day](/docs/api/post-a-guide-a-day/) does. Or only print new guides in your club's topics, with `g.topics.includes('Hardware')` in the `added` filter, and [the recipes](/docs/api/recipes/) will give you more ideas for filters.
