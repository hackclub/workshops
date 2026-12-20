---
title: Versions, OpenAPI and licences
description: What stays stable in the guides API, typed clients from the OpenAPI document, and reusing guide content.
---

## Versions

Every response has an `apiVersion`. The current one is `1.0.0`, and its addresses start with `/api/v1/`.

What can change inside `v1`? New fields and new endpoints can appear, so ignore any field your code doesn't know. What can't change is the existing fields: they keep their names, types and meanings. A change that removes or renames a field would come with a new path, like `/api/v2/`.

The older `/api/guides.json`, `/api/programs.json` and `/api/topics.json` are still there for apps that use them. They have fewer fields, and new code should use `/api/v1/`.

## OpenAPI

[`/api/v1/openapi.json`](/api/v1/openapi.json) describes every endpoint and the shape of every response. Most code generators can read it, so you can get a typed client without writing the types yourself. With `openapi-typescript`, for example:

```bash
npx openapi-typescript https://guides.dino.icu/api/v1/openapi.json -o guides-api.d.ts
```

## Licences and credit

The API describes guides. It doesn't give you the right to reuse their text or pictures, and each guide's `license` field says what its source states.

If you show guide titles and links, link back to the guide's `url` so readers can find the original. If you show a guide's content, follow its `license` and credit its `authors` and `credits`.
