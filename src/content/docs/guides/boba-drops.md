---
title: "Build and publish your first website with HTML and CSS"
description: "The Boba Drops guide: write a page in Codespaces, style it and put it online with GitHub Pages."
type: guide
authors:
  - { name: "Lynn Beato" }
source: "https://www.canva.com/design/DAGr1zQLfE4/eqe5sSP6hE9-4SZez72QFA/view"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["HTML", "CSS"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

The web is a place where you can share what you've done. This guide gets you your own corner of it. It was written by Lynn Beato for Boba Drops.

If you get stuck, search for your question, ask an AI model or your club leader, or ask in the `#code` channel on Slack.

## Set up

Make a [GitHub account](https://github.com) if you don't have one. Create a public repository, then click **Code**, **Codespaces** and **Create codespace on main**.

## Write the page

HTML (Hypertext Markup Language) is what every website uses to show content. It stores information inside tags. Create `index.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My website</title>
  </head>
  <body>
  </body>
</html>
```

`<!DOCTYPE html>` tells the browser which version of HTML to expect. The `head` holds information about the page. The `body` holds everything you see in the tab.

## See it

Open the extensions panel and install **Live Preview**. Go back to your files and click **Go Live** in the status bar. A new tab shows your page and updates every time you save.

## Add text

`h1` is the highest level of heading (they go down to `h6`), and `p` is a paragraph. Put them inside `body`:

```html
<h1>Hi, I'm Orpheus</h1>
<p>I like dinosaurs and making things.</p>
<p>Each paragraph gets its own tags, because extra blank lines are ignored.</p>
```

## Add an image

Find an image, right-click it and copy its address. `img` is a void element: it has no contents, so it has no closing tag.

```html
<img src="PASTE_THE_IMAGE_ADDRESS_HERE" />
```

## Style it with CSS

HTML holds the content. CSS (Cascading Style Sheets) says how it looks. Create `style.css`, then link it from the `head` of `index.html`:

```html
<link rel="stylesheet" href="style.css" />
```

A rule has a selector and, inside curly brackets, the properties to set. Add to `style.css`:

```css
img {
  width: 200px;
}

body {
  text-align: center;
  font-family: Arial;
  color: #222;
  background-color: #fdf6e3;
}
```

Pick colours that keep the text readable.

## Make it yours

Change the colours, image, name, font and anything else. Boba Drops rejects sites that look exactly like the guide, and asks you not to use AI to write the code.

## Publish it

1. Click the Git tab on the left, write a commit message and click **Commit**, then sync.
2. On GitHub, open your repo's **Settings** and choose **Pages**.
3. Set the deployment branch to `main` and save.

Your site appears at `https://USERNAME.github.io/REPONAME` for your friends to see.
