---
title: "HTML Basics"
description: "Learn the skeleton of an HTML page, common tags and attributes."
topics: [Web]
languages: [HTML]
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/01-html-basics.md
license: "No license in the source repo"
---
HTML (HyperText Markup Language) gives a web page its structure: headings, paragraphs, links, images, and so on. You don't need a framework to start. Plain HTML and CSS get you a real site.

## What you will build

A single web page with a heading, a paragraph, a link, and a stylesheet that centers the content on a dark background.

## What you need

- A text editor to write the file in.
- A web browser to open the page and check it.

Some words used below:

- **Tag**: a word in angle brackets, like `<p>`, that marks up content. Most tags come in pairs: an opening `<p>` and a closing `</p>`.
- **Element**: a tag together with its content, such as `<p>Hello</p>`.
- **Attribute**: extra information inside an opening tag, written `name="value"`.
- **Metadata**: information about the page that isn't shown on it, such as its title and character encoding.
- **Stylesheet**: a separate CSS file that controls how the page looks.

## Step 1: Write the skeleton of a page

Every page starts with the same structure. Save this as `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello, world!</h1>
  <p>Building something cool.</p>
</body>
</html>
```

- `<!DOCTYPE html>` tells the browser this is a modern HTML document.
- Everything inside `<head>` is metadata: the title, the character encoding, the `viewport` setting that controls how the page scales on phones, and any linked stylesheet (`style.css`, which you will create in Step 4).
- Everything inside `<body>` is what actually shows up on the page.

You should see "Hello, world!" as a large heading, with "My Page" in the browser's tab title. (The page will not be styled until Step 4.)

## Step 2: Learn the common tags

| Tag | Purpose |
|---|---|
| `<h1>`–`<h6>` | Headings, biggest to smallest |
| `<p>` | Paragraph |
| `<a href="...">` | Link |
| `<img src="..." alt="...">` | Image |
| `<ul>` / `<li>` | Bullet list |
| `<button>` and `<input>` | Things people click and type into |
| `<div>` | Generic block container |
| `<main>` | The main content of the page |
| `<span>` | Generic inline container |

A *container* is a tag, like `<div>` or `<main>`, whose job is to hold other elements. You use containers to group content so you can lay it out later with CSS.

Add a few of these tags to the `<body>` of your page and reload it. Each one should appear in the order you wrote it.

## Step 3: Use attributes

Attributes give a tag its details. A link needs an `href` attribute to say where it goes:

```html
<a href="https://hackclub.com">Hack Club</a>
```

You should see the text "Hack Club" on the page. Clicking it opens hackclub.com.

Always give images an `alt` attribute, such as `<img src="cat.png" alt="A cat sitting on a keyboard">`. Screen readers read it aloud, and the browser shows it if the image fails to load.

## Step 4: Style the page (optional)

Create a file named `style.css` in the same folder as `index.html`, and paste this in:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: system-ui, -apple-system, sans-serif;
  background: #121110;
  color: #ede5d8;
}

main {
  max-width: 600px;
  padding: 2rem;
  background: #1c1a18;
  border-radius: 8px;
  border: 1px solid #332f2a;
}
```

Wrap your content in a `<main>` element so the box style applies. Reload the page.

You should see the content centered on the screen, with light text on a dark background and a bordered box around the `<main>` area.

## Step 5: Plan a showcase page

For a project like a portfolio or an item shop, split the page into three parts:

1. A header with the project title.
2. A grid of cards (items, projects, or posts) with images and descriptions.
3. A footer with your links.

Get this layout roughly right before you fuss over the details. You should be able to point at the header, grid, and footer in your page.

Next, check out [CSS Basics](#02-css-basics.md) to make this structure look good.

---

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/250-html.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
