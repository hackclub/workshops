---
title: "Build a website"
description: "Build your first website with a text editor and a browser, one step at a time."
topics: [Web]
difficulty: beginner
time: "2 hours"
source: https://github.com/hackclub/embassy/blob/main/content/guides/website.md
license: MIT
thumbnail: "https://cdn.hackclub.com/01a2cd3c-caeb-75bd-b933-707532bf0bda/embassy-website.png"
---

A website is the easiest first project and the easiest to make feel personal. You need a text editor, a browser, and somewhere to put the files.

## What to make

Pick something you already care about: a favourite game, a band, a book, a friend's art, a food. The site can be a fan page, a portfolio, a tiny tool, a shrine with too many gifs. Nobody is grading the theme. Make the thing you would send to a friend.

Look at a few sites you like and note three things:

- the fonts
- the colours
- how the layout is arranged

That list is your design brief.

## The two files you actually need

```html
<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<title>My page</title>
		<link rel="stylesheet" href="style.css" />
	</head>
	<body>
		<h1>Hello</h1>
		<p>This is a paragraph.</p>
		<img src="picture.png" alt="describe the picture" />
	</body>
</html>
```

```css
body {
	font-family: system-ui, sans-serif;
	max-width: 40rem;
	margin: 0 auto;
	padding: 2rem 1rem;
	line-height: 1.6;
}

h1 {
	font-size: 2.5rem;
}
```

Save, open `index.html` in a browser, change a value, refresh. That loop is 90% of web development.

Useful pieces to learn next, in order:

1. `<div>` and `display: flex` for layout
2. `gap`, `padding`, `margin` for spacing
3. `@media (max-width: 600px)` for phones
4. CSS variables for colours you reuse
5. a bit of JavaScript for buttons and toggles

## Put it online

Free options, all fine for a project:

- **GitHub Pages**: push the files, turn on Pages in the repo settings. Your site is at `you.github.io/repo`.
- **Cloudflare Pages**: connect the repo, it rebuilds on every push. Better if you use a framework later.
- **Neocities**: upload files by hand, no build step, a long tradition of strange personal sites.

Whatever you pick, put the live link at the top of your README. A reviewer should be able to click and see your thing within a second.

## Things that make a site feel finished

- a favicon (even a 16px png)
- a real `<title>` and description
- images with `alt` text
- a layout that does not break at phone width
- nothing that starts playing audio without a click

## When it is ready to submit

- the live link works in a private window
- the repo has the source, not only a build output
- the README says what it is and how to run it locally
- the journal shows the days between the first commit and the last
