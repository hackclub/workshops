---
title: Deploys and checks
description: What GitHub runs on a pull request and after a merge, what a host needs, and what to do when a check turns red.
---

You open a pull request and a check starts. A few minutes later it's red, or green, and you'd like to know what it actually looked at. Three workflows in `.github/workflows/` do all of it, and none of them is long.

## On a pull request

`build.yml` is called Build. It runs on every pull request, on every push to `main`, and when something starts it by hand. On a pull request it does two things.

First it checks pictures. It lists the files under `src/content` that your pull request adds or changes, and passes them to `scripts/check-pictures.mjs`. That script fails the check for a picture file that's missing, a file over 8 MB, and a link to `private-user-images.githubusercontent.com`, which stops working after a few minutes. A picture with no alt text only gets a warning. Each problem shows up on its line in the file, in the "Files changed" tab.

Then it runs `npm ci`, `npm run check`, `npm run build` and `npm test`. The build is the check that matters most. It fails when a guide breaks the [front matter rules](/docs/write/front-matter/#what-the-build-checks), and it fails when a page or a route throws while it's being made. The tests then go through the built pages and fail on a link, a picture or a redirect of ours that leads nowhere.

Imagine you push and the build turns red. Open the log and scroll to the last step that ran. If it's the build, the message names a file and a field, the same way it does on your computer. [Run it on your computer](/docs/website/run-it-locally/#when-the-build-fails) shows what they look like.

A green tick means the site builds and its own links work. It doesn't mean the writing is right, the code samples work or a page looks good. A reviewer reads for those.

## What a host needs

`build.yml` checks the site but doesn't put it anywhere. The site is a Next.js app, so its host builds it: `npm ci`, `npm run build`, then `npm start`. Vercel does that by itself for every merge once the repository is connected.

Every page and API file is made during the build, so the server has little to do. It sends old addresses on to new ones, adds the headers for `/api/`, and makes smaller copies of the pictures on our CDN. That last part, the redirects and the headers are why a plain file host isn't enough.

The dates under each guide come from git, so the host needs the whole history. On Vercel, set `VERCEL_DEEP_CLONE` to `true`, or every page shows the day of the last commit.

## Pictures and the CDN

`cdn-images.yml` moves guide pictures to the Hack Club CDN. It runs after a push to `main` that touches `src/content/`, every day at 04:23 UTC, and by hand. It needs a secret called `CDN_API_KEY`. It runs after the merge, not on the pull request, because GitHub doesn't give secrets to pull requests from forks.

It uploads the pictures that sit next to guides, rewrites the links in the guides to the CDN addresses, and commits that with the message "Move guide images to cdn.hackclub.com [skip ci]". Then it starts the Build by hand, because a push made with GitHub's own token doesn't start other workflows, so the new links would otherwise wait for the next change.

Some source sites rate-limit the CDN's downloads. The script queues those pictures and tries again later, and the daily run picks up whatever was left. If some don't make it, the job still commits the ones that did, so they aren't uploaded twice, and then it fails so someone sees it.

A picture whose own site won't hand it over (it answers 403, say, or the site is gone) isn't a failure. The guide keeps the old link, the run lists the picture under "Refused by the source", and the script asks for it again after 30 days.

## Program statuses

`sync-program-status.yml` runs on Mondays at 12:00 UTC and opens a pull request when a program's status doesn't match Hack Club's events API. [Programs](/docs/website/programs/#the-weekly-status-check) has the details.

## The site address

`src/lib/site.ts` takes the site's address from `SITE_URL`, and falls back to `https://guides.dino.icu`. That address ends up in canonical links, in `og:url` and in the share pictures, so set `SITE_URL` where the site is built if it lives anywhere else. It's also the base for every URL in the API. When the site moves to another address, that line is the one to change.

## What this doesn't cover

It doesn't cover previews. Unless the host makes one for each pull request, a reviewer who wants to see your change has to run it. Say what to open in the description, and add a screenshot.
