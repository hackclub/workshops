---
title: "Get your own domain"
description: "Claim a free hackclub subdomain for your project by opening one pull request to the hackclub/dns repo. No prior GitHub experience needed."
type: guide
authors:
  - { name: "Macondo" }
ysws: macondo
topics: [Web]
difficulty: beginner
time: "30 minutes"
source: "https://macondo.hackclub.com/docs/pull-request-guide"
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

# How to Get Your Own Domain

Want a custom domain like `yourname.dino.icu` for your project? Hack Club gives every member free subdomains through the [hackclub/dns](https://github.com/hackclub/dns) repo on GitHub. All you have to do is open a pull request, and this guide walks you through every click.

Never opened a pull request before? That is completely fine. You do not need to know Git or use the command line. Everything here happens in your browser, and we go one step at a time.

## TL;DR

- **What you will do:** fork the `hackclub/dns` repo, add one line for your subdomain, and open a pull request. A maintainer merges it and your domain goes live.
- **What you need:** a [GitHub account](https://github.com) and a deployed project to point the domain at.
- **How long:** about five minutes of editing, then a day or two for a volunteer to review.

## What You'll Need

- A [GitHub account](https://github.com)
- A deployed project you want to point your domain to (a website, app, etc.)

## Step 1: Fork the Repo

Go to [github.com/hackclub/dns](https://github.com/hackclub/dns).

Click the **Fork** button in the top right corner. This creates your own copy of the repo under your GitHub account.

## Step 2: Edit the File

After forking, you'll be on your copy of the repo. You can edit files directly in your browser.

Open the `dino.icu.yaml` file and click the pencil icon to edit it.

Find the right spot **alphabetically** based on your subdomain name and add your entry:

```yaml
yourname: # your-email@example.com U012AB345CD
  - type: CNAME
    value: your-deployment-url.vercel.app.
```

- Replace `yourname` with the subdomain you want (e.g., `hello` gives you `hello.dino.icu`)
- Replace `your-deployment-url.vercel.app.` with where your site is hosted. **Don't forget the `.` at the end!**
- If you're using an IP address instead of a domain, change `type: CNAME` to `type: A`
- Add your contact info in the comment: an email address, Slack member ID, or both

## Step 3: Commit Your Changes

Scroll down and you'll see the **Commit changes** section. Write a short message describing what you did, like "Add yourname.dino.icu".

Make sure **"Create a new branch for this commit and start a pull request"** is selected, then click **Propose changes**.

## Step 4: Open the Pull Request

GitHub will take you to the pull request page. You'll see your changes compared against the original repo.

- Add a title (e.g., "Add yourname.dino.icu")
- Optionally add a description
- Click **Create pull request**

That's it! Someone with contributor access will review your PR and merge it. Once merged, your domain will go live.

If a reviewer asks for changes, commit to your fork instead of closing the PR and opening a new one. Your existing PR automatically picks up new commits on the same branch.

## Vercel Users

If your site is hosted on Vercel, you'll need to verify the domain by adding a TXT record too. Vercel will show you a verification value. Add it like this:

```yaml
_vercel:
  ttl: 600
  type: TXT
  values:
    - vc-domain-verify=yourname.dino.icu,abc123def456
```

## Common Record Types

| Hosting | Record Type | Example Value |
| --- | --- | --- |
| Vercel | CNAME | `cname.vercel-dns.com.` |
| Netlify | CNAME | `your-site.netlify.app.` |
| GitHub Pages | CNAME | `yourusername.github.io.` |
| Nest / Custom Server | A | `123.45.67.89` |

CNAME values need a `.` at the end. A records (IP addresses) do not. Getting this wrong is one of the most common review-bounce reasons.

## Tips

- **Add your entry alphabetically.** Find where your subdomain name fits in the file and insert it there.
- **Keep changes small.** One subdomain per PR. Don't bundle unrelated changes.
- **Be patient.** Maintainers are volunteers. Give them a day or two to review.
- **Check for errors.** Some repos have automated checks that run on your PR. If they fail, read the error and fix it.

Ask in **#macondo-help** on the [Hack Club Slack](https://slack.hackclub.com). Include your fork URL and what you have already tried.

[←Learn how to use an API](https://macondo.hackclub.com/docs/api-homepage) [Hosting on Nest→](https://macondo.hackclub.com/docs/nest-guide)

EN

```json
{"@context":"https://schema.org","@graph":[{"@id":"https://macondo.hackclub.com/#website","@type":"WebSite","description":"Make personal projects. Win free prizes.","inLanguage":"en","name":"Macondo","url":"https://macondo.hackclub.com/","publisher":{"@id":"https://macondo.hackclub.com/#identity"},"workTranslation":[{"@id":"https://macondo.hackclub.com/#website"},{"@id":"https://macondo.hackclub.com/#website"}]},{"@id":"https://macondo.hackclub.com/docs/pull-request-guide#webpage","@type":"WebPage","description":"Claim a free hackclub subdomain for your project by opening one pull request to the hackclub/dns repo. No prior GitHub experience needed.","name":"Get Your Own Domain","url":"https://macondo.hackclub.com/docs/pull-request-guide","isPartOf":{"@id":"https://macondo.hackclub.com/#website"},"potentialAction":[{"@type":"ReadAction","target":["https://macondo.hackclub.com/docs/pull-request-guide"]}],"primaryImageOfPage":{"@id":"https://macondo.hackclub.com/#logo"}},{"@id":"https://macondo.hackclub.com/#identity","@type":"Organization","name":"Macondo","url":"https://macondo.hackclub.com","logo":{"@id":"https://macondo.hackclub.com/#logo"},"sameAs":["https://hackclub.com","https://github.com/hackclub"]},{"@id":"https://macondo.hackclub.com/docs/pull-request-guide#article","@type":"Article","description":"Claim a free hackclub subdomain for your project by opening one pull request to the hackclub/dns repo. No prior GitHub experience needed.","headline":"Get Your Own Domain","inLanguage":"en","thumbnailUrl":"https://macondo.hackclub.com/og-macondo.webp","author":{"@id":"https://macondo.hackclub.com/#identity"},"image":{"@id":"https://macondo.hackclub.com/#/schema/image/1"},"isPartOf":{"@id":"https://macondo.hackclub.com/docs/pull-request-guide#webpage"},"mainEntityOfPage":{"@id":"https://macondo.hackclub.com/docs/pull-request-guide#webpage"},"publisher":{"@id":"https://macondo.hackclub.com/#identity"}},{"@id":"https://macondo.hackclub.com/#logo","@type":"ImageObject","caption":"Macondo","contentUrl":"https://macondo.hackclub.com/android-chrome-512x512.webp","inLanguage":"en","url":"https://macondo.hackclub.com/android-chrome-512x512.webp"},{"@id":"https://macondo.hackclub.com/#/schema/image/1","@type":"ImageObject","contentUrl":"https://macondo.hackclub.com/og-macondo.webp","inLanguage":"en","url":"https://macondo.hackclub.com/og-macondo.webp"}]}
```

---

*First published on [macondo.hackclub.com](https://macondo.hackclub.com/docs/pull-request-guide). Moved here with small layout changes.*
