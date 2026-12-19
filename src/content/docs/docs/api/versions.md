---
title: Versions, OpenAPI and licences
description: What stays stable in the guides API, typed clients from the OpenAPI document, and reusing guide content.
---

## Versions

Every response has an `apiVersion`. The current version is `1.0.0`, and its path is `/api/v1/`.

- Within a version, new fields and new endpoints may be added. Your code should ignore fields it does not know.
- Existing fields keep their names and meanings within `v1`. A change that removes or renames a field would come with a new version path.
- The older unversioned feeds at `/api/guides.json`, `/api/programs.json` and `/api/topics.json` remain for existing users. They have a smaller shape. New code should use `/api/v1/`.

## Typed clients with OpenAPI

[`/api/v1/openapi.json`](/api/v1/openapi.json) describes every endpoint and its response. Most code generators can read it, so you can create a typed client without writing the types by hand. For example, with `openapi-typescript`:

```bash
npx openapi-typescript https://guides.dino.icu/api/v1/openapi.json -o guides-api.d.ts
```

## Licences and credit

The API describes guides; it does not give you the rights to their pictures or text. Each guide's `license` field says what the source states. When you show guide titles and links, link back to `url` so readers can find the original. When you show a guide's content, follow the license in `license` and credit the `authors` and `credits`.
