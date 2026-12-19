---
title: Tips and troubleshooting
description: Empty fields, errors, caching and calling the guides API from a browser.
---

## Some fields are empty

Many guides leave some fields out, so check before you use them:

- `difficulty`, `time`, `minutes`, `ysws`, `program`, `source`, `license`, `lastChecked`, `thumbnail`, `slides` and `video` can be `null`. `minutes` is `null` whenever `time` is missing or unusual, so compare with `!== null` before you do maths.
- `languages`, `tags`, `credits`, `buildNext` and `topics` are arrays and can be empty. Use `.includes()` on them, never `=== ''`.
- Most imported guides have `unverified: true`. This does not mean they are wrong. It means no one has reviewed them since they were added.
- A `license` other than the site's own is the source's stated license. Read it before you reuse text or pictures.

## Errors

| Situation | Response |
| --- | --- |
| A file that exists | `200 OK`, with `Content-Type: application/json; charset=utf-8` |
| A slug that does not exist, such as `/api/v1/guides/nope.json` | `404 Not Found` (the host's normal page) |
| A method other than `GET` or `HEAD` | Not answered by the API. The API has no write operations, so send only `GET` or `HEAD`. |

Because the API is static, there are no `4xx` errors for bad input. A typo in a URL is a `404`.

## How fresh the data is

The files only change when the site is rebuilt, which happens each time a guide is added or changed. Compare `generatedAt` with the last time you fetched if you need to know whether anything is new.

Keep a copy in your own app. Fetch `guides.json` once a day, or when your app starts, rather than on every page view.

## Calling it from a web page

The API doesn't use cookies or logins, so any program can read it. Whether a web page on another site can call it straight from the browser depends on the server sending the `Access-Control-Allow-Origin` header. If your browser blocks the request with a CORS error, fetch the data from your server or a script instead, or keep a copy of the file with your site.
