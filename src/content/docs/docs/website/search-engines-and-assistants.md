---
title: Search engines and assistants
description: What the site gives Google, other search engines and programs that read the web, and where each piece comes from.
---

Somebody types "hack club arduino blink" into a search box. Or they ask an assistant for a beginner Hack Club guide. Either way, the site only helps if the thing reading it can understand what a page is. So we give them a few things to read, and none of them need any work from a guide writer.

## For search engines

Every page already has a title, a description, a canonical link and a share picture. On top of that, `src/lib/head.ts` makes structured data for each page, as JSON-LD.

- A **guide** is marked as learning material, with its level, how long it takes, who wrote it, its topics and languages, its licence and the date someone last checked it.
- Each guide also has a breadcrumb: the site, then its main topic, then the guide.
- The **home page** says it's a site you can search, and tells search engines how a search link is built (`/?q=...`). It also gives the site's older name, Hack Club Guides, so people who search for that still find it.
- The **questions** at the end of the home page are marked as questions and answers. Google stopped showing those under a result, but other search engines and assistants can still read them. They live in `src/lib/questions.ts`.
- A **program page** says it's a collection of guides about that program.

A page also gets a `keywords` meta tag that includes "Hack Club", so people who spell it `hackclub` still land here. Most search engines ignore that tag, but it costs nothing.

`/guides/` lists every guide on one page. The home page fetches most of its cards with a script after it loads, which a search engine may not wait for, so that plain list is how it reaches them all.

`src/app/sitemap.ts` makes the sitemap at build time, and `/robots.txt` points to it. Link guides, the ones that only open another site, don't get structured data, since the page isn't the content.

## For programs and assistants

- `/llms.txt` is a short map of the site: what it is, the questions from the home page with their answers, the topics, every program and every guide with its description.
- `/llms-full.txt` is all the docs in one file, so a program can read how the site and the API work in one request.
- Every guide, program and docs page has a Markdown copy at its own address plus `.md`, like `/guides/blink.md`. It leaves out the menus and the page around it, which is what most tools want.
- A page links to its Markdown copy in the head with `rel="alternate"`, and a guide also links to its JSON from the [API](/docs/api/).

The Markdown copies come from `src/app/md/`, and `llms.txt`, `llms-full.txt` and `robots.txt` from the files with those names in `src/app/`. They read the same content as the site, so nothing here goes stale.

## What this doesn't do

It doesn't make a page rank higher. Structured data helps a search engine understand a page, and the ranking is still up to the search engine. We also haven't checked the markup in a validator against the live site yet, so treat that as the next thing to try.

Guides can still help themselves. A clear title, a one-sentence description that says what you'll make, and the right topics and languages are what search engines and people both read first.
