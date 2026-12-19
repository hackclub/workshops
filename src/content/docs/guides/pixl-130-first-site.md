---
title: "Your first site, line by line"
description: "Build your first site on Pixl, explained line by line."
topics: [Web]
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

Here's a small site that works. Copy it, make it yours, ship it.

## 1. Create your files

In your editor, make a folder called `my-site` with two files in it: `index.html` and `style.css`.

## 2. The markup: `index.html`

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
      <li><a href="https://pixl.hackclub.com">Pixl</a></li>
    </ul>
  </main>
</body>
</html>
```

## 3. The styling: `style.css`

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

Double-click `index.html` to open it in your browser. That's a working site.

## 4. Make it your own

Don't ship it with the placeholder text still in. Change the name, write a paragraph about what you want to build, drop in an image (`<img src="me.png" alt="A short description of the image">`), and pick your own colours in `style.css`. Write useful alt text for images that add information; use `alt=""` for purely decorative images.

## 5. Check mobile and accessibility

The starter already sets the document language and viewport, which helps browsers and assistive technology interpret the page. Keep the layout usable at phone widths: avoid fixed page widths, let rows wrap, and check that text and links do not overflow when you narrow the browser. The CSS above uses a fluid card width and spacing that shrinks on smaller screens.

Try using the page with only a keyboard. Links should be reachable with Tab and have a visible focus outline. Keep headings in a meaningful order, use descriptive link text, and don't make audio start without the visitor choosing to play it.

## 6. Push to GitHub & deploy

1. Initialize Git in the folder and push to GitHub.
2. Deploy it on GitHub Pages, Cloudflare Pages or Vercel by following the provider's current instructions; free-tier availability can change.
3. Link your Hackatime project, write a short journal entry, and hit Ship.

Adapted from Pixl's [first-site guide](https://github.com/hackclub/pixl/blob/main/docs/130-first-site.md), copyright (c) 2026 Pixl, and Embassy's [website guide](https://github.com/hackclub/embassy/blob/main/content/guides/website.md), copyright (c) 2026 cloudglides. Their MIT license and permission notices are included as [Pixl's notice](/licenses/pixl-MIT.txt) and [Embassy's notice](/licenses/embassy-MIT.txt).
