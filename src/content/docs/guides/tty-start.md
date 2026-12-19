---
title: "tty: Start here"
description: "Start here for tty: pick a terminal project, track your hours and ship your first app."
topics: [Terminal]
difficulty: beginner
time: "1-3 days"
source: https://github.com/hackclub/tty/blob/main/guides/start.mdx
license: MIT
ysws: tty
credits:
  - { name: "Hack Club", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/tty" }
finish: false
---

tty is a Hack Club program for teens 18 and under. You build a terminal app, track your time with Hackatime, ship it for review, and every approved hour earns shells you can spend on prizes in the shop.

## 1. Pick something to build

Anything that runs in a terminal counts: a game, a dev tool, a system monitor, a client for a web service, text-mode art, a utility you wish existed. If you are stuck, open [ideas](/guides/ideas). Pick something you can get running in a few hours, then grow it.

It has to be your own work. Following a tutorial without changing it, copying someone else's project, or building something for a school assignment does not count.

## 2. Install and link Hackatime

Hackatime counts the time you spend coding. It works with almost every editor and with plain terminals, not only VS Code.

1. Sign in at https://hackatime.hackclub.com with your Hack Club account.
2. Follow the setup page there. It gives you an API key and a one-line install command for your OS.
3. Pick your editor on the WakaTime plugin list: https://wakatime.com/plugins . Vim, Neovim, Emacs, JetBrains, Zed, Helix and more are covered. Point the plugin at Hackatime by using the config the setup page gives you (`~/.wakatime.cfg`).
4. Terminal editors with no plugin can use `wakatime-cli` or the terminal tracker from the same page.
5. Code for a minute, then check that your project shows up on the Hackatime dashboard. If it does not, fix it now, not after ten hours of work.

Docs: https://hackatime.hackclub.com/docs

Then connect Hackatime on tty from `/me` so your projects can be picked when you ship.

## 3. Build it

Commit often. Reviewers look at your history, and small steady commits are the best proof that the time was real. Do not leave the editor running while you are away, and do not fake heartbeats. Fabricated time is rejected.

## 4. Does AI-written code count?

Yes, if you say so. AI tools are allowed, but you must declare them when you create the project. Hours that were AI-assisted count at one third. A project generated in one prompt with no testing or iteration is not eligible at all. What matters is that you did real work, it runs, and you learned something.

## 5. Make a valid playable link

The playable link is where a reviewer goes to run your app. It cannot be a video, and it should not require building from source. For a terminal app, use one of these:

- a package on npm, crates.io, PyPI or Homebrew, with the install command in the README, for example `npx yourapp`, `cargo install yourapp`, `pipx install yourapp`
- a GitHub release with a prebuilt binary for at least one platform, plus install steps (download, `chmod +x`, run)
- a web page that runs your app in the browser

A release page that only contains source code is not enough. The app only needs to work on one platform. Test the link on a clean machine or in a fresh directory before you submit.

## 6. Take the screenshot

Show your app running in a terminal, with real content on screen, not the code and not a mock-up. If it is a game, show it mid-game. If it is a tool, show it doing its job. Crop to the terminal.

## 7. README and licence

Your code repo must be public. The README should say what the app is, show the screenshot, give install steps and basic usage. Add an open-source licence (MIT is fine) so others can use it. Shipping is refused until the repo is public on GitHub, GitLab or Codeberg and has a licence and a README of at least 200 bytes that you wrote yourself. Make sure the repo has no secrets in it.

## 8. Create the project and ship it

In the terminal at `/terminal`, run `hc projects`, or go to `/me/projects`. Fill in:

- name and description
- code repo link
- playable link
- screenshot
- the Hackatime projects you worked in
- the AI declaration

Then ship it for review.

## 9. How review works

Review has two steps. First, a reviewer checks that your app works and that the links and screenshot are real. Second, a reviewer sets the approved hours, looking at your Hackatime time, your commits and what the project does. If something is wrong, you get notes and can fix it and ship again. Once you ship, your projects page and `hc projects` show your place in the queue and an estimate of the wait. It is only an estimate based on how fast reviewers have been working lately, and it gets longer when many projects are waiting. Projects with at least 10 tracked hours at ship time are reviewed first.

The approved hours can be lower than what Hackatime recorded, for example when the project is small for the time claimed or when AI wrote much of it.

## 10. Shells and the shop

Every approved hour earns 5 shells. Events, like a launch week, are challenges: pick the challenge on your project and the hours you track during it earn extra shells (for example 7 instead of 5), even if your project is approved after the challenge ends. The rate when you ship a project is locked in for that project. Prices depend on your region. See the prizes with `hc prizes`, check your balance with `hc balance`, and track orders with `hc orders`.

## 11. Bring a friend

Share your link from `/me/refer` (or `hc refer`). A referral becomes active once that friend has 2 approved hours.

## Stuck?

Ask in #tty on the Hack Club Slack, or open `hc chat` in the terminal.

Adapted from the original guide by Hack Club ([source](https://github.com/hackclub/tty/blob/main/guides/start.mdx)), copyright (c) 2026 Hack Club. The source [MIT License](/licenses/tty-MIT.txt) is included here.
