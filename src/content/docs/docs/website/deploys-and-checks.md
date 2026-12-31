---
title: Deploys and checks
description: What GitHub runs on a pull request and after a merge, how the site goes live, and what to do when a check turns red.
---

You open a pull request and a check starts. A few minutes later it's red, or green, and you'd like to know what it actually looked at. Three workflows in `.github/workflows/` do all of it, and none of them is long.

## On a pull request

`ci.yml` is called CI. It runs on every pull request and on every push to `main`. It has three jobs that run side by side, so each gets its own tick or cross: `lint`, `format` and `build`.

`lint` runs `bun run lint`, and `format` runs `bun run fmt:check`. If `format` is red, run `bun run fmt` and commit what it changes.

On a pull request, `build` checks pictures first. It lists the files under `src/content` that your pull request adds or changes, and passes them to `scripts/check-pictures.mjs`. That script fails the check for a picture file that's missing, a file over 8 MB, and a link to `private-user-images.githubusercontent.com`, which stops working after a few minutes. A picture with no alt text only gets a warning. Each problem shows up on its line in the file, in the "Files changed" tab.

Then it runs `bun install`, `bun run check` and `bun run build`. The build is the check that matters most. It fails when a guide breaks the [front matter rules](/docs/write/front-matter/#what-the-build-checks), and it fails when a page or a route throws while it's being made.

Imagine you push and the build turns red. Open the log and scroll to the last step that ran. If it's the build, the message names a file and a field, the same way it does on your computer. [Run it on your computer](/docs/website/run-it-locally/#when-the-build-fails) shows what they look like.

A green tick means the site builds. It doesn't mean the writing is right, the links and code samples work or a page looks good. A reviewer reads for those.

## After a merge

When the pull request is merged, CI runs again on `main`, and Vercel builds the site and puts it on `workshops.hackclub.com`. Vercel's settings aren't in this repository, apart from the few lines in `vercel.json`.

If you wonder why a merged change isn't on the site yet, look at the commit on GitHub. Vercel puts its own mark next to the one from CI, and the most likely answer is that the build is still running.

The dates under each guide come from git, so the build needs the whole history. Vercel fetches only the last few commits unless the project has an environment variable called `VERCEL_DEEP_CLONE` set to `true`. Without it the site still builds, and pages show no date.

The site is an ordinary Next.js app, so another host works too: `bun install`, `bun run build`, then `bun run start`.

## Pictures and the CDN

`cdn-images.yml` moves guide pictures to the Hack Club CDN. It runs after a push to `main` that touches `src/content/`, every day at 04:23 UTC, and by hand. It needs a secret called `CDN_API_KEY`, and does nothing until the repository has one. It runs after the merge, not on the pull request, because GitHub doesn't give secrets to pull requests from forks.

It uploads the pictures that sit next to guides, downloads the ones dragged into a pull request, and moves every picture that still loads from another site, like `raw.githubusercontent.com` or a program's own page. It downloads those many at once and uploads them in groups of 20. It rewrites the links in the guides to the CDN addresses, and opens a pull request called "Move guide images to cdn.hackclub.com", because `main` only takes reviewed changes. Until someone merges it, the guides keep their old links and each run updates the same pull request. Started by hand on another branch, it commits to that branch instead.

Some source sites limit how fast pictures can be downloaded. The script takes at most six at a time from one site, slows down when a site asks for it, and stops asking a site that only says no. The daily run picks up whatever was left. If some don't make it, the pull request still has the ones that did, so they aren't uploaded twice, and then the job fails so someone sees it.

A picture whose own site won't hand it over (it answers 403, say, or the site is gone) isn't a failure. The guide keeps the old link, the run lists the picture under "Refused by the source", and the script asks for it again after 30 days.

## Program statuses

`sync-program-status.yml` runs on Mondays at 12:00 UTC and opens a pull request when a program's status doesn't match Hack Club's events API. [Programs](/docs/website/programs/#the-weekly-status-check) has the details.

## The site address

`src/lib/site.ts` says the site lives at `https://workshops.hackclub.com`, unless `SITE_URL` names another address. That address ends up in canonical links, in `og:url` and in the share pictures, so set `SITE_URL` where the site is built if it lives anywhere else. It's also the base for every URL in the API. The addresses in the API docs follow it too.

## What this doesn't cover

It doesn't cover previews. A pull request from a fork may not get one until someone on the team allows it, so say what to open in the description, and add a screenshot.
