---
title: "HTML Basics"
description: "Learn the skeleton of an HTML page, common tags and attributes."
topics: [Web]
category: "Start here"
order: 1
languages: [HTML]
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/01-html-basics.md
license: none
thumbnail: "https://cdn.hackclub.com/01a2cd3c-cf6f-75ba-a68b-603c3dff3f59/guide-to-web-dev-01-html-basics.png"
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

### Nest elements in a clear structure

Elements can go inside other elements. The outer element is the **parent**; the elements inside it are **children**. Close children before their parents, and indent the code to make that structure easy to see:

```html
<main>
  <section>
    <h2>About me</h2>
    <p>I like making small games.</p>
  </section>
</main>
```

Here, `<main>` contains a `<section>`, and the section contains a heading and paragraph. Avoid crossing tags, such as `<p><strong>Hello</p></strong>`, because the opening and closing order does not match.

Use a heading for a title, a paragraph for prose, and a list for related items. Browsers can display text in a `<div>`, but meaningful elements help people using screen readers and make your page easier to maintain. A page usually has one main `<h1>` followed by headings that describe sections, such as `<h2>`.

## Step 3: Use attributes

Attributes give a tag its details. A link needs an `href` attribute to say where it goes:

```html
<a href="https://hackclub.com">Hack Club</a>
```

You should see the text "Hack Club" on the page. Clicking it opens hackclub.com.

Always give images an `alt` attribute, such as `<img src="cat.png" alt="A cat sitting on a keyboard">`. Screen readers read it aloud, and the browser shows it if the image fails to load.

The `src` and `href` values can point to a web address or to a file in your project. For a local image, make a folder named `images`, put `cat.png` inside it, and write `src="images/cat.png"`. The path is relative to `index.html`. If the link or image does not work, check the spelling, capitalization, and folder names.

For a link to another page in the same folder, use a relative path:

```html
<a href="about.html">About this project</a>
```

For a link that opens another site in a new tab, add `rel="noopener noreferrer"` with `target="_blank"`:

```html
<a href="https://hackclub.com" target="_blank" rel="noopener noreferrer">
  Visit Hack Club
</a>
```

Use an empty `alt=""` for an image that is purely decorative, so assistive technology can skip it. Describe the useful information in an image rather than starting every description with “image of”.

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

The HTML file and stylesheet are separate: HTML decides which elements and words exist; CSS selects those elements and changes their appearance. The `<link>` element in `<head>` connects them. Keep `index.html` and `style.css` next to each other for the `href="style.css"` path above to work.

## Step 5: Plan a showcase page

For a project like a portfolio or an item shop, split the page into three parts:

1. A header with the project title.
2. A grid of cards (items, projects, or posts) with images and descriptions.
3. A footer with your links.

Get this layout roughly right before you fuss over the details. You should be able to point at the header, grid, and footer in your page.

Next, check out [CSS Basics](/guides/guide-to-web-dev-02-css-basics/) to style this structure. If you want a longer project that builds a personal page from scratch, try the [Personal Website workshop](/guides/personal-website/). After you have a site, [Deploying a Site](/guides/guide-to-web-dev-05-deploying-a-site/) explains how to put it online.

---

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/250-html.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
