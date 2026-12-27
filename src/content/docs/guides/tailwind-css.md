---
title: "Build a website with Tailwind CSS"
description: "Style a page with Tailwind classes instead of writing CSS, including colours, spacing, grids and responsive layouts."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://docs.google.com/presentation/d/e/2PACX-1vRzZoNoMDwq340x6XvRoZqSOLxQ2tJk3w-t1_hH9CI4XRNzF-34hydf4bZ1lEFX9gKyxp1ANrnfSxDR/pub"
topics: [Web]
languages: ["HTML", "CSS"]
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
---

Tailwind CSS is a set of ready-made style classes that you use in your HTML, so you don't need a separate CSS file. A styled button that would take several lines of CSS takes one line of classes.

## Install it

1. Open the [Play CDN page](https://tailwindcss.com/docs/installation/play-cdn).
2. Copy the line that starts with `<script`.
3. Paste it into the `<head>` of your HTML file.

## Containers

A container centres the page content, limits its width and keeps it off the screen edges. `mx-auto` centres it, because a container isn't centred on its own.

```html
<div class="container mx-auto">
  <!-- Content goes here -->
</div>
```

## Colours

Use `text-[color]` for text and `bg-[color]` for backgrounds. See [all the colours](https://tailwindcss.com/docs/colors).

```html
<h1 class="text-blue-300">Blue text</h1>
<div class="bg-blue-300">Blue background</div>
```

## Text

```html
<h1 class="text-4xl">Big text</h1>
<h1 class="font-bold italic">Bold and italic</h1>
<h1 class="font-[Open_Sans]">A different font (import the font first)</h1>
```

## Padding and margins

`px-2` adds horizontal padding and `py-4` vertical padding. `pt-`, `pb-`, `pl-` and `pr-` set one side. Margins work the same way with `m`. Every unit is 4px.

```html
<div class="px-2 py-4">Padding</div>
<div class="mx-2 my-4">Margin</div>
```

## Grids

Grid classes set columns, place items in them and control the gaps.

```html
<div class="grid grid-cols-4 gap-4">
  <div>01</div>
  <div>02</div>
</div>
```

## Responsive design

Responsive design makes a site look good on phones and computers. The prefixes `sm:`, `md:`, `lg:`, `xl:` and `2xl:` apply a class from that screen width up.

```html
<div class="p-4 sm:p-6 md:p-8 lg:p-10">…</div>
<div class="grid grid-cols-1 md:grid-cols-3">…</div>
```

The first uses more padding on wider screens. The second shows one column on phones and three from 768px up.

## Try it

Build a page with containers, real content, a design that works on a phone, and at least two features such as a navbar, footer, sidebar, cards or an FAQ. To publish it, push to GitHub, open **Settings**, then **Pages**, and choose the `main` branch.

The [Tailwind documentation](https://tailwindcss.com/docs/) has a search bar for anything else.
