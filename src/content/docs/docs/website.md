---
title: Website guide
description: How to run the Hack Club Guides site on your computer, where each part lives, and how to send a code or data change.
---

You found something odd on the site. A filter shows nothing, a program says it's running when it ended last month, or you'd like the sidebar to behave differently. Can you fix it yourself? Yes, and there's less to set up than you'd think. The site is built with Astro, Starlight and Svelte, and it's fully static. The guide library and the JSON feeds are made while the site builds, so there's no server or database to run.

This section is for people changing the site's code or data. If you're writing a tutorial, go to [Write a guide](/docs/write/) instead. The JSON feeds have their own [API reference](/docs/api/), with every field.

## The short version

```sh
git clone https://github.com/fazin-ahamed/hackclub-guides.git
cd hackclub-guides
npm ci
npm run dev
```

Open the address Astro prints, usually `http://localhost:4321`. Change something, save, and the page updates. Before you open a pull request, run `npm run check` and `npm run build`. [Run it on your computer](/docs/website/run-it-locally/) explains why, and what to do when they complain.

## Which page do you need?

Pick the one that matches what you're trying to do.

| You want to | Read |
| --- | --- |
| Get the site running and send a change | [Run it on your computer](/docs/website/run-it-locally/) |
| Find the file that does a thing | [Where the files live](/docs/website/where-files-live/) |
| Change the home page's tabs, filters or links | [Home page filters](/docs/website/home-page-filters/) |
| Add a YSWS program, or fix its status | [Programs](/docs/website/programs/) |
| Change the sidebar, the header search or the docs menu | [Sidebar and search](/docs/website/sidebar-and-search/) |
| Teach the site a new kind of link, like a new video host | [Embeds and media code](/docs/website/embeds-and-media-code/) |
| Change what the JSON API returns | [How the API is built](/docs/website/how-the-api-is-built/) |
| Give guides a new front matter field | [Add a field](/docs/website/add-a-field/) |
| Understand the checks on a pull request, and how the site goes live | [Deploys and checks](/docs/website/deploys-and-checks/) |

## What this doesn't cover

Writing guides has its own section, and so does using the API from your own code. These pages are about the site itself. They also describe the code as it is today. If you change how something works and a page here stops being true, fix the page in the same pull request.

## Before you open a pull request

- [ ] The change is focused, and the description says what a reader or maintainer gets from it.
- [ ] `npm run check` and `npm run build` both pass.
- [ ] A visual change looks right in the light and dark themes and on a narrow screen, and it respects reduced-motion settings.
- [ ] A content or API change is reflected in the guide or program page and in the API docs.
- [ ] No credentials, API keys or build output are committed.

If your change alters how people contribute, update these pages too.
