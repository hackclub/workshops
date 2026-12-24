---
title: Tips and troubleshooting
description: Empty fields, errors, caching and calling the guides API from a browser.
---

Your program ran fine yesterday and today it throws an error you don't understand. Or it runs, and a title comes out as `undefined`. Nearly every problem with this API is one of the four on this page: a field that was empty, an address with a typo, a copy that's out of date, or a browser rule.

## Empty fields

Many guides leave fields out, so check before you use them. `difficulty`, `time`, `minutes`, `ysws`, `program`, `source`, `license`, `lastChecked`, `thumbnail`, `slides` and `video` can all be `null`. `external` is `null` for every guide except the link guides. `minutes` is `null` when `time` is missing or can't be read as a length, so compare with `!== null` before you do any maths on it.

`topics`, `languages`, `tags`, `credits` and `buildNext` are arrays, and they can be empty. Test them with `.includes()` or `.length`. Nearly half the guides have an empty `languages` list.

Here's the trap people hit most. Say you want guides of an hour or less, and you write `g.minutes <= 60`. In JavaScript, `null <= 60` is `true`, so a guide with no time sneaks in. The same filter in Python raises an error, because `None <= 60` isn't allowed. Check for `null` first in both.

Then there's a rarer one. A `time` can be text that isn't a time at all. One guide has `"n/a"`, and its `minutes` is `null`. Show `time` to readers and sort on `minutes`, and the two won't clash.

Most guides have `unverified: true`. Does that mean they're wrong? No. It means nobody has put a `lastChecked` date on them yet. And a `license` other than the site's own is the licence the original source states, so read it before you reuse text or pictures.

[Fields at a glance](/docs/api/field-reference/) has a table of which field can be empty and how often.

## Errors

| What you ask for | What you get |
| --- | --- |
| A file that exists | `200 OK` with a JSON body |
| A slug that doesn't exist, like `/api/v1/guides/nope.json`, or a status other than `running`, `upcoming` or `ended` | `404 Not Found`. The body is the site's normal "Page not found" page, as HTML, not JSON. |
| An address without `.json`, or with a slash on the end | `404` |
| A slug in capitals, like `/api/v1/topics/Hardware.json` | `404`. Slugs are lower case. |
| `http://` instead of `https://` | A redirect to the `https://` address |
| Anything but `GET` or `HEAD` | Not part of the API. The live host answers a `POST` with the same file and changes nothing. |

The files are static, so there's no such thing as a bad request. A typo in the address is a 404, and that's the only error the server itself gives you. The rest come from your code or your network.

What does a 404 look like to your code? If you call `res.json()` on it, JavaScript throws an error that mentions `Unexpected token '<'`, because the body starts with `<!DOCTYPE html>`. Python's `urlopen` raises `HTTPError` first. In both cases the fix is the same: check the status before you read the body. [Your first request](/docs/api/your-first-request/#test-it) shows how.

### When the network fails

A download can fail without a 404: the Wi-Fi drops, or the host is down for a minute. The request throws, and your program stops. For a script you run by hand, run it again. For something unattended, catch the error, wait, and try once or twice more before giving up. Keep the last good copy so a failed download doesn't leave the bot with nothing, and [How fresh is the data](/docs/api/how-fresh-is-the-data/#keep-a-copy) shows one way.

## Fresh data

The files change when the site is rebuilt, which happens whenever a guide is added or changed. If you want to know whether anything is new, compare `generatedAt` with the last time you fetched.

Keep a copy in your own app. Fetching `guides.json` when the app starts, or once a day, is plenty. [How fresh is the data](/docs/api/how-fresh-is-the-data/) has the details, including a script that downloads the big file only when something has changed.

The live host asks caches to hold an API file for five minutes in the browser and an hour in a shared cache (`Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`). It also sends an `ETag` and a `Last-Modified`, so a cache can check cheaply whether a file changed.

## From a web page

The API has no cookies and no logins, so any program can read it. A web page on another site is a different matter. Imagine you put a `fetch` in your club's page and the console fills with a CORS error. The browser only lets a page read a response from another site when the server sends an `Access-Control-Allow-Origin` header.

The live host, `guides.dino.icu`, sends `Access-Control-Allow-Origin: *` on every API file, so a `fetch` from a page on any site works. You can check what it sends:

```sh
curl -sI -H "Origin: https://example.com" https://guides.dino.icu/api/v1/stats.json
```

The output should have an `access-control-allow-origin: *` line. If a page still shows a CORS error, check that it fetches from `https://guides.dino.icu/api/...` and not from an old address, and open the page through a local server rather than straight from disk.

A page served from the same address as the API, such as a script you run in the console of `guides.dino.icu` itself, never needs the header at all.

## What this doesn't cover

There's no status page for the API, and we don't promise an uptime. It's a set of static files on the same host as the site. If the site is up, so is the API. If you find a field that's wrong or an address that's gone, open an issue on the [GitHub repository](https://github.com/fazin-ahamed/hackclub-guides).
