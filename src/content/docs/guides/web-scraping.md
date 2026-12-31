---
title: "Web Scraper"
description: "Write a small Node.js program that reads a website, picks out what you want and saves it as a file."
type: workshop
authors:
  - { name: "CaelinSutch", github: "CaelinSutch" }
source: "https://workshops.hackclub.com/web_scraping/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "45 minutes"
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-eae9-741c-858c-5f684137eea8/web-scraping.png"
---

Some websites have an API, so your code can ask them for data. Most don't. The data is right there on the page, but only for people to read. A **web scraper** is a program that reads the page for you and picks out the parts you want.

It works in two steps:

1. Fetch the page's HTML, the same text your browser gets.
2. Search that HTML for the information that matters.

We'll build one that collects quotes, their authors and their tags from [Quotes to Scrape](https://quotes.toscrape.com), and saves them all in a file. That site was made for practicing this, so you can't bother anyone with it.

## What you need

- [ ] [Node.js](https://nodejs.org/en/download) 22 or newer
- [ ] Basic JavaScript: variables, arrays, functions and loops
- [ ] A code editor and a terminal

## Steps

### 1. Set up the project

Open a terminal and run these one by one:

```sh
mkdir scraper
cd scraper
npm init -y
npm pkg set type=module
npm install cheerio
```

`npm init` makes a `package.json` file, and `type=module` lets us use `import`. **Cheerio** is the only package we need. It searches through HTML with the same selectors you know from CSS.

### 2. Fetch a page

Create a file called `index.js`:

```js title="index.js"
const url = 'https://quotes.toscrape.com/'

const response = await fetch(url)
if (!response.ok) throw new Error(`The site answered with ${response.status}`)

const html = await response.text()
console.log(html)
```

Run it:

```sh
node index.js
```

Your terminal fills up with HTML. The quotes are somewhere in there, between lots of tags we don't care about.

### 3. Find out where the data is

Open [quotes.toscrape.com](https://quotes.toscrape.com) in your browser, right-click a quote and choose **Inspect**. You'll see something like this:

```html
<div class="quote">
  <span class="text">“The world as we have created it is a process of our thinking.”</span>
  <span>by <small class="author">Albert Einstein</small></span>
  <div class="tags">
    <a class="tag" href="/tag/change/page/1/">change</a>
    <a class="tag" href="/tag/world/page/1/">world</a>
  </div>
</div>
```

Every quote sits in a `div` with the class `quote`. Inside, the words have the class `text`, the author has `author` and each tag has `tag`. Those class names are all we need.

This is the real work of scraping. On every new site, you look for the pattern first.

### 4. Pick out the quotes

Replace everything in `index.js` with this:

```js title="index.js"
import * as cheerio from 'cheerio'

const url = 'https://quotes.toscrape.com/'

const response = await fetch(url)
if (!response.ok) throw new Error(`The site answered with ${response.status}`)

const $ = cheerio.load(await response.text())

const quotes = $('.quote')
  .map((i, element) => ({
    text: $(element).find('.text').text(),
    author: $(element).find('.author').text(),
    tags: $(element).find('.tag').map((i, tag) => $(tag).text()).get(),
  }))
  .get()

console.log(quotes)
```

What's going on here?

- `cheerio.load` reads the HTML and gives us a function called `$`.
- `$('.quote')` finds every element with the class `quote`, just like a CSS selector.
- `.map` runs once for each of them and makes an object. `.find` only looks inside that one quote, so every author stays with their own words.
- `.get()` turns Cheerio's list into a normal JavaScript array.

Run it again. You should see 10 quotes, neatly sorted into objects.

### 5. Read all the pages

The site has 10 pages, with a **Next** button at the bottom. Inspect that button, and you'll find a link inside a `li` with the class `next`. The last page doesn't have one. So we follow that link until there is none:

```js title="index.js"
import * as cheerio from 'cheerio'

const wait = (ms) => new Promise((done) => setTimeout(done, ms))

const quotes = []
let url = 'https://quotes.toscrape.com/'

while (url) {
  console.log('Reading', url)

  const response = await fetch(url)
  if (!response.ok) throw new Error(`The site answered with ${response.status}`)

  const $ = cheerio.load(await response.text())

  $('.quote').each((i, element) => {
    quotes.push({
      text: $(element).find('.text').text(),
      author: $(element).find('.author').text(),
      tags: $(element).find('.tag').map((i, tag) => $(tag).text()).get(),
    })
  })

  const next = $('.next a').attr('href')
  url = next ? new URL(next, url).href : null

  await wait(1000)
}

console.log(`Found ${quotes.length} quotes`)
```

The link on the page is short, like `/page/2/`. `new URL(next, url)` turns it into a whole address.

And why do we wait a second after each page? Your program is much faster than a person. A site that gets hundreds of requests at once can slow down for everyone else, so good scrapers take breaks.

Run it. After about 10 seconds it says `Found 100 quotes`.

### 6. Save them

Add this line to the top of the file:

```js title="index.js"
import { writeFile } from 'node:fs/promises'
```

And this one to the end:

```js title="index.js"
await writeFile('quotes.json', JSON.stringify(quotes, null, 2))
```

Run it once more and open `quotes.json`. There are all your quotes, ready for a website, a bot or a chart.

## Test it

- **You get an empty list:** the class names in your code don't match the page. Inspect the page again and check each letter.
- **"Cannot use import statement outside a module":** run `npm pkg set type=module` in your project folder.
- **"fetch failed":** check your internet connection, and that the address is right.

## Before you scrape another site

- Look for an API first. It's easier, and it doesn't break when the page gets a new design.
- Read the site's terms and its `robots.txt`, such as `example.com/robots.txt`. They say what programs may do there.
- Leave personal data alone, like names, email addresses and photos of people.
- Some pages build themselves with JavaScript, so their HTML is nearly empty when you fetch it. Those need a real browser. [Selenium](/guides/selenium-cookie-clicker/) shows how to control one.

## What's next

- Print the author with the most quotes.
- Count how often each tag is used, and list the top 10.
- Practice on [Books to Scrape](https://books.toscrape.com), where you can collect prices.
