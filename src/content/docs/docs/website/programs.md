---
title: Programs
description: How to add or update a YSWS program page, what each field does, and how the weekly status check works.
---

A new YSWS program launches, and someone wants to write guides for it. Before they can, the program needs a page. Or a program ended last week and the site still says it's running. Both are small changes to one file.

## One file per program

A program is a page such as `src/content/docs/ysws/my-program.mdx`. The file name is the program's slug, which is what guides put in their `ysws` field and what the API calls it. The details go in `program:` in the front matter:

```yaml
---
title: My Program
pagefind: false
description: Build and share a project with this YSWS.
program:
  status: running
  site: https://example.com
  icon: /programs/my-program/icon.png
  logo: /programs/my-program/logo.webp
  color: "#1f2d3d"
  submit: https://example.com/submit
---

import Library from '../../../components/Library.astro';

Two sentences about the program.

## Guides

<Library ysws="my-program" />
```

Copy the body from an existing page such as `tty.mdx` and change the slug in the `<Library>` line. That line lists the program's guides. `pagefind: false` keeps the page out of the text search, since the program already shows up in the header search by name.

Put the icon and logo in `public/programs/my-program/`. After that, set a guide's `ysws` to `my-program` and the program, its sidebar entry, the badge on the guide and the API all pick it up. If a guide names a slug with no page, the build fails and lists the slugs that do exist.

## The fields

| Field | What it does |
| --- | --- |
| `status` | Required. `running`, `upcoming` or `ended`. It decides which sidebar group the program is in, the label in the Program filter and the `status` in the API. |
| `site` | The program's own website. It shows as a "Program site" link on the page. |
| `icon` | A small square picture. It's drawn in the sidebar next to the program and next to each of its guides. |
| `logo` | The program's wordmark, for the page header and its card. Without one, the header shows the icon and the name. |
| `color` | The background the icon and logo sit on, so pick one they're readable against. Without it, the site picks one from Hack Club's palette from the program's name. |
| `background` | The program's own background picture for the page header, such as `/programs/tty/background.webp`. |
| `art` | Who made the artwork. It's shown at the bottom of the program's header and returned by the API. |
| `submit` | Where to submit a project. A guide for a running program ends with a "Submit to" button that goes here. Ended and upcoming programs get no button. |
| `help` | The program's Slack help channel, as `channel` (the name) and `id` (the channel ID, which starts with `C`). |

`icon` and `logo` can be a path in `public/` or a full `https://` address. Some programs point at the picture in their own repository. A path that starts with anything else is ignored.

About `help`: the API returns it as `help: { channel, url }`, with the link built from the ID. The comment in `src/content.config.ts` says it's meant for a "Stuck?" link on the program's guides, but nothing on the site draws that link yet. If you add the link, this is the field to read.

A program with no guides still has a page, and the page says so and points at the writing docs. It's left out of the Program filter, and out of the header search too once it has ended.

## The weekly status check

Statuses go out of date. Who notices? A scheduled GitHub Action, in `.github/workflows/sync-program-status.yml`. Every Monday at 12:00 UTC it runs `scripts/sync-program-status.mjs --write`, which compares each program's `status` with Hack Club's events API at `https://hackclub.com/api/v1/events`, matched by slug. The API says `ongoing` where the site says `running`.

If any statuses differ, the Action opens a pull request on a branch called `sync-program-status`, labeled `automated`. A person reviews it. Nothing goes live on its own.

The script is careful, because the events API is useful but not always right:

- A program the API doesn't list is never changed.
- A program marked running whose end date has passed isn't changed either. It's listed as "check", for a person to look at.
- `--write` only changes a status to one the API states outright: `ongoing`, `upcoming` or `ended`.

You can run it yourself. `node scripts/sync-program-status.mjs` prints what it would change and writes nothing. Add `--write` to change the files. It looks for a line that is exactly `  status: running` (two spaces, then the word), so keep `status` on a line of its own, indented under `program:`, with no comment after it.

## What this doesn't cover

The check can't create a program. When the events API lists one you don't have, that's still a pull request from a person, with an icon, a logo and a few words about it. It also doesn't check `site`, `submit` or any picture.
