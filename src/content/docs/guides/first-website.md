---
title: Your first website
description: Make a personal site with HTML and CSS and put it online for free.
author: Hack Club
ysws: stardance
credits:
  - name: MDN Web Docs
    for: its HTML and CSS reference
    url: https://developer.mozilla.org
topics: [Web]
languages: [HTML, CSS]
difficulty: beginner
time: 1 hour
thumbnail: /samples/first-website.jpg
last_checked: 2026-11-30
banner:
  content: Sample guide for the design preview. Real guides replace it during the move.
---

You'll build a one-page site about yourself and publish it, so you can send the link to anyone.

## What you need

- A browser and a code editor
- A free GitHub account

## Write the page

Make a file called `index.html`:

```html
<!doctype html>
<html>
  <head>
    <title>Hi, I'm Orpheus</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <h1>Hi, I'm Orpheus</h1>
    <p>I build things at Hack Club.</p>
  </body>
</html>
```

## Add some style

```css
body {
  font-family: system-ui, sans-serif;
  max-width: 40rem;
  margin: 4rem auto;
}
```

Open `index.html` in your browser. It should look like this:

![The finished page: a big "Hi, I'm Orpheus" heading over one line of text, centred on a white page](/samples/first-website-result.png)

:::tip
Change one thing at a time and refresh the page to see what it does.
:::

## Put it online

Push the folder to GitHub and turn on GitHub Pages in the repository settings. Your site is live a minute later.
