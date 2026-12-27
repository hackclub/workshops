---
title: Your first request
description: What JSON is, what a request is, and how to read your first guide from the API in a browser, a terminal, JavaScript and Python.
---

Somebody in your club says "use the API" and you nod, because asking what that means feels like admitting you don't know. So let's do it slowly, once. By the end you'll have asked the site a question four different ways and read the answer, and none of it needs an account or a key.

## What you'll build

Nothing that lasts. You'll make one request to the API and read what comes back, in a browser, in a terminal, in JavaScript and in Python. Then you'll ask for one guide by name.

## What you need

A browser. For the code parts, Node 18 or newer (check with `node --version`) or Python 3. You can skip whichever one you don't use.

## 1. Open an address

An API like this one is a set of web addresses. Each one returns a file of data instead of a web page, and asking for it is called making a request. What you get back is the response.

Paste this into your browser's address bar:

```txt
https://workshops.hackclub.com/api/v1/stats.json
```

You should see a block of text that starts with `{` and has words and numbers in it. Some browsers show it as a tree you can fold open, and some show it as plain text. Either is fine. That's your first request, and the browser made it for you.

## 2. Read the JSON

The text is JSON, which is a way of writing down data so every language can read it. It has only a few parts.

Curly braces `{ }` hold things that have names, like `"guideCount": 573`. The name is on the left, in quotes, and the value is on the right. Square brackets `[ ]` hold a list. Text goes in double quotes, numbers don't, and `null` means "there's nothing here". Here's the start of what you opened a moment ago:

```json
{
  "apiVersion": "1.1.0",
  "generatedAt": "2026-12-20T19:24:00.174Z",
  "guideCount": 573,
  "programCount": 68,
  "topicCount": 11,
  "byDifficulty": { "beginner": 390, "intermediate": 146, "advanced": 37 }
}
```

Your numbers will be different, since guides get added. `generatedAt` is when the site was last built, and the numbers are the site's counts at that moment. The curly braces inside `byDifficulty` hold their own names and values, which is how JSON nests one thing inside another.

## 3. Ask from a terminal

If you have a terminal, `curl` makes the same request. It prints the response and nothing else:

```sh
curl https://workshops.hackclub.com/api/v1/stats.json
```

You should see the same JSON, probably all squashed onto a few lines. To make it easier to read, pass it through Python's formatter:

```sh
curl -s https://workshops.hackclub.com/api/v1/stats.json | python -m json.tool
```

`-s` hides curl's progress bar. On some computers the command is `python3`, not `python`.

## 4. Ask from JavaScript

Make a file called `first.mjs` and put this in it:

```js title="first.mjs"
const res = await fetch('https://workshops.hackclub.com/api/v1/stats.json');
const stats = await res.json();
console.log(`${stats.guideCount} guides, ${stats.programCount} programs, ${stats.topicCount} topics`);
```

Run it with `node first.mjs`. You should see a line like `573 guides, 68 programs, 11 topics`.

Two steps happen there. `fetch` makes the request and gives you a response. `res.json()` reads the body of that response and turns the text into an object, so `stats.guideCount` is a number you can use. The `.mjs` ending matters, because it lets the file use `await` at the top.

## 5. Ask from Python

The same thing, with nothing to install. Make `first.py`:

```python title="first.py"
import json
from urllib.request import urlopen

with urlopen("https://workshops.hackclub.com/api/v1/stats.json") as response:
    stats = json.load(response)

print(stats["guideCount"], "guides,", stats["programCount"], "programs,", stats["topicCount"], "topics")
```

Run it with `python first.py`. It prints the same line as the JavaScript one. In Python, `stats["guideCount"]` is how you read a name out of the JSON, where JavaScript uses a dot.

## 6. Ask for one guide

So far you've asked for counts. Now ask for a guide. Every guide has an address that ends in its name, and the name is the file name of the guide without the `.md`:

```js title="one.mjs"
const res = await fetch('https://workshops.hackclub.com/api/v1/guides/javascript-snake.json');
const guide = await res.json();
console.log(guide.title);
console.log(guide.difficulty, guide.time);
console.log(guide.url);
```

Run it with `node one.mjs`. You should see:

```txt
JavaScript Snake
beginner 2 hours
https://workshops.hackclub.com/guides/javascript-snake/
```

That's a whole guide record, with its authors, topics, languages and more. [What a guide looks like](/docs/api/guides/) lists all of it. To find out what other names exist, ask for [`guides.json`](/api/v1/guides.json), which has every guide in one list, and read the `slug` of the ones you want. A slug looks like `guides/javascript-snake`, and the address uses what comes after the slash.

## Test it

Ask for a guide that doesn't exist. Change the name to `javascript-snak` and run the code again. You'll see an error like `Unexpected token '<', "<!DOCTYPE "... is not valid JSON`.

Why? Because the site answered with its "Page not found" page, which is HTML, and `res.json()` tried to read HTML as JSON. The server told you something was wrong, in the status code. The code didn't look. Check `res.ok` first:

```js title="careful.mjs"
const res = await fetch('https://workshops.hackclub.com/api/v1/guides/javascript-snak.json');
if (!res.ok) {
  console.log(`No such guide (${res.status}). Check the slug.`);
} else {
  console.log((await res.json()).title);
}
```

You should see `No such guide (404). Check the slug.` The 404 means "not found", and for this API it almost always means a typo in the address.

In Python, a 404 raises an `HTTPError` that you can catch with `except urllib.error.HTTPError`.

## What this doesn't cover

It doesn't cover calling the API from a web page on another site. That works, since the live site sends the header browsers ask for, and [Tips and troubleshooting](/docs/api/tips/#from-a-web-page) has the details. It also doesn't cover filtering. The API can't do that for you, so you download a list and filter it yourself.

## What's next

Pick the list you want from [What you can get](/docs/api/endpoints/), then try a few [filtering and sorting recipes](/docs/api/recipes/). Or make something: [a search box](/docs/api/build-a-search-box/) is about 40 lines of HTML.
