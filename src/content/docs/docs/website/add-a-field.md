---
title: Add a field
description: The files to change when guides need a new piece of data in their front matter, from the schema to the API docs.
---

Say a program wants every guide to say what age it's for, and writers should be able to put `age: "11 and up"` at the top of a file. That's a new field. It touches a handful of files, and if you miss one, the field works in some places and quietly doesn't in others. This page is the list.

## Where it goes

1. **The schema.** Add the field to `guideFields` in `src/content.config.ts`, with its type. Make it optional unless every existing guide could be given a value, because a required field fails the build for every guide that lacks it.

   ```ts
   age: z.string().optional(), // who the guide is for, like "11 and up"
   ```

2. **A rule, if it needs one.** Anything the build should refuse goes in the `problems` list in `getGuides()` in `src/lib/guides.ts`. Its messages name the file and say what to change, so write yours the same way. Skip this step when any value is fine.

3. **Where it's used.** If the home page needs the value, add it to the `GuideCard` type and to the object `getGuides()` returns. If a guide's page should show it, `src/overrides/PageTitle.astro` draws the facts under the title, and `src/overrides/MarkdownContent.astro` draws the credits and the end of the guide.

4. **The API, if it belongs there.** Add it to `ApiGuide` and to `guideApiRecord()` in `src/lib/api.ts`. Give it a value for every guide, using `null` when the field is missing, so clients can always rely on the key being there. Then add it to the `Guide` schema in `src/lib/openapi.ts`, in `properties` and in `required`. If search should use it, add it to `getApiSearchIndex()` and the search index schema too.

5. **The docs.** Add a row to the table on [Front matter](/docs/write/front-matter/), and to [What a guide looks like](/docs/api/guides/) and [Fields at a glance](/docs/api/field-reference/) if you added it to the API.

6. **The new-guide script, if writers should be asked.** `scripts/new-guide.mjs` asks the questions and writes the front matter. A field that isn't in the script can still be added by hand, so this step is optional.

## Check it

Put the field on one guide and run the site. Open the guide, and then open its record at `/api/v1/guides/<name>.json` to see the value. Look at one guide that doesn't have the field, and make sure the page and the record are fine without it. Run `npm run check` and `npm run build` last, since the build is where a schema mistake shows up on every guide at once.

## Keep old clients working

Prefer a new optional field over changing what an old one means. Apps already read the v1 records, and [Versions, OpenAPI and licences](/docs/api/versions/) promises that existing fields keep their names, types and meanings. Adding a key is safe. Renaming one, or changing a `string` into an array, breaks someone, and would need a `/api/v2/`.

A smaller trap: a field the sidebar needs has to be added in `astro.config.mjs` too. That file reads front matter on its own with a text match, not through the schema, so a new field is invisible to the sidebar until you teach it.

## What this doesn't cover

Filtering, paging or writing through the API would need a server, which means a hosting change and a new API design. A new field gives clients more data to filter on their own. It doesn't give the API new abilities.
