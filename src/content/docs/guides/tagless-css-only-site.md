---
title: "Make a page with CSS and no elements"
description: "Draw headings, shapes and layout from an empty body using CSS alone."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://tagless.hackclub.com/docs/resources/css-only-site"
ysws: tagless
topics: [Web]
languages: ["CSS"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e519-7a50-8d55-b3f79335b8ba/tagless-css-only-site.png"
---

A web page is normally full of tags like `<h1>`, `<p>` and `<div>`. In this guide you build one with an empty `<body>`. Every word, line and dot on it comes from CSS.

You'll build one page step by step: a menu, a big title, a subtitle, a numbered list and a footer with a drawn dot. After that you get a box of tricks to change it with. You should know a bit of HTML and CSS first. [CSS Basics](/guides/guide-to-web-dev-02-css-basics/) is a good start.

## the trick: pseudo-elements

CSS can add two extra boxes to almost any element, one before its content and one after it. They are called **pseudo-elements**, and you pick them with `::before` and `::after`. They only exist when you give them a `content`:

```css
body::before {
  content: "hello!";
  display: block;
}
```

`content` is the text inside the box. `display: block` puts the box on its own line and lets you set its width, height and margins. Without it, the box behaves like a word in a sentence.

## 1. start with an empty page

Make an `index.html` with this in it. The `<body>` stays empty until the end.

```html
<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>tinysite</title>
    <style>
      body::before {
        content: "hello!";
        display: block;
      }
    </style>
  </head>
  <body></body>
</html>
```

Open it. There's text on the page, but no tag for it. Right-click the text and choose **Inspect**: the browser shows a `::before` inside the empty body.

From here on, everything goes between `<style>` and `</style>`. Take out the `body::before` block again.

## 2. set the colors

```css
:root {
  --bg: #12101a;
  --fg: #f4efe6;
  --muted: #8b8697;
  --accent: #ff6b4a;
}

*, *::before, *::after { box-sizing: border-box; }

html {
  counter-reset: n;
  background: var(--bg);
  color: var(--fg);
  font: 18px/1.6 system-ui, sans-serif;
  max-width: 42rem;
  margin: 0 auto;
  padding: 2rem 1.5rem 4rem;
}

body { margin: 0; }
```

The names that start with `--` are your own colors, so you only have to change them in one place. `counter-reset: n` starts a counter that you need in step 6. Reload: the page is dark and empty.

## 3. make the head visible

You need more than two boxes. The `<head>` has some too, but browsers hide it with `display: none`. That's only a default, so you can change it:

```css
head, title, style { display: block; }
style { font-size: 0; line-height: 0; }
```

Reload. The title of your page is now on the page itself! The second line hides something: a visible `<style>` shows its own CSS as text. Take that line out for a moment to see it, then put it back.

Now `head`, `title` and `style` each have a `::before` and an `::after` as well. They show up in the order they have in the file, so first the boxes in the head, then the ones in the body, and `html::after` last.

## 4. turn the title into a headline

```css
title {
  color: var(--accent);
  font: 800 clamp(3rem, 14vw, 6rem)/1 system-ui, sans-serif;
  letter-spacing: -0.04em;
  transition: letter-spacing 0.3s;
}
title::first-letter { color: var(--fg); }
title:hover { letter-spacing: 0; }
```

`clamp(3rem, 14vw, 6rem)` lets the text grow with the window, but never smaller than `3rem` or bigger than `6rem`. Move your mouse over the title and watch the letters spread out.

This is real text, so people can select it. It's also the text in the browser tab, so the two are always the same.

## 5. add a menu and a subtitle

```css
head::before {
  content: "about  /  work  /  contact";
  display: block;
  white-space: pre;
  margin-bottom: 4rem;
  color: var(--muted);
  font: 0.85rem/1 ui-monospace, monospace;
}

style::before {
  content: "a website with zero tags.\A written in css, running in your browser.";
  display: block;
  white-space: pre-line;
  margin: 1.5rem 0 3rem;
  font-size: 1.25rem;
  line-height: 1.5;
}
title:hover + style::before { color: var(--accent); }
```

`\A` is a new line. HTML normally swallows new lines and double spaces, and `white-space` tells it to keep them. The subtitle needs its own `font-size`, because `style` is set to 0.

The menu only looks like one. A box made by CSS can't be a link.

## 6. number a list

```css
style::after, body::before, body::after {
  counter-increment: n;
  display: block;
  padding: 1rem 0;
  border-top: 1px solid #ffffff1f;
  font-size: 1rem;
  line-height: 1.6;
}
style::after { content: counter(n, decimal-leading-zero) "  text comes from the content property"; }
body::before { content: counter(n, decimal-leading-zero) "  counters number things for you"; }
body::after  { content: counter(n, decimal-leading-zero) "  every pseudo-element is its own box"; }
```

`counter-increment: n` adds 1 to the counter for each box, and `counter(n, decimal-leading-zero)` prints it as `01`, `02` and `03`.

## 7. draw a dot in the footer

`content` can also hold a picture. Here it's a tiny drawing, written right into the CSS as an SVG:

```css
html::after {
  content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14'%3E%3Ccircle cx='7' cy='7' r='7' fill='%23ff6b4a'/%3E%3C/svg%3E") "  built with no tags";
  display: block;
  margin-top: 3rem;
  color: var(--muted);
  font-size: 0.85rem;
}
```

`%23` is the `#` of the color and `%3C` and `%3E` are `<` and `>`, because those signs can't stand in an address.

That's your page! Swap in your own words and colors.

<details>
<summary>The whole index.html</summary>

```html
<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>tinysite</title>
    <style>
      :root {
        --bg: #12101a;
        --fg: #f4efe6;
        --muted: #8b8697;
        --accent: #ff6b4a;
      }

      *, *::before, *::after { box-sizing: border-box; }

      html {
        counter-reset: n;
        background: var(--bg);
        color: var(--fg);
        font: 18px/1.6 system-ui, sans-serif;
        max-width: 42rem;
        margin: 0 auto;
        padding: 2rem 1.5rem 4rem;
      }

      body { margin: 0; }

      /* let the head's children render */
      head, title, style { display: block; }
      style { font-size: 0; line-height: 0; }

      /* nav */
      head::before {
        content: "about  /  work  /  contact";
        display: block;
        white-space: pre;
        margin-bottom: 4rem;
        color: var(--muted);
        font: 0.85rem/1 ui-monospace, monospace;
      }

      /* hero, using the real page title */
      title {
        color: var(--accent);
        font: 800 clamp(3rem, 14vw, 6rem)/1 system-ui, sans-serif;
        letter-spacing: -0.04em;
        transition: letter-spacing 0.3s;
      }
      title::first-letter { color: var(--fg); }
      title:hover { letter-spacing: 0; }

      /* subtitle */
      style::before {
        content: "a website with zero tags.\A written in css, running in your browser.";
        display: block;
        white-space: pre-line;
        margin: 1.5rem 0 3rem;
        font-size: 1.25rem;
        line-height: 1.5;
      }
      title:hover + style::before { color: var(--accent); }

      /* numbered list across three boxes */
      style::after, body::before, body::after {
        counter-increment: n;
        display: block;
        padding: 1rem 0;
        border-top: 1px solid #ffffff1f;
        font-size: 1rem;
        line-height: 1.6;
      }
      style::after { content: counter(n, decimal-leading-zero) "  text comes from the content property"; }
      body::before { content: counter(n, decimal-leading-zero) "  counters number things for you"; }
      body::after  { content: counter(n, decimal-leading-zero) "  every pseudo-element is its own box"; }

      /* footer with an inline svg */
      html::after {
        content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14'%3E%3Ccircle cx='7' cy='7' r='7' fill='%23ff6b4a'/%3E%3C/svg%3E") "  built with no tags";
        display: block;
        margin-top: 3rem;
        color: var(--muted);
        font-size: 0.85rem;
      }
    </style>
  </head>
  <body></body>
</html>
```

</details>

## more tricks

Everything below works on the page you just made. Pick what you like. You have about ten boxes: `::before` and `::after` of `html`, `head`, `title`, `style` and `body`, and of a `<script>` if you add one.

### text

#### special characters

Use a backslash and the hex code for anything you cannot type. Emoji can just be pasted in.

```css
body::after {
  content: "next \2192  \2022  done \2713";
}
```

#### attr(): pull text from attributes

You can hang data on `<body>` or `<html>` and read it back in CSS.

```html
<body data-name="alex"></body>
```

```css
body::before {
  content: "hi, i'm " attr(data-name);
}
```

This is handy if you want your content in one obvious place instead of scattered across a stylesheet.

#### quotes

```css
body::before {
  quotes: "\201C" "\201D";
  content: open-quote "text in curly quotes" close-quote;
}
```

#### text effects

These all work on real elements like `title` and on pseudo-elements.

```css
/* gradient text */
title {
  background: linear-gradient(90deg, #ff6b4a, #ffd166);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

/* outlined text */
body::before {
  -webkit-text-stroke: 2px white;
  color: transparent;
}

/* glow */
body::before { text-shadow: 0 0 20px #ff6b4a; }

/* nicer wrapping on headings */
title { text-wrap: balance; }
```

Some real-element-only selectors are worth knowing too:

```css
title::first-letter { font-size: 1.5em; color: tomato; }   /* drop cap */
body::first-line { letter-spacing: 0.1em; }
::selection { background: #ff6b4a; color: black; }
```

`::first-letter` and `::first-line` do not work on `::before` or `::after` (you cannot nest pseudo-elements), so apply them to `title`, `body`, or `html`.

#### fonts

`@import` is CSS, not a tag, so it works for web fonts.

`@import` has to be the very first thing in your stylesheet, before any other rule.

```css
@import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap");

title { font-family: "Space Grotesk", sans-serif; }
```

If you would rather not depend on an outside site, base64 a font file into an `@font-face` with `src: url(data:font/woff2;base64,...)`.

### images and shapes

#### shapes from gradients

A gradient is an image, and you can stack as many as you want on one box.

```css
body::after {
  content: "";
  display: block;
  height: 240px;
  background:
    radial-gradient(circle at 30% 40%, #ffd166 0 12%, transparent 13%),
    conic-gradient(from 200deg at 60% 60%, #ff6b4a, #7b2cbf, #ff6b4a),
    linear-gradient(#12101a, #3a1c71);
  clip-path: polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%);
}
```

Other tools that turn a plain box into something interesting: `border-radius`, `clip-path`, `mask-image`, `filter`, `backdrop-filter`, and `mix-blend-mode`.

#### pixel art with box-shadow

One 1px box plus a list of shadows gives you a pixel per shadow. This is how most single-element art works. Scale it up with `transform`.

```css
body::after {
  content: "";
  display: block;
  width: 1px;
  height: 1px;
  background: #ff6b4a;
  box-shadow:
    1px 0 #ff6b4a,
    2px 0 #ffd166,
    0 1px #ffd166,
    1px 1px #ff6b4a,
    2px 1px #ffd166;
  transform: scale(16);
  transform-origin: 0 0;
  margin-bottom: 5rem;
}
```

Check out [A Single Div](https://a.singlediv.com/) for how far this goes.

### layout

Pseudo-elements are real flex and grid items of their parent, so normal layout works.

```css
body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 50rem;
  margin: 0 auto;
}

body::before, body::after {
  padding: 1.5rem;
  background: #ffffff10;
  border-radius: 12px;
}

body::before { content: "left column"; }
body::after  { content: "right column"; }

@media (max-width: 600px) {
  body { grid-template-columns: 1fr; }
}
```

For a nav bar that stays put, pin one of the boxes.

```css
head::before {
  content: "about  /  work  /  contact";
  white-space: pre;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  padding: 1rem 1.5rem;
  backdrop-filter: blur(8px);
}
```

`clamp()`, `vw`, and `rem` units do most of the work for responsive text and spacing, so you need fewer media queries than you think.

Respect the user's settings while you are at it:

```css
@media (prefers-color-scheme: light) {
  :root { --bg: #faf7f2; --fg: #12101a; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
}
```

### interaction

#### hover

You cannot hover a pseudo-element by itself, so hover the real element and style the pseudo-element from there.

```css
body:hover::after { color: tomato; }

/* title is followed by style in the head, so + works */
title:hover + style::before { color: tomato; }

/* :has() lets you reach anywhere from a hover */
html:has(title:hover) body::before { transform: translateX(1rem); }
```

`:hover`, `:active`, `:focus-within`, and `:has()` cover a lot of ground on their own.

#### a little JavaScript

If you add a `<script>`, you can toggle a class on `document.body` or `document.documentElement` and let CSS react to it. Since pseudo-elements cannot receive events, put the listener on `body` or `window`, and use the click position if you need to know where it landed.

```js
addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});
```

```css
html.dark { --bg: #000; --fg: #fff; }
```

When CSS runs out of boxes, look at [Canvas](https://tagless.hackclub.com/docs/resources/canvas-api), [SVG via JavaScript](https://tagless.hackclub.com/docs/resources/svg-via-javascript), and [React without JSX](https://tagless.hackclub.com/docs/resources/react-without-jsx).

### animation

#### keyframes

Anything you can style, you can animate.

```css
body::after {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  50% { transform: translateY(-12px); }
}
```

#### typewriter

Use a monospace font so `ch` units match the letters, then reveal the box with `steps()`.

```css
body::before {
  content: "hello, world. no tags here.";
  display: block;
  width: 28ch;
  overflow: hidden;
  white-space: nowrap;
  border-right: 2px solid;
  font: 1.25rem/1.6 ui-monospace, monospace;
  animation: type 3s steps(28) both, blink 0.7s step-end infinite;
}

@keyframes type  { from { width: 0; } }
@keyframes blink { 50% { border-color: transparent; } }
```

#### number counting up

`@property` lets you animate a number, and a counter can print it. This gives you a live counter with zero JavaScript.

```css
@property --n {
  syntax: "<integer>";
  initial-value: 0;
  inherits: false;
}

body::before {
  counter-reset: num var(--n);
  content: counter(num) " commits";
  display: block;
  font-size: 3rem;
  animation: count 3s ease-out forwards;
}

@keyframes count { to { --n: 128; } }
```

#### scroll progress bar

Scroll-driven animations tie an animation to scrolling instead of time.

Support is good in Chromium and newer Safari, so wrap it in `@supports` and let it fail quietly elsewhere.

```css
@supports (animation-timeline: scroll()) {
  html::before {
    content: "";
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: tomato;
    transform-origin: 0 50%;
    animation: grow linear both;
    animation-timeline: scroll(root);
  }
}

@keyframes grow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
```

## gotchas

- **Nothing shows up.** Shapes need `content: ""`. A pseudo-element with no `content` property does not exist.
- **Vertical margin or width does nothing.** The box is still `inline`. Add `display: block` or `flex`.
- **Spaces or newlines vanish.** Whitespace collapses. Use `white-space: pre`, `pre-line`, or `pre-wrap`.
- **Your raw CSS is on the page.** You made `style` visible. Set `style { font-size: 0; line-height: 0; }`.
- **A head child is missing.** `head` itself needs to be non-`none`, not just the child.
- **Text will not copy or select.** That is how generated content works. Put important text in `title`.
- **Counting order looks wrong.** Counters follow document order, so a box in `head` counts before a box in `body`.
- **DevTools.** Pseudo-elements show up under their parent in the Elements panel. Click the `::before` line to see and edit its styles.

## references

- [CSS `content` (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/content)
- [Using CSS counters (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_counter_styles/Using_CSS_counters)
- [`@property` (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)
- [Scroll-driven animations (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations)
- [A Single Div](https://a.singlediv.com/)
