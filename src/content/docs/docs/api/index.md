---
title: Guides API
description: Get every guide, program and topic on this site as JSON, free and with no key. Start here.
---

Say you run a club and you'd like a bot that suggests a beginner guide every Monday. You could copy guide titles into a spreadsheet by hand, and it would be out of date by the end of the month. Or your bot can ask this site for the list. It's free, there's nothing to sign up for, and it takes one line of code.

People use it for club dashboards, for Slack or Discord bots that suggest a guide, for a search box on their own site, and for a printed list to hand out at a workshop.

## Try it

Open [https://guides.dino.icu/api/v1/stats.json](https://guides.dino.icu/api/v1/stats.json) in your browser. You'll see how many guides, programs and topics the site has. That's the whole idea: the API is plain JSON files at web addresses.

From code, fetch the address and read the JSON:

```js
const res = await fetch('https://guides.dino.icu/api/v1/guides.json');
const { guides } = await res.json();
console.log(`There are ${guides.length} guides`);
```

```python
import json
from urllib.request import urlopen

with urlopen("https://guides.dino.icu/api/v1/guides.json") as r:
    guides = json.load(r)["guides"]
print(len(guides), "guides")
```

```bash
curl https://guides.dino.icu/api/v1/stats.json
```

If those lines don't mean much yet, [Your first request](/docs/api/your-first-request/) goes through it slowly, with no word left unexplained.

## How it works

When the site is built, it also writes a JSON file for each list (all guides, all programs, all topics) and one for every single guide, program and topic. The API is those files, sitting on a web server. There's no program answering your question. It's a file, handed over.

So what can't it do? Three things.

It can't search or filter on the server. You download the list you need (the full guide list is around 500 KB) and filter it in your own code, the way [the recipes](/docs/api/recipes/) do. It can't give you live data either. The files only change when the site is rebuilt, and every list says when that was in `generatedAt`. And it can't take writes. It's read-only, so nothing you send can change the site.

There's one more limit you should know about before you build a web page on it. The code asks for the header that lets a page on another site read the API, but the live host doesn't send it yet. Scripts, bots and servers aren't affected. Pages in a browser are. [Tips and troubleshooting](/docs/api/tips/#from-a-web-page) has the details and a way around it.

## In this section

The reference pages, in the order you'll probably want them:

1. [Your first request](/docs/api/your-first-request/): what JSON is, and four ways to ask for it.
2. [What you can get](/docs/api/endpoints/): every address, and what each one returns.
3. [What a guide looks like](/docs/api/guides/): every field of a guide, with a real example.
4. [Fields at a glance](/docs/api/field-reference/): the same fields as a lookup table, with what each looks like when it's empty.
5. [Programs, topics and search](/docs/api/programs-and-topics/): the other kinds of record.
6. [Filtering and sorting recipes](/docs/api/recipes/): a pile of copy-ready snippets, in JavaScript and Python.
7. [Examples you can copy](/docs/api/examples/): short programs for common jobs.
8. [How fresh is the data](/docs/api/how-fresh-is-the-data/): when the files change, and how to keep a copy.
9. [Tips and troubleshooting](/docs/api/tips/): empty fields, errors and calling the API from a web page.
10. [Versions, OpenAPI and licences](/docs/api/versions/): what stays stable, typed clients, and reusing guide content.

Or learn by making something. Each of these is a short guide you can finish in one sitting:

- [Build a search box](/docs/api/build-a-search-box/): one HTML file that searches every guide as you type.
- [Build a topic page](/docs/api/build-a-topic-page/): a page for your club's site with a topic and a level dropdown.
- [Post a guide a day](/docs/api/post-a-guide-a-day/): a bot that drops a beginner guide into your Slack channel every morning.
- [Make a workshop handout](/docs/api/make-a-workshop-handout/): a script that turns a topic into a list for your next meeting.
- [Get told about new guides](/docs/api/watch-for-new-guides/): a script that remembers what it saw and tells you what's new.

## What this doesn't cover

There is no API key to ask for, and there is no way to write to the site. If you want to add or fix a guide, that's a pull request, and [Write a guide](/docs/write/) is where to start. If you want to know how the API is built, [How the API is built](/docs/website/how-the-api-is-built/) is for people changing the site.

If something's missing or wrong, open an issue or a pull request on the [GitHub repository](https://github.com/fazin-ahamed/hackclub-guides).
