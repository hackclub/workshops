---
title: "Your first site, line by line"
description: "Build a small personal site from two files, and learn what every line of its HTML and CSS does."
topics: [Web]
category: "Start here"
order: 6
languages: ["HTML", "CSS"]
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/pixl/blob/main/docs/130-first-site.md
license: MIT
ysws: pixl
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
  - { name: "cloudglides", for: "original website guide and MIT copyright holder (2026)", url: "https://github.com/cloudglides" }
last_checked: "2026-12-19"
---

You're going to build a one-page personal site from two small files, then go through them line by line so you know what each part does. By the end you'll have a page you can change, check on a phone and put online.

## What you need

- A code editor. [VS Code](https://code.visualstudio.com) is free, or use [vscode.dev](https://vscode.dev) in your browser.
- A web browser.
- About an hour.

## 1. Create your files

Make a folder called `my-site` and open it in your editor. Inside it, create two empty files:

- `index.html` holds the content of the page: the words, links and images.
- `style.css` holds the look: colours, fonts, sizes and layout.

Keeping them apart means you can restyle the whole page without touching its content. The name `index.html` matters: web servers show `index.html` when someone visits a folder, so it becomes your home page.

## 2. Write the HTML

Paste this into `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your Name | My Site</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>Hey, I'm Your Name 👋</h1>
    <p>I'm building projects and learning new things.</p>
    <ul>
      <li><a href="https://github.com/yourusername">GitHub</a></li>
      <li><a href="mailto:you@example.com">Email me</a></li>
    </ul>
  </main>
</body>
</html>
```

Double-click `index.html` to open it in your browser. It works, but it looks plain. Before we style it, here's what every line does.

### The HTML, line by line

HTML is made of **elements**. Most have an opening tag like `<p>` and a closing tag like `</p>`, with content between them. Some, like `<meta>` and `<link>`, have no content and no closing tag. Elements sit inside each other like boxes.

| Line | What it does |
| --- | --- |
| `<!DOCTYPE html>` | Tells the browser this is a modern HTML page. Without it, browsers fall back to an old "quirks" mode where layout behaves oddly. |
| `<html lang="en">` | The box around everything. `lang="en"` says the page is in English, which helps screen readers pronounce words and lets browsers offer translation. Change it if you write in another language, like `lang="fr"`. |
| `<head>` | Information *about* the page. Nothing in here shows on the page itself. |
| `<meta charset="utf-8">` | Says which character set the file uses. UTF-8 covers every language and emoji, so 👋 and letters like é show correctly. |
| `<meta name="viewport" ...>` | Without this, phones pretend to be a wide desktop screen and shrink your page until it's tiny. `width=device-width` makes the page as wide as the phone, and `initial-scale=1` starts it at normal zoom. |
| `<title>` | The text on the browser tab, and the title search engines and link previews show. |
| `<link rel="stylesheet" href="style.css">` | Loads your CSS file. `href` is the path to it, here a file in the same folder. |
| `<body>` | Everything visitors see goes in here. |
| `<main>` | The main content of the page. It looks like any other box, but it tells screen readers and search engines where the important part starts. |
| `<h1>` | The top heading. Use one `<h1>` per page, then `<h2>` for sections and `<h3>` inside those, like the outline of an essay. |
| `<p>` | A paragraph of text. |
| `<ul>` and `<li>` | An unordered (bulleted) list, and the items in it. Use `<ol>` for a numbered list. |
| `<a href="...">` | A link. `href` is where it goes. `https://` links go to other sites, and `mailto:` opens the visitor's email app. |

## 3. Write the CSS

Paste this into `style.css`, then reload the page:

```css
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  background: #141312;
  color: #f5eedc;
}

main {
  box-sizing: border-box;
  width: min(100% - 2rem, 32rem);
  padding: clamp(1.25rem, 5vw, 2.5rem);
  background: #1e1c19;
  border: 2px solid #38332c;
  border-radius: 8px;
}

h1 {
  font-size: 2rem;
  margin: 0 0 0.75rem;
}

a {
  color: #e5a93c;
  text-decoration: none;
  font-weight: 600;
}

a:hover {
  text-decoration: underline;
}

a:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}

ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-top: 1.5rem;
}
```

Your page is now a dark card in the middle of the screen.

### The CSS, line by line

CSS is a list of **rules**. Each rule starts with a **selector** that picks elements (`body`, `main`, `a`), then a block of **declarations** in curly braces. Each declaration is a property, a colon, a value and a semicolon: `color: #f5eedc;`.

**`body`**, the whole page:

- `margin: 0;` Browsers add a small gap around the page by default. This removes it so the background reaches the edges.
- `min-height: 100vh;` Makes the page at least as tall as the window. `vh` means "percent of the viewport height", so `100vh` is the full height.
- `display: grid;` and `place-items: center;` Turn the page into a grid and put its content in the centre, both across and down. This pair is the shortest way to centre something in CSS.
- `font-family: system-ui, ...;` Uses the font your visitor's device already has for its own menus. The browser tries each name in order and uses the first one it has, ending with any `sans-serif` font.
- `background` and `color` set the page colour and the text colour. Colours like `#141312` are hex codes: two digits each for red, green and blue.

**`main`**, the card:

- `box-sizing: border-box;` Counts padding and border as part of the width. Without it, a box set to 32rem wide grows wider when you add padding.
- `width: min(100% - 2rem, 32rem);` Picks whichever is smaller: the screen width minus a little room, or 32rem. On a laptop the card is 32rem wide, and on a phone it shrinks to fit. A `rem` is the size of the page's base font, usually 16 pixels.
- `padding: clamp(1.25rem, 5vw, 2.5rem);` The space inside the card. `clamp(min, ideal, max)` aims for 5% of the screen width but never goes below 1.25rem or above 2.5rem, so the card gets roomier on big screens.
- `border` and `border-radius` draw a 2px outline and round the corners.

**`h1`**: `font-size: 2rem;` makes the heading twice the normal text size, and `margin: 0 0 0.75rem;` keeps only a small gap below it. Four margin values go clockwise from the top: top, right, bottom, left.

**`a`**, the links: a gold colour, no underline, and bold text with `font-weight: 600`.

- `a:hover` is a **pseudo-class**: it applies only while the mouse is over a link, and brings the underline back so people can tell it's clickable.
- `a:focus-visible` applies when someone reaches a link with the Tab key. The outline shows where they are on the page. Never remove focus outlines without putting something like this in their place, or keyboard users get lost.

**`ul`**, the list of links:

- `list-style: none;` and `padding: 0;` remove the bullets and the indent.
- `display: flex;` puts the items side by side in a row.
- `flex-wrap: wrap;` lets them drop to a new line when the screen is too narrow.
- `gap: 1.25rem;` puts space between them.

## 4. Make it your own

Don't ship it with the placeholder text still in. Some ideas, from quick to bigger:

- Change the name, the paragraph and the links to your own.
- Pick your own colours. Try a site like [coolors.co](https://coolors.co) for a palette, and check that text stays easy to read on its background.
- Add a photo or a drawing. Put the image file in your `my-site` folder and add `<img src="me.png" alt="A short description of the image">` inside `<main>`. Write useful `alt` text for images that add information, and use `alt=""` for images that are only decoration. Add `img { max-width: 100%; height: auto; }` to your CSS so big images shrink to fit the card.
- Add a section with an `<h2>`, like "Things I've made", with a list of projects and links to them.
- Load a font from [Google Fonts](https://fonts.google.com): it gives you a `<link>` tag for your `<head>` and a `font-family` line for your CSS.

## 5. Check it on a phone and with a keyboard

Most people will open your site on a phone, so check it there before you share it.

1. In Chrome, Edge or Firefox, right-click the page, pick **Inspect**, then click the phone and tablet icon to see the page at phone sizes. Try a narrow phone, around 320 pixels wide.
2. Look for text that runs off the edge, images that are too wide and links that are hard to tap.
3. Press Tab to move through the page. Every link should get a visible outline, in the order you'd expect.
4. Read your headings on their own. They should still make sense as an outline of the page.

## 6. Put it online

Right now the site only lives on your computer. To share it:

1. Put the folder in a Git repository and push it to GitHub. [Git and GitHub](/guides/guide-to-web-dev-04-git-and-github/) walks you through it.
2. Turn on a free host. GitHub Pages, Cloudflare Pages and Vercel can all serve a folder of HTML and CSS. Follow the host's current instructions, since free plans can change.
3. Open your new address on your phone and send it to a friend.

If you're building this for [Pixl](https://pixl.hackclub.com), also link the project to Hackatime and write a journal entry before you ship it, as Pixl's own docs describe.

Adapted from Pixl's [first-site guide](https://github.com/hackclub/pixl/blob/main/docs/130-first-site.md), copyright (c) 2026 Pixl, and Embassy's [website guide](https://github.com/hackclub/embassy/blob/main/content/guides/website.md), copyright (c) 2026 cloudglides. Their MIT license and permission notices are included as [Pixl's notice](/licenses/pixl-MIT.txt) and [Embassy's notice](/licenses/embassy-MIT.txt).
