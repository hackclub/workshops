# Maintainer notes

The records and routines behind the library: which guides are good, what was changed, what was taken off and how to keep it in order. These files are for the people who look after the site. They aren't pages on it, but they are public, like the rest of this repository.

For writing a guide or changing the code, read the docs on the site instead: [`src/content/docs/docs/`](../src/content/docs/docs/).

## Where to look

| Question | File |
| --- | --- |
| Which guides are the best? | [high-quality-guides.md](high-quality-guides.md) |
| Has someone already checked this guide, and what was decided? | [checked-guides.md](checked-guides.md) |
| What was wrong with a guide, and what was fixed? | [guide-verdicts.md](guide-verdicts.md) (177 to 556) and [cut-guide-verdicts.md](cut-guide-verdicts.md) (1 to 176) |
| Which guides were taken off, and why? | [cut-guides.csv](cut-guides.csv) |
| What did the first review score each guide? | [quality-review.csv](quality-review.csv) |
| Which guides still need work? | [guide-flags.md](guide-flags.md) |
| Which pictures are gone for good? | [lost-pictures.csv](lost-pictures.csv) |

The verdict files describe each guide as it was on the day of the check. The guide itself is what's true now.

## What "checked" means

There are two different things, and it's easy to mix them up.

- **Checked** (in [checked-guides.md](checked-guides.md)): someone read the guide and decided to keep, improve, merge or cut it. On 30 December 2026 every guide on the site had been.
- **`last_checked`** (in a guide's front matter): someone built the project by following the guide. On 30 December 2026, 83 of the 394 guides had a date. Of the 87 hardware guides, 77 had none, because they need parts or programs to try.

A read-through or a code check doesn't earn a `last_checked` date.

## What a reader is told about changes

A guide that isn't the author's own version any more has `changed: improved` (fixes and new steps) or `changed: rewritten` (mostly new text), and its page says so and links the original. On 30 December 2026, 238 guides said improved and 78 said rewritten. Keep `authors`, `source` and `license` when you edit a guide.

On the same day, 111 guides had no `license` and 81 said `none`, meaning their source states none. Don't fill one in unless the author or the source repository states it.

## Judging a guide

Judge it by whether someone can finish it today. An old date alone is fine. Look for missing setup steps, retired tools, files nobody can get, unfinished lessons and program rules that no longer make sense. Check the source history before turning a guide down for being written by AI.

A high quality guide has you build or do something real, explains why each step works, leaves nothing out and is fun to read.

## Taking a guide off

1. Delete its file in `src/content/docs/guides/` and its translations.
2. Add a line to [cut-guides.csv](cut-guides.csv). A test fails if a guide on that list comes back.
3. Send its old address somewhere useful: `src/lib/redirects.mjs` for `/guides/<name>`, and `src/lib/old-addresses.mjs` for the address it had on workshops or jams.
4. Fix links to it (`build_next`, `next` and links in the text), then run `bun run build` and `bun run test`.

A merged guide keeps its old address the same way, pointed at the guide that took it in.

## Old addresses and APIs

Other sites and bots read these, so don't change their shape.

| Address | What it answers |
| --- | --- |
| `/api/v1/*.json` | The current JSON API, described in [the API docs](../src/content/docs/docs/api/index.md) |
| `/api/guides.json`, `/api/programs.json`, `/api/topics.json` | The first version of the API |
| `/api/workshops`, `/workshops.json` | The sections of the old Workshops home page, by old workshop names |
| `/api/locales?slug=<old name>` | The languages a workshop is in |
| `/api/patterns/<old name>` | A drawn picture for a workshop |
| `/api/conduct-languages` | The languages of the code of conduct |
| `/api/share` | Takes the "We'd love to see what you've made!" form and saves it to Airtable |

guides.hackclub.com has one endpoint of its own, `GET /api/guides`: a list of `id`, `title`, `description`, `imageUrl` and `link` from Airtable. It stays on that deployment. `/api/guides` here answers with the first version of this API, which is shaped differently.

## Keeping it running

- **Pictures:** `cdn-images.yml` moves new ones to cdn.hackclub.com after a merge, and opens a pull request with the new links. It needs the `CDN_API_KEY` secret.
- **Program statuses:** `sync-program-status.yml` opens a pull request on Mondays when a status is out of date. GitHub Actions has to be allowed to open pull requests.
- **"Last updated" dates:** they come from git history, so Vercel needs `VERCEL_DEEP_CLONE=true`.
