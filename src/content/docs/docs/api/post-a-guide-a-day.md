---
title: Post a guide a day
description: A short Node script that picks a beginner guide and posts it to a Slack channel, plus a GitHub Action that runs it every morning.
---

Your club's chat gets quiet in the middle of term. So here's a small trick: every morning, a bot posts one guide that somebody could finish in an hour. It takes one script and one scheduled job, and it never needs the site to know about you.

## What you'll build

A script that downloads the guide list, picks a random beginner guide that takes an hour or less, and sends it to a Slack channel. Then a GitHub Action runs it once a day.

## What you need

- Node 18 or newer (it has `fetch` built in). Check with `node --version`.
- A Slack incoming webhook for the channel. In Slack, create an app, turn on Incoming Webhooks and add one to a channel. It gives you a long address that starts with `https://hooks.slack.com/`. Treat it like a password, since anyone with it can post to your channel.
- A GitHub repository for the bot, if you want it to run by itself.

## 1. Pick a guide

Make a file called `post-guide.mjs`:

```js title="post-guide.mjs"
const res = await fetch('https://workshops.hackclub.com/api/v1/guides.json');
const { guides } = await res.json();

const options = guides.filter(
  (g) =>
    g.type !== 'link' &&
    g.difficulty === 'beginner' &&
    g.minutes !== null &&
    g.minutes <= 60,
);

const pick = options[Math.floor(Math.random() * options.length)];
console.log(pick.title);
console.log(pick.url);
```

Run it with `node post-guide.mjs`. You get a title and a link. Run it again and you'll probably get a different one.

Why is `g.minutes !== null` in there? Some guides don't have a time, and in JavaScript `null <= 60` is true. Without the check, a guide with no time would count as quick.

## 2. Send it to Slack

Slack's incoming webhooks take a POST with a JSON body. Replace the two `console.log` lines at the bottom with this:

```js title="post-guide.mjs"
const hook = process.env.SLACK_WEBHOOK_URL;
if (!hook) throw new Error('Set SLACK_WEBHOOK_URL first');

const text = `*${pick.title}* (${pick.time ?? 'a quick one'})\n${pick.description}\n${pick.url}`;

const post = await fetch(hook, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text }),
});
if (!post.ok) throw new Error(`Slack said ${post.status}`);
console.log('Posted:', pick.title);
```

Run it like this. On Windows PowerShell, set the variable first with `$env:SLACK_WEBHOOK_URL = '...'`:

```sh
SLACK_WEBHOOK_URL="https://hooks.slack.com/services/..." node post-guide.mjs
```

The message shows up in your channel. If you get `Slack said 404`, the webhook address is wrong or has been revoked.

## 3. Run it every morning

In your repository, add the webhook address as a secret: **Settings**, **Secrets and variables**, **Actions**, **New repository secret**, named `SLACK_WEBHOOK_URL`. Then make `.github/workflows/guide-of-the-day.yml`:

```yaml title=".github/workflows/guide-of-the-day.yml"
name: Guide of the day
on:
  schedule:
    - cron: '0 8 * * 1-5'
  workflow_dispatch:
jobs:
  post:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: node post-guide.mjs
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

That cron line means 08:00 UTC, Monday to Friday. `workflow_dispatch` adds a **Run workflow** button in the Actions tab, so you can test it right now instead of waiting until morning.

## Test it

- **The Action doesn't run on schedule.** GitHub can delay scheduled runs by several minutes, and it switches them off in a repository nobody has touched for 60 days. Use the Run workflow button to check the script itself works.
- **The same guide keeps coming up.** There's no memory in this version, so a repeat is possible. With a few hundred beginner guides it's rare, but it happens.
- **Nothing posts and there's no error.** Look at the Action's log. A missing secret shows up as "Set SLACK_WEBHOOK_URL first".

## What this doesn't cover

The script doesn't remember what it posted, and it posts the same kind of guide every day. Discord works too, but it expects `{ "content": text }` and not `{ "text": text }`. And the site is rebuilt when guides change, so a guide can disappear between you picking and someone clicking. That's rare, but it can happen.

## What's next

Filter by a topic your club cares about with `g.topics.includes('Hardware')`. Or ask for `/api/v1/guides/by-program/embassy.json` to post only guides from one program. And if you'd like no repeats, save the last slug to a file and skip it next time.
