---
title: "Custom Search Engine"
description: "Build a search engine of your own, with Wikipedia's free search API."
type: workshop
authors:
  - { name: "rajanwastaken", github: "rajanwastaken" }
source: "https://workshops.hackclub.com/custom_search/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d47-d155-72da-b1f6-6ac2627fa134/0demo.png"
imported: true
last_checked: 2026-12-30
changed: improved
---

Let's build a search engine! You type something in, and it finds the most relevant pages out of the seven million on Wikipedia. Here's one that looks a lot like something you know (make yours your own!):

![A search page with a big colourful logo and a search box](https://cdn.hackclub.com/01a29d47-d155-72da-b1f6-6ac2627fa134/0demo.png)

We'll use HTML, CSS and JavaScript, and Wikipedia's [search API](https://www.mediawiki.org/wiki/API:Search). An API is a web address made for programs instead of people. This one is free and needs no account or key.

:::note[What happened to Google?]
This workshop used to search with Google. Google closed its search API to new projects, and turned it off for everyone on January 1, 2027. The idea stays the same with Wikipedia's.
:::

## Get started

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. We'll start with the page, in `index.html`.

Add this in the `<body>`, above the `<script>` line:

```html title="index.html"
<h1>Moogle</h1>

<form id="form">
  <input type="search" id="search" placeholder="Search for anything" />
  <button>Search</button>
</form>

<p id="status"></p>
<div id="results"></div>
```

- The `<form>` holds the search box and its button. Using a form means <kbd>Enter</kbd> works too, for free.
- `status` is where we'll say how many results there are.
- `results` is empty. Our code will fill it in.

Now some style, in `style.css`:

```css title="style.css"
body {
  max-width: 650px;
  margin: 60px auto;
  padding: 0 16px;
  font-family: Arial, sans-serif;
  color: #202124;
}

h1 {
  text-align: center;
  font-size: 72px;
  margin: 0 0 24px;
  color: #ec3750;
}

form {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 12px 20px;
  font-size: 16px;
  border: 1px solid #8492a6;
  border-radius: 24px;
}

button {
  padding: 12px 20px;
  font-size: 16px;
  border: 0;
  border-radius: 24px;
  background: #ec3750;
  color: white;
  cursor: pointer;
}

#status {
  color: #5f6368;
  font-size: 14px;
}

.result {
  margin: 28px 0;
}

.result a {
  font-size: 20px;
  color: #1a0dab;
}

.result p {
  margin: 6px 0 0;
  line-height: 1.5;
}
```

You should see your page, with a search box that doesn't do anything yet.

## Listen for a search

In `script.js`, let's find the pieces of the page we need, and run a function when someone searches:

```js title="script.js"
const form = document.getElementById('form')
const input = document.getElementById('search')
const statusText = document.getElementById('status')
const results = document.getElementById('results')

form.addEventListener('submit', (event) => {
  event.preventDefault()
  search(input.value)
})
```

Browsers reload the page when a form is sent. `event.preventDefault()` stops that, so our results have a page to appear on.

## Ask Wikipedia

Under that, add the function that does the searching:

```js title="script.js"
async function search(query) {
  statusText.textContent = 'Searching...'
  results.innerHTML = ''

  const params = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    format: 'json',
    origin: '*'
  })

  try {
    const response = await fetch('https://en.wikipedia.org/w/api.php?' + params)
    const data = await response.json()
    console.log(data)
  } catch (error) {
    statusText.textContent = 'Something went wrong. Are you online?'
  }
}
```

So what's in that address?

- `action=query` and `list=search` say that we want to search.
- `srsearch` is what the person typed. `URLSearchParams` takes care of spaces and odd characters in it.
- `format=json` asks for the answer as JSON, which JavaScript can read.
- `origin=*` tells Wikipedia the request comes from another website. Browsers block the answer without it.

`fetch()` sends the request, and `await` waits for the reply. If anything in the `try` part fails, the `catch` part runs, so people see a message instead of a page that never finishes.

Search for something, then press <kbd>F12</kbd> and open **Console**. The answer is in there! Click the little arrows to look around. The results are in `query`, then `search`, and each one has a `title` and a `snippet`.

## Show the results

Replace `console.log(data)` with this:

```js title="script.js"
const total = data.query?.searchinfo.totalhits ?? 0
statusText.textContent = `Holy moly! About ${total.toLocaleString()} results`

for (const page of data.query?.search ?? []) {
  results.append(makeResult(page))
}
```

The `?.` and `??` parts are for searches with nothing in them: Wikipedia's answer has no `query` then, so we fall back to `0` results and an empty list.

`makeResult` doesn't exist yet. It turns one result into something for the page, so add it at the bottom of the file:

```js title="script.js"
function makeResult(page) {
  const box = document.createElement('div')
  box.className = 'result'

  const link = document.createElement('a')
  link.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(page.title)
  link.textContent = page.title

  const snippet = document.createElement('p')
  const html = new DOMParser().parseFromString(page.snippet, 'text/html')
  snippet.textContent = html.body.textContent + '...'

  box.append(link, snippet)
  return box
}
```

For each result we make a box, a link with the page's title, and a paragraph with a piece of its text. The snippet arrives with HTML in it, to highlight the words you searched for. We only want the text, so `DOMParser` reads the HTML and gives us what's inside. Never put HTML from somewhere else straight into your page with `innerHTML`: it could bring code along.

Now search for something!

<details>
<summary>Stuck? Here's the whole script.js</summary>

```js title="script.js"
const form = document.getElementById('form')
const input = document.getElementById('search')
const statusText = document.getElementById('status')
const results = document.getElementById('results')

form.addEventListener('submit', (event) => {
  event.preventDefault()
  search(input.value)
})

async function search(query) {
  statusText.textContent = 'Searching...'
  results.innerHTML = ''

  const params = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    format: 'json',
    origin: '*'
  })

  try {
    const response = await fetch('https://en.wikipedia.org/w/api.php?' + params)
    const data = await response.json()

    const total = data.query?.searchinfo.totalhits ?? 0
    statusText.textContent = `Holy moly! About ${total.toLocaleString()} results`

    for (const page of data.query?.search ?? []) {
      results.append(makeResult(page))
    }
  } catch (error) {
    statusText.textContent = 'Something went wrong. Are you online?'
  }
}

function makeResult(page) {
  const box = document.createElement('div')
  box.className = 'result'

  const link = document.createElement('a')
  link.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(page.title)
  link.textContent = page.title

  const snippet = document.createElement('p')
  const html = new DOMParser().parseFromString(page.snippet, 'text/html')
  snippet.textContent = html.body.textContent + '...'

  box.append(link, snippet)
  return box
}
```

</details>

## Make it yours

You have a search engine! [Put it online](/docs/place-to-code/#put-your-page-online), then try some of these:

- Give it your own name and logo.
- Search in another language: change `en` in both addresses, for example to `es` or `hi`.
- Add a "Next page" button. `sroffset` in the parameters skips results, so `sroffset: 10` starts at the eleventh.
- Add an "I'm Feeling Lucky" button that goes straight to the first result.
- Search somewhere else too. [Free APIs](https://github.com/public-apis/public-apis) has a long list of places to ask.
