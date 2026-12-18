---
title: "Using the Macondo API"
description: "Mint a personal API key and read your Macondo data (projects, streaks, journals) from your own scripts and tools, without session cookies."
type: guide
authors:
  - { name: "Macondo" }
ysws: macondo
topics: [Web]
difficulty: beginner
time: "20 minutes"
source: "https://macondo.hackclub.com/docs/api-keys"
---

[Back to farm](https://macondo.hackclub.com/dashboard?from=fade)Search docs…`⌘K`

Sections

Start Here2

- [Read Me](https://macondo.hackclub.com/docs)
- [How the program works](https://macondo.hackclub.com/docs/still-stuck)

Your Project5

- [What's a Good Project?](https://macondo.hackclub.com/docs/resources)
- [How Levels Work](https://macondo.hackclub.com/docs/how-levels-work)
- [What to Build](https://macondo.hackclub.com/docs/what-to-build)
- [Collaborators](https://macondo.hackclub.com/docs/collaborators)
- [Fix My Project](https://macondo.hackclub.com/docs/fix-my-project)

Software3

- [Software Setup](https://macondo.hackclub.com/docs/environment)
- [Hackatime](https://macondo.hackclub.com/docs/hackatime)
- [Free AI and Hosting](https://macondo.hackclub.com/docs/free-resources)

Hardware4

- [Tools and Software](https://macondo.hackclub.com/docs/hardware-setup)
- [Good Journaling](https://macondo.hackclub.com/docs/journals)
- [Sourcing Parts](https://macondo.hackclub.com/docs/sourcing-parts)
- [Design Tips](https://macondo.hackclub.com/docs/design-tips)

Guides12

- [Guided Projects](https://macondo.hackclub.com/docs/guided-projects)
- [Build a Devboard](https://macondo.hackclub.com/docs/build-a-devboard)
- [How to Make a Flight Controller](https://macondo.hackclub.com/docs/flight-controller)
- [Make a Minecraft Mod, Get Free Minecraft](https://macondo.hackclub.com/docs/minecraft-modding)
- [Learn how to use an API](https://macondo.hackclub.com/docs/api-homepage)
- [Get Your Own Domain](https://macondo.hackclub.com/docs/pull-request-guide)
- [Hosting on Nest](https://macondo.hackclub.com/docs/nest-guide)
- [Using the Macondo API](https://macondo.hackclub.com/docs/api-keys)
- [USB Hub](https://macondo.hackclub.com/docs/usb-hub)
- [Schematics](https://macondo.hackclub.com/docs/usb-hub/schematics)
- [PCB](https://macondo.hackclub.com/docs/usb-hub/pcb)
- [Ordering](https://macondo.hackclub.com/docs/usb-hub/ordering)

"Shipping"3

- [What is Shipping?](https://macondo.hackclub.com/docs/what-is-shipping)
- [Shipping Your Design](https://macondo.hackclub.com/docs/submitting-design)
- [Shipping Your Build](https://macondo.hackclub.com/docs/submitting-build)

Rewards2

- [Earning Gold](https://macondo.hackclub.com/docs/currency)
- [The Shop](https://macondo.hackclub.com/docs/shop)

Help2

- [I Need Help](https://macondo.hackclub.com/docs/help)
- [FAQ](https://macondo.hackclub.com/docs/faq)

[Back to farm](https://macondo.hackclub.com/dashboard?from=fade)Search docs…`⌘K`

Sections

Start Here2

- [Read Me](https://macondo.hackclub.com/docs)
- [How the program works](https://macondo.hackclub.com/docs/still-stuck)

Your Project5

- [What's a Good Project?](https://macondo.hackclub.com/docs/resources)
- [How Levels Work](https://macondo.hackclub.com/docs/how-levels-work)
- [What to Build](https://macondo.hackclub.com/docs/what-to-build)
- [Collaborators](https://macondo.hackclub.com/docs/collaborators)
- [Fix My Project](https://macondo.hackclub.com/docs/fix-my-project)

Software3

- [Software Setup](https://macondo.hackclub.com/docs/environment)
- [Hackatime](https://macondo.hackclub.com/docs/hackatime)
- [Free AI and Hosting](https://macondo.hackclub.com/docs/free-resources)

Hardware4

- [Tools and Software](https://macondo.hackclub.com/docs/hardware-setup)
- [Good Journaling](https://macondo.hackclub.com/docs/journals)
- [Sourcing Parts](https://macondo.hackclub.com/docs/sourcing-parts)
- [Design Tips](https://macondo.hackclub.com/docs/design-tips)

Guides12

- [Guided Projects](https://macondo.hackclub.com/docs/guided-projects)
- [Build a Devboard](https://macondo.hackclub.com/docs/build-a-devboard)
- [How to Make a Flight Controller](https://macondo.hackclub.com/docs/flight-controller)
- [Make a Minecraft Mod, Get Free Minecraft](https://macondo.hackclub.com/docs/minecraft-modding)
- [Learn how to use an API](https://macondo.hackclub.com/docs/api-homepage)
- [Get Your Own Domain](https://macondo.hackclub.com/docs/pull-request-guide)
- [Hosting on Nest](https://macondo.hackclub.com/docs/nest-guide)
- [Using the Macondo API](https://macondo.hackclub.com/docs/api-keys)
- [USB Hub](https://macondo.hackclub.com/docs/usb-hub)
- [Schematics](https://macondo.hackclub.com/docs/usb-hub/schematics)
- [PCB](https://macondo.hackclub.com/docs/usb-hub/pcb)
- [Ordering](https://macondo.hackclub.com/docs/usb-hub/ordering)

"Shipping"3

- [What is Shipping?](https://macondo.hackclub.com/docs/what-is-shipping)
- [Shipping Your Design](https://macondo.hackclub.com/docs/submitting-design)
- [Shipping Your Build](https://macondo.hackclub.com/docs/submitting-build)

Rewards2

- [Earning Gold](https://macondo.hackclub.com/docs/currency)
- [The Shop](https://macondo.hackclub.com/docs/shop)

Help2

- [I Need Help](https://macondo.hackclub.com/docs/help)
- [FAQ](https://macondo.hackclub.com/docs/faq)

Guides

<details>

<summary>On this page</summary>

</details>

# Using the Macondo API

Want to build a dashboard, a stats bot, or a script on top of your Macondo account? Personal API keys give your tools programmatic access without borrowing your browser's session cookie (which expires after 30 days).

## Get a key

1. Go to [your API keys page](https://macondo.hackclub.com/settings/api-keys) (also linked from your profile under Linked Accounts).
2. Give the key a label that says what it's for, for example the name of your tool.
3. Pick an expiry, or leave it at "Never".
4. Copy the key immediately. It is shown exactly once; Macondo only stores a hash of it.

Keys look like `macondo_pat_...`. You can have up to 5 active keys, and you can revoke any of them at any time from the same page.

## Make requests

Send the key as a bearer token in the `Authorization` header:

```bash
curl -H "Authorization: Bearer macondo_pat_YOUR_KEY" \
  https://macondo.hackclub.com/api/auth/me
```

The endpoints are the same ones the site itself uses, so anything you see the site fetch, your key can read too. A few useful starting points:

- `/api/auth/me`: who you are, streak counters, account flags
- `/api/projects`: your projects
- `/api/projects/{id}`: one project, including journals
- `/api/profile/streaks`: your streak and freeze state

Because these are the site's own endpoints, response shapes can change without notice. Build defensively.

## What keys can and cannot do

- **Read-only.** Only `GET` requests work. A key can never buy shop items, ship a project, edit journals, or delete anything.
- **Your account only.** The key acts as you and sees what you can see.
- **No staff or admin surfaces.** Internal endpoints always reject keys.
- **No home addresses.** `/api/auth/me` withholds your PII locker addresses when called with a key.

## Rate limits

Each key gets 20 requests per 5 seconds and 60 requests per minute. Beyond that you get a `429` response with a `Retry-After` header telling you how long to back off.

## If a key leaks

Treat keys like passwords. If one ends up in a public repo or a log file, revoke it on [the API keys page](https://macondo.hackclub.com/settings/api-keys) right away; revocation takes effect within seconds. Then mint a fresh one.

[←Hosting on Nest](https://macondo.hackclub.com/docs/nest-guide) [USB Hub→](https://macondo.hackclub.com/docs/usb-hub)

EN

```json
{"@context":"https://schema.org","@graph":[{"@id":"https://macondo.hackclub.com/#website","@type":"WebSite","description":"Make personal projects. Win free prizes.","inLanguage":"en","name":"Macondo","url":"https://macondo.hackclub.com/","publisher":{"@id":"https://macondo.hackclub.com/#identity"},"workTranslation":[{"@id":"https://macondo.hackclub.com/#website"},{"@id":"https://macondo.hackclub.com/#website"}]},{"@id":"https://macondo.hackclub.com/docs/api-keys#webpage","@type":"WebPage","description":"Mint a personal API key and read your Macondo data (projects, streaks, journals) from your own scripts and tools, without session cookies.","name":"Using the Macondo API","url":"https://macondo.hackclub.com/docs/api-keys","isPartOf":{"@id":"https://macondo.hackclub.com/#website"},"potentialAction":[{"@type":"ReadAction","target":["https://macondo.hackclub.com/docs/api-keys"]}],"primaryImageOfPage":{"@id":"https://macondo.hackclub.com/#logo"}},{"@id":"https://macondo.hackclub.com/#identity","@type":"Organization","name":"Macondo","url":"https://macondo.hackclub.com","logo":{"@id":"https://macondo.hackclub.com/#logo"},"sameAs":["https://hackclub.com","https://github.com/hackclub"]},{"@id":"https://macondo.hackclub.com/docs/api-keys#article","@type":"Article","description":"Mint a personal API key and read your Macondo data (projects, streaks, journals) from your own scripts and tools, without session cookies.","headline":"Using the Macondo API","inLanguage":"en","thumbnailUrl":"https://macondo.hackclub.com/og-macondo.webp","author":{"@id":"https://macondo.hackclub.com/#identity"},"image":{"@id":"https://macondo.hackclub.com/#/schema/image/1"},"isPartOf":{"@id":"https://macondo.hackclub.com/docs/api-keys#webpage"},"mainEntityOfPage":{"@id":"https://macondo.hackclub.com/docs/api-keys#webpage"},"publisher":{"@id":"https://macondo.hackclub.com/#identity"}},{"@id":"https://macondo.hackclub.com/#logo","@type":"ImageObject","caption":"Macondo","contentUrl":"https://macondo.hackclub.com/android-chrome-512x512.webp","inLanguage":"en","url":"https://macondo.hackclub.com/android-chrome-512x512.webp"},{"@id":"https://macondo.hackclub.com/#/schema/image/1","@type":"ImageObject","contentUrl":"https://macondo.hackclub.com/og-macondo.webp","inLanguage":"en","url":"https://macondo.hackclub.com/og-macondo.webp"}]}
```

---

*First published on [macondo.hackclub.com](https://macondo.hackclub.com/docs/api-keys). Moved here with small layout changes.*
