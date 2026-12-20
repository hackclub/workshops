---
title: Tips and troubleshooting
description: Empty fields, errors, caching and calling the guides API from a browser.
---

## Empty fields

Many guides leave fields out, so check before you use them. `difficulty`, `time`, `minutes`, `ysws`, `program`, `source`, `license`, `lastChecked`, `thumbnail`, `slides` and `video` can all be `null`. `minutes` is `null` when `time` is missing or can't be read as a length, so compare with `!== null` before you do any maths on it.

`topics`, `languages`, `tags`, `credits` and `buildNext` are arrays, and they can be empty. Test them with `.includes()` or `.length`.

Most guides have `unverified: true`. Does that mean they're wrong? No. It means nobody has put a `lastChecked` date on them yet. And a `license` other than the site's own is the licence the original source states, so read it before you reuse text or pictures.

## Errors

| What you ask for | What you get |
| --- | --- |
| A file that exists | `200 OK` with a JSON body |
| A slug that doesn't exist, like `/api/v1/guides/nope.json`, or a status other than `running`, `upcoming` or `ended` | `404 Not Found`, which may be the host's normal error page and not JSON |
| Anything but `GET` or `HEAD` | Not supported. The API only reads. |

The files are static, so there's no such thing as a bad request. A typo in the address is a 404, and that's the only error you'll meet.

## Fresh data

The files change when the site is rebuilt, which happens whenever a guide is added or changed. If you want to know whether anything is new, compare `generatedAt` with the last time you fetched.

Keep a copy in your own app. Fetching `guides.json` when the app starts, or once a day, is plenty. The responses ask caches to hold them for five minutes in the browser and an hour in a shared cache, so asking more often won't get you newer data anyway.

## From a web page

The API has no cookies and no logins, so any program can read it. A web page on another site is a different matter. Imagine you put a `fetch` in your club's page and the console fills with a CORS error. The browser only lets a page read a response from another site when the server sends an `Access-Control-Allow-Origin` header.

The site's code asks for that header (`*`, on every response), but the host has to pass it on. When this page was written, `guides.dino.icu` didn't send it, so a browser on another site shows the error. You can check what the host sends today with `curl -I https://guides.dino.icu/api/v1/stats.json`.

If you do get the error, call the API from a server or a script instead, or save a copy of the file with your own site.
