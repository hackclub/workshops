---
title: Versions, OpenAPI and licences
description: What stays stable in the guides API, typed clients from the OpenAPI document, and reusing guide content.
---

You build a bot on this API, it works for months, and then a field changes under it. Can that happen? Here's what we promise, how to get types so a change shows up as an error and not a surprise, and what you're allowed to do with the guides themselves.

## Versions

Every response has an `apiVersion`. The current one is `1.1.0`, and its addresses start with `/api/v1/`.

What can change inside `v1`? New fields and new endpoints can appear, so ignore any field your code doesn't know. What can't change is the existing fields: they keep their names, types and meanings. A change that removes or renames a field would come with a new path, like `/api/v2/`.

That promise is about shape, not about values. The numbers in `stats.json`, the guides in a list and the `status` of a program all change all the time, as they should. And a field that's `null` today can have a value tomorrow, such as a guide that gets a `lastChecked` date. Write your code so that neither one surprises it.

The older `/api/guides.json`, `/api/programs.json` and `/api/topics.json` are still there for apps that use them. They have fewer fields, and new code should use `/api/v1/`.

## OpenAPI

[`/api/v1/openapi.json`](/api/v1/openapi.json) describes every endpoint and the shape of every response. It's an OpenAPI 3.1 document, and most code generators can read it, so you can get a typed client without writing the types yourself. With `openapi-typescript`, for example:

```bash
npx openapi-typescript https://workshops.hackclub.com/api/v1/openapi.json -o guides-api.d.ts
```

That writes a file of TypeScript types. Use the `Guide` type from it for the records you read:

```ts
import type { components } from './guides-api';

type Guide = components['schemas']['Guide'];

const res = await fetch('https://workshops.hackclub.com/api/v1/guides.json');
const { guides } = (await res.json()) as { guides: Guide[] };

const quick = guides.filter((g) => g.minutes !== null && g.minutes <= 30);
console.log(quick.length);
```

Why bother? Because the type knows `minutes` is `number | null`. If you wrote `g.minutes <= 30` without the check, TypeScript would refuse to compile it. That's the `null <= 60` trap from [Tips and troubleshooting](/docs/api/tips/#empty-fields), caught before it runs.

The document is built from the same code that makes the files, but it's a description, not a test. If you see a response that doesn't match it, open an issue.

## Licences and credit

The API describes guides. It doesn't give you the right to reuse their text or pictures, and each guide's `license` field says what its source states. Today's values are `"CC BY-SA 4.0"` for about a third of the guides, `"CC BY-SA 4.0, code MIT"`, `"MIT"`, `"none"` and `null`. They mean different things, so read them one at a time.

- `"CC BY-SA 4.0"` lets you reuse the text if you credit the author and share what you make under the same licence.
- `"MIT"` is a permissive licence, usually for code. You keep the licence notice.
- `"CC BY-SA 4.0, code MIT"` means the first licence covers the text and the second covers the code.
- `"none"` means the source didn't state a licence we can point to. Don't assume you can copy those guides. Ask the author.
- `null` means the guide doesn't state a different licence from the site's own.

If you show guide titles and links, link back to the guide's `url` so readers can find the original. If you show a guide's content, follow its `license` and credit its `authors` and `credits`. We're describing what the field means, so check the licence text itself for the exact terms.

## What this doesn't cover

There's no deprecation schedule, because nothing has been deprecated. The promise is the one in the Versions section: removing or renaming a field would come with a new path. We haven't written down more than that.
