---
title: Guides API
description: Get every guide, program and topic on this site as JSON, free and with no key. Start here.
---

Everything on this site is also available as data your code can read. People use it for club dashboards, for Slack or Discord bots that suggest a guide, for a search box on their own site, or for a printed list of guides to hand out at a workshop. It's free and there's nothing to sign up for.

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

## How it works

When the site is built, it also writes a JSON file for each list (all guides, all programs, all topics) and one for every single guide, program and topic. The API is those files, sitting on a web server.

So what can't it do? Three things.

It can't search or filter on the server. You download the list you need (the full guide list is around 600 KB) and filter it in your own code, the way the [examples](/docs/api/examples/) do. It can't give you live data either: the files only change when the site is rebuilt, and every list says when that was in `generatedAt`. And it can't take writes. It's read-only, so nothing you send can change the site.

## In this section

1. [What you can get](/docs/api/endpoints/): every address, and what each one returns.
2. [What a guide looks like](/docs/api/guides/): every field of a guide, with a real example.
3. [Programs, topics and search](/docs/api/programs-and-topics/): the other kinds of record.
4. [Examples you can copy](/docs/api/examples/): short programs for common jobs.
5. [Tips and troubleshooting](/docs/api/tips/): empty fields, errors, caching and calling the API from a web page.
6. [Versions, OpenAPI and licences](/docs/api/versions/): what stays stable, typed clients, and reusing guide content.

If something's missing or wrong, open an issue or a pull request on the [GitHub repository](https://github.com/fazin-ahamed/hackclub-guides).
