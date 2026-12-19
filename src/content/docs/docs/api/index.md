---
title: Guides API
description: Get every guide, program and topic on this site as JSON, free and with no key. Start here.
---

Everything on this site is also available as data your code can read. You can use it to make a club dashboard, a Slack or Discord bot that suggests a guide, a search box on your own site, or a printed list of guides for a workshop.

It's free, there's nothing to sign up for, and you don't need a key.

## Try it in 10 seconds

Open this link in your browser: [https://guides.dino.icu/api/v1/stats.json](https://guides.dino.icu/api/v1/stats.json). You'll see how many guides, programs and topics the site has. That's the API: plain files of JSON at web addresses.

To use it from code, fetch the address and read the JSON:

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

## How it works, in plain words

When the site is built, it also writes out a JSON file for every list (all guides, all programs, all topics) and for every single guide, program and topic. The API is just those files.

That means:

- **You can't search or filter on the server.** Download the list you need (all guides is about 600 KB), then filter it in your own code. The [examples](/docs/api/examples/) show how.
- **The data changes only when the site is rebuilt.** Every list says when in `generatedAt`.
- **You can only read.** Nothing you send changes the site.

## Pages in this section

1. [What you can get](/docs/api/endpoints/): every address, and what each one gives you.
2. [What a guide looks like](/docs/api/guides/): every field of a guide, with an example.
3. [Programs, topics and search](/docs/api/programs-and-topics/): the other kinds of records.
4. [Examples you can copy](/docs/api/examples/): short programs for common jobs.
5. [Tips and troubleshooting](/docs/api/tips/): empty fields, errors, caching and calling it from a browser.
6. [Versions, OpenAPI and licences](/docs/api/versions/): what stays stable, typed clients, and reusing guide content.

Something missing or wrong? Open an issue or a pull request on the [GitHub repository](https://github.com/fazin-ahamed/hackclub-guides).
