---
title: Run it on your computer
description: Start the site, check it, build it, and send a change as a pull request.
---

You've cloned the repository and you'd like to see the site on your own screen before you touch anything. It takes four commands and no accounts.

## What you need

[Bun](https://bun.sh), Node and Git. GitHub builds the site with Node 22, so use that or something newer. There's no database to install and no API key to find, because the guide library and the JSON feeds are made while the site builds.

## Start the site

```sh
git clone https://github.com/hackclub/workshops.git
cd workshops
bun install
bun run dev
```

Open `http://localhost:4321`. Edit a page or a component and the browser updates when you save. After you edit a guide, refresh the page.

`bun install` reads `bun.lock`, so you get the same versions as the build on GitHub. If you add or change a dependency, commit the new `bun.lock` too, because the check on your pull request stops when it doesn't match `package.json`.

One thing surprises people. The header search finds words inside guides with an index that only the build makes. Before your first build it still matches titles, topics, languages, tags and programs, but the "Inside guides" part stays empty. [Sidebar and search](/docs/website/sidebar-and-search/#search) says how. To try the finished site, run `bun run build` and then `bun run start`.

## Check and build

Before a pull request, run these four:

```sh
bun run lint
bun run check
bun run build
bun run test
```

`bun run lint` finds common React and Next.js slips. `bun run check` has TypeScript look for mistakes in the code. `bun run build` makes every page and every API file into `.next/`, and then the search index. It also stops if a guide breaks the [front matter rules](/docs/write/front-matter/#what-the-build-checks). `bun run test` (not `bun test`, which starts Bun's own test runner) looks through the built site for links, pictures and redirects that lead nowhere.

GitHub runs all four on every pull request.

## When the build fails

Imagine you push a new guide and the build stops with this:

```txt
Some guides need fixing:
  src/content/docs/guides/my-guide.md: add time, like "2 hours"
```

The message names the file and what to change. The same check catches a missing `difficulty` or `topics`, a `ysws` that isn't a program (it lists the programs that do exist), a `build_next` that names a guide that isn't there, and a link guide with a missing or wrong `url`. Fix the line and run the build again.

It doesn't catch everything. A typo in a topic name goes straight through, and so does a link to another site that no longer works. Those need a person.

## The other scripts

`new-guide`, `update-guide` and `check-pictures` are for people writing guides, and [Write a guide](/docs/write/) covers them. `upload-images` moves pictures to the Hack Club CDN. It needs a CDN key and runs by itself in GitHub Actions after a merge, so you shouldn't need it. `bun run icons` rewrites the icons in `public/icons/kubai/`.

Some scripts aren't in `package.json` because you run them rarely. `scripts/build-demos.mjs` builds the finished examples in `examples/` into `public/demos/`. `scripts/sync-program-status.mjs` checks program statuses, and [Programs](/docs/website/programs/#the-weekly-status-check) explains it.

## Send a change

1. Fork the repository on GitHub and clone your fork. If you already have write access, work from your own checkout.
2. Make a branch:

   ```sh
   git switch -c fix-sidebar-icon
   ```

3. Make the change, then run `bun run lint`, `bun run check`, `bun run build` and `bun run test`.
4. Commit, push, and open a pull request against `main` on `hackclub/workshops`. Say what changed, and add screenshots if people will see it.

A new or updated tutorial follows the [Write a guide](/docs/write/) steps instead. For a code or API change, name the page or endpoint it touches, so the reviewer knows what to open.

## What this doesn't cover

It doesn't say how to deploy. You don't, because merging to `main` does it. [Deploys and checks](/docs/website/deploys-and-checks/) tells you what happens after you merge.
