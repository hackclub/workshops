---
title: "Build a website with Tailwind CSS"
description: "Style a page with Tailwind classes instead of writing CSS, including colours, spacing, grids and responsive layouts."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://docs.google.com/presentation/d/e/2PACX-1vRzZoNoMDwq340x6XvRoZqSOLxQ2tJk3w-t1_hH9CI4XRNzF-34hydf4bZ1lEFX9gKyxp1ANrnfSxDR/pub"
topics: [Web]
languages: ["HTML", "CSS"]
ysws: grub
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e681-7e22-b122-e0bcb09dba94/tailwind-css.png"
---

Tailwind CSS is a set of ready-made style classes that you use in your HTML, so you don't need a separate CSS file. A styled button that would take several lines of CSS takes one line of classes.

In this guide you'll build a small page for a plant club: a navigation bar, a heading, three cards that rearrange themselves on a phone, and a footer. You add one part at a time and look at it after every step.

## 1. Start the page

You need an `index.html` file. [Set up a web page](/docs/place-to-code/#a-web-page) shows you where to write it. Put this in it:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sunny Plant Club</title>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  </head>
  <body class="bg-slate-100 text-slate-900">
    <h1>Grow something</h1>
  </body>
</html>
```

The `<script>` line adds Tailwind. It reads the classes on your page and makes the CSS for them in the browser. That is perfect for learning and small projects. For a big website, Tailwind's makers suggest [one of the other ways to install it](https://tailwindcss.com/docs/installation).

`bg-slate-100` makes the background a very light grey and `text-slate-900` makes the text almost black. The number is the shade: `50` is very light and `950` is very dark. You can swap `slate` for any of [Tailwind's colours](https://tailwindcss.com/docs/colors).

Open the page. The background is light grey, but the heading looks like normal text. That's right: Tailwind takes away the browser's own styles, so everything looks plain until you give it classes.

## 2. Give the heading some size

Swap the `<h1>` line for this:

```html
    <main class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold">Grow something</h1>
      <p class="mt-2 text-slate-600">Three easy plants to start with.</p>
    </main>
```

- `text-4xl` makes the text big and `font-bold` makes it bold.
- `container` stops the page from getting too wide, and `mx-auto` puts it in the middle.
- `px-4` leaves space on the left and right, inside the box. `py-8` does the same at the top and bottom.
- `mt-2` is a margin above the line, so space outside the box. One step is usually 4 pixels, so `mt-2` is 8.

Try `text-6xl` or `mt-10` and reload, then change it back.

## 3. Add a navigation bar

This goes right after `<body ...>`, above `<main>`:

```html
    <nav class="bg-emerald-700 text-white">
      <div class="container mx-auto flex items-center justify-between px-4 py-3">
        <span class="text-xl font-bold">Sunny Plant Club</span>
        <a href="#plants" class="hover:underline">Plants</a>
      </div>
    </nav>
```

You now have a green bar. `flex` puts the name and the link next to each other, `items-center` lines up their middles, and `justify-between` pushes them to opposite ends.

Move your mouse over the link. `hover:underline` only works while the mouse is there. You can put `hover:` in front of other classes too, like `hover:text-yellow-300`.

## 4. Make one card

Put this under the `<p>`, still inside `<main>`:

```html
      <div id="plants" class="mt-6">
        <div class="rounded-lg bg-white p-4 shadow-sm">
          <h2 class="text-xl font-bold">Basil</h2>
          <p class="mt-2">Likes a sunny windowsill and damp soil.</p>
        </div>
      </div>
```

`rounded-lg` rounds the corners, `bg-white` makes it stand out from the grey, `p-4` leaves space on all four sides and `shadow-sm` adds a faint shadow. Together they make a box look like a card. The `id` is where the link in the bar jumps to.

## 5. Put three cards next to each other

Copy the card twice inside `<div id="plants">` and change the text. Then give the outer `<div>` these classes:

```html
      <div id="plants" class="mt-6 grid grid-cols-3 gap-4">
```

`grid grid-cols-3` makes three columns and `gap-4` leaves space between them.

## 6. Make it work on a phone

Pull your window as narrow as a phone. Three columns are far too tight. Change the line once more:

```html
      <div id="plants" class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
```

Now it starts with one column. `md:` means "from this width up", usually 768 pixels, so wide windows still get three. Slowly make the window wider and watch the cards jump. There are also `sm:`, `lg:`, `xl:` and `2xl:` for other widths.

## 7. Add the footer

Under `</main>`:

```html
    <footer class="py-4 text-center text-sm text-slate-500">Made with Tailwind CSS</footer>
```

That's the whole page!

<details>
<summary>The whole index.html</summary>

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sunny Plant Club</title>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  </head>
  <body class="bg-slate-100 text-slate-900">
    <nav class="bg-emerald-700 text-white">
      <div class="container mx-auto flex items-center justify-between px-4 py-3">
        <span class="text-xl font-bold">Sunny Plant Club</span>
        <a href="#plants" class="hover:underline">Plants</a>
      </div>
    </nav>

    <main class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold">Grow something</h1>
      <p class="mt-2 text-slate-600">Three easy plants to start with.</p>

      <div id="plants" class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div class="rounded-lg bg-white p-4 shadow-sm">
          <h2 class="text-xl font-bold">Basil</h2>
          <p class="mt-2">Likes a sunny windowsill and damp soil.</p>
        </div>
        <div class="rounded-lg bg-white p-4 shadow-sm">
          <h2 class="text-xl font-bold">Aloe vera</h2>
          <p class="mt-2">Wants bright light and very little water.</p>
        </div>
        <div class="rounded-lg bg-white p-4 shadow-sm">
          <h2 class="text-xl font-bold">Spider plant</h2>
          <p class="mt-2">Copes well if you forget about it for a while.</p>
        </div>
      </div>
    </main>

    <footer class="py-4 text-center text-sm text-slate-500">Made with Tailwind CSS</footer>
  </body>
</html>
```

</details>

## Make it yours

Change the subject and the colours, and add one more part, such as a list of questions or a big button. A button can start like this:

```html
<a href="#plants" class="inline-block rounded-lg bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-800">See the plants</a>
```

Check that it still works on a phone. To put it online, push it to GitHub, open **Settings**, then **Pages**, and choose the `main` branch.

Looking for a class? The [Tailwind documentation](https://tailwindcss.com/docs/) has a search bar.
