---
title: "Build your first personal website"
description: "Write a personal page with HTML, style it with Tailwind and describe it in a README."
type: guide
authors:
  - { name: "Echo" }
source: "https://macondo.hackclub.com/docs/personal-website"
ysws: macondo
topics: [Web]
languages: ["HTML", "Tailwind CSS"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

You only need a text editor and a web browser. Save the code in a file called `index.html`, open it in your browser, and refresh after each change.

## HTML structure

By the end of this tutorial you'll have built your own site like this: a personal page you can actually share with your friends and family. Every webpage is made of HTML and CSS, and you'll shape each piece of yours yourself as we go.

Start with this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Portfolio</title>
  </head>
  <body>
    <h1>My Portfolio</h1>
    <p>This is a website I can show off to friends and family. It has info about me, my projects, and how to get in touch.</p>
    <img src="https://placecats.com/300/200" alt="A cute cat" width="300">
  </body>
</html>
```

1. Try deleting the `<p>...</p>` line. What disappears from the preview?
2. Now add a `<p>` tag back between `<body>` and `</body>` with some text. For example: `<p>Hello, I like building things!</p>`

When you deleted the `<p>` line, the text vanished from the preview. Everything inside `<body>` is what the visitor sees. Remove the content, and there's nothing to show.

When you typed it back with different text, the preview updated instantly. The browser reads your HTML and displays whatever it finds inside the `<body>`.

### HTML pages are made up of tags like these:

- `<!DOCTYPE html>`: tells the browser "this is an HTML5 document"
- `<html>`: the root element that wraps everything
- `<head>`: the part of the page that holds info ABOUT the site, not stuff people see. The page title, the language, and links to stylesheets all go here. Think of it as the settings area the browser reads before drawing anything.
- `<body>`: everything the visitor actually sees on the page
- `<h1>`: a heading, the biggest, boldest text on the page
- `<p>`: a paragraph of regular text
- `<img>`: an image that uses a `src` attribute to point to a picture

### Now on your own page

On the empty line after `</head>`, add `<body>` and `</body>`. Then **inside** the body (between `<body>` and `</body>`), add a paragraph like: `<p>Hello world!</p>`

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>

</html>
```

Learn more:

- [MDN: HTML basics](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics)

## Add content

Headings make text bigger and bolder. Here's a page showing different heading sizes alongside regular paragraph text.

Start with this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Biggest heading</h1>
    <h2>Second biggest</h2>
    <h3>Medium heading</h3>
    <h4>Smaller heading</h4>
    <p>This is a paragraph. It's the basic way to add text to a page.</p>
    <p>You can have as many paragraphs as you want!</p>
  </body>
</html>
```

1. Change the `<h1>` tag to `<h5>`. Compare how the sizes change.
2. Change one of the `<p>` tags into any heading size (`<h1>` through `<h6>`).

When you changed `<h1>` to `<h5>`, the heading got much smaller. HTML has six heading levels; the number tells the browser how important the heading is:

```
<h1>: Biggest
<h2>: Second
<h3>: Medium
<h4>: Smaller
<h5>: Even smaller
<h6>: Smallest
```

The `<p>` tag creates paragraphs of text. You can have as many as you want, and each one starts on a new line.

Every tag that wraps text needs both an opening tag (like `<h1>`) and a closing tag (like `</h1>`).

### Now on your own page

Add an `<h1>` with your name **inside** `<body>`, like: `<h1>Your Name</h1>`. Then add a `<p>` about yourself below it.

Learn more:

- [MDN: HTML text fundamentals](https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/HTML_text_fundamentals)

## Add an image

Images live in an `<img>` tag. It's self-closing (no `</img>`) and needs two things: `src` (the URL) and `alt` (a short description).

Start with this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Cat Cattington</h1>
    <p>Welcome to my website! I love catnaps, cattitude, and catamarans.</p>
    <img src="https://placecats.com/600/400" width="600" />
  </body>
</html>
```

1. Delete the src="..." part from the `<img>` tag. What happens to the image?
2. The image is broken! Add alt to the `<img>` tag, like: `<img alt="A cute cat" />`. This text shows when the image can't load.

When you deleted the `src` attribute, the image disappeared; the browser had no address to fetch. But the `alt` text showed up in its place, letting visitors know what was supposed to be there.

When you added a new URL, the image came back. The `src` is the address of the image file, and `alt` is the backup description.

### How the `<img>` tag works

- `src`: the URL (address) of the image file
- `alt`: text shown if the image can't load, and read by screen readers for accessibility
- `<img>` is **self-closing**: it doesn't wrap around content like `<p>...</p>`

### Now on your own page

Add an `<img src="..." />` tag between `<body>` and `</body>`. Use a real image URL. Right-click any image online and copy its address.

Learn more:

- [MDN: Images in HTML](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML)

## Add Tailwind

HTML sets what's on the page. CSS sets how it looks, but it's a whole separate language. Normally you'd write rules in their own file, like `h1 { color: blue; }`, then link that file to your HTML so the browser knows which rules go with which tags. That's a lot more moving parts than we can fit here, so we're going to skip CSS for now ([MDN's CSS guide](https://developer.mozilla.org/en-US/docs/Web/CSS) is a great place to learn it properly later). Instead we'll use Tailwind: a one-line script that lets you style elements by dropping ready-made labels like `class="text-blue-500"` straight on the tag, no separate rules needed.

Start with this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Cat Cattington</h1>
    <p>Welcome to my website! I love catnaps, cattitude, and catamarans.</p>
    <img src="https://placecats.com/600/400" alt="A cute cat" />
  </body>
</html>
```

1. Add the Tailwind loader inside the `<head>`: `<script src="https://cdn.tailwindcss.com"></script>`
2. Tailwind is loaded. Now add `class="text-blue-500"` to the `<h1>` and watch the heading turn blue.

### The `<script>` tag

The `<script src="https://cdn.tailwindcss.com">` line loads the Tailwind Play CDN, a small JavaScript library. Once loaded, it watches your HTML for class names and generates the matching CSS on the fly, so styles show up instantly without you writing a stylesheet.

### What Tailwind replaces

Normally, to style an element you'd create a `style.css` file, link it with `<link>`, and write rules like `h1 { color: blue; }`. Tailwind replaces all of that. Each class is a pre-made rule, and you apply it directly on the element with `class="..."`. No separate file, no `<link>`, no selectors.

### The class you just used

- `text-blue-500` is `color: #3b82f6;`: that's the blue you see on the heading.

You'll stack a few more of these in the next step.

### Now on your own page

Inside `<head>`, add `<script src="https://cdn.tailwindcss.com"></script>`. Then give one of your elements a Tailwind class, like `class="text-blue-500"` on the `<h1>`.

Learn more:

- [Tailwind utility classes cheat sheet](https://tailwindcss.com/docs/styling-with-utility-classes)

## Style with Tailwind

Stack multiple Tailwind labels in one `class="..."`, separated by spaces, to style an element several ways at once. Here's what a styled version looks like.

Start with this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body>
    <h1 class="text-blue-500">Cat Cattington</h1>
    <p>Welcome to my website! I love catnaps, cattitude, and catamarans.</p>
    <img src="https://placecats.com/600/400" alt="A cute cat" width="600">
  </body>
</html>
```

1. Start by adding `class="text-center"` to the `<body>` tag. Watch the text jump to the center of the page.
2. Now add `bg-pink-100` to the same `class` on the `<body>`. Keep the existing `text-center`, just append the new class with a space: `class="text-center bg-pink-100"`.
3. That cat is huge. Add a `class="w-64"` to the `<img>` so Tailwind shrinks it. The `width="600"` attribute sets the default, and your Tailwind label overrides it.

You stacked two Tailwind classes on the `<body>` at once. Each class is a standalone shortcut for a single CSS rule, and Tailwind merges them without conflict: `class="text-center bg-pink-100"` gives you centered text AND a pink background, with no stylesheet in sight.

### The classes you just used

- `text-center` is `text-align: center;`
- `bg-pink-100` is `background-color: #fce7f3;`

### A few more to try

A short reference of classes in the same three families (background, text color, text style). The size ramp goes `sm` → `base` → `lg` and keeps going up through `xl`, `2xl`, all the way to `9xl`.

- `text-sm` / `text-base` / `text-lg`: small, default, large text
- `text-left` / `text-center` / `text-right`: text alignment
- `font-bold`: bold text
- `italic`: italic text
- `underline`: underlined text
- `uppercase`: ALL CAPS text
- `text-blue-500` / `text-gray-800`: text color (pick any color + shade)
- `bg-pink-100` / `bg-gray-900`: background color (same idea)

When you want more classes, add them to the same `class=""` with spaces in between. Try a few of these on your own site.

### Now on your own page

This is your site. Add Tailwind classes to at least two different elements. Mix and match anything from the reference: text sizes, alignment, text colors, background colors, font weights. The goal is to make the page look the way you want. Full reference: [tailwindcss.com docs](https://tailwindcss.com/docs/styling-with-utility-classes).

Learn more:

- [Tailwind colors](https://tailwindcss.com/docs/colors)
- [Tailwind font size](https://tailwindcss.com/docs/font-size)
- [Tailwind font weight](https://tailwindcss.com/docs/font-weight)

## Write a README

A README is a short file that tells people what your project is. It's written in Markdown, a plain-text format with a couple of simple symbols for formatting.

```markdown
# My Portfolio

A personal website I built during the Hack Club tutorial.

- Learned **HTML** and **CSS**
- Added my own photo and bio
```

Markdown is just plain text with a few symbols that the renderer turns into formatting. Here are the ones you need:

- `#` at the start of a line makes a big heading. `##` is smaller, `###` smaller still.
- `**bold**` wraps text in asterisks to make it **bold**.
- `- item` at the start of a line makes a bullet point.
- Blank lines separate paragraphs.

That's the whole syntax you need for a first README. Next, write one for your site.

Write a short README for your site. Include a `#` heading on the first line, then a sentence or two below it. A bullet list with `-` is optional.

Learn more:

- [Markdown Guide: Basic Syntax](https://www.markdownguide.org/basic-syntax/)
- [GitHub: About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
