---
title: "Give Your Website a Pulse"
description: "Build a page that shows NASA's picture of the day, style it and put it online with GitHub Pages."
type: guide
authors:
  - name: "Hack Club"
source: "https://stardance.hackclub.com/missions/nasa-page/guide"
license: none
ysws: stardance
topics: ["Web"]
category: "Websites and CSS"
languages: ["JavaScript"]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/019e7aac-6c87-73b2-9dad-07e80067f865/2026-05-26.png"
---

## Introduction

hi! in this guide we'll build a page that fetches NASA's Astronomy Picture of the Day (APOD) and displays the title, media and explanation. we'll use vite to develop locally and github pages to put it online. there's a practice example too, so you can finish even if the API is down.

if you're new to html and css, try [Build a website](/guides/pixl-130-first-site/) first.

i have divided this guide into small stages so nothing gets tangled.

### prerequisites

-   [Node.js](https://nodejs.org) with a current LTS release installed
-   a [GitHub](https://github.com) account
-   a code editor like [VS Code](https://code.visualstudio.com)
-   [Git](https://git-scm.com/downloads) if you want to deploy the site

### why are we using vite?

vite gives us a local server that refreshes when we edit the page, then bundles the files for github pages. anything we send to the browser is public, including [vite variables](https://vite.dev/guide/env-and-mode) with a `VITE_` prefix. even a github secret gets exposed if you build it into your javascript.

NASA's [picture of the day API](https://github.com/nasa/apod-api) doesn't need a key. if you use an API that does, keep the key on a backend you control.

## Project Setup

open the folder where you want to create your project in vs code, open the terminal and run:

```shell
npm create vite@latest .
```

the `.` tells the terminal to create vite in the current folder instead of making a new subfolder.

when it asks questions, pick:

-   framework: **Vanilla**
-   variant: **JavaScript**

then install dependencies and start the dev server:

1.  install dependencies
    
    ```shell
       npm install
    ```
    
2.  start the dev server
    
    ```shell
       npm run dev
    ```
    

open the URL shown in your terminal (usually `http://localhost:5173`). you should see the vite demo page. that means everything is working.

press ctrl + c to stop the server for now.

### clean out the scaffold files

clear `src/main.js` and `src/style.css`. replace `index.html` with the file below when you get to the HTML section. you can remove any leftover demo assets once nothing imports them. check that `node_modules` and `dist` are in `.gitignore`.

**now the fun part! let’s write some code :D** run `npm run dev` again and keep that terminal open. use the local URL it prints while you work.

## Starting with HTML

### your index.html

the whole file is just below. if its structure looks confusing, don’t worry. most of it is standard HTML boilerplate that every webpage starts with:

`<!doctype html>` tells the browser to use modern HTML  
`<html lang="en">` is the root of the page and sets the language  
`<head>` contains invisible metadata like the page title and settings  
`<body>` contains everything you actually see on the page

you usually won’t touch most of this very often in small projects.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>astronomy</title> <!--put your project title here. in my case, im calling it astronomy.-->
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

this is the base structure for any vite vanilla js project. the only things you will ever change are the `<title>` and what goes inside `<body>`. the `<div id="app">` is just an empty box right now. your javascript will fill it with content at runtime. if you check the elements tab in your browser devtools after the page loads, you will see it filled with the title, image and explanation. even though your html file just says `<div id="app"></div>`. that’s javascript doing its job.

notice `type="module"` in the script tag. it lets us use `import` and waits until the html is parsed before running our code. that's why `document.querySelector("#app")` can find the element.

## Moving on to JavaScript

this is going to be the most fun part. the entire logic of this project lives in `src/main.js`. let’s build it step by step. i would highly suggest completing the tasks given below as they will help solidify your concepts.
before we write a single line of code, let’s think about something.

imagine you are ordering food from a restaurant. you place your order, the kitchen prepares it, and then it gets delivered to you. you don’t just stand frozen at the counter waiting. you sit down, maybe scroll your phone, and when the food arrives you eat it.

fetching data from an API works exactly the same way.

**task 1:** before reading further, try answering this in your own words. how do you think fetching data from the internet works in javascript? don’t worry about being technically correct, just think about it logically. write it down somewhere.

here is the rough flow:

1.  you send a **request** to the API with a URL
2.  the API processes it and sends back a **response**
3.  you **convert** that **response** into **usable data**
4.  you **display** it on the page

keep this flow in your head as you go through the tasks below. every step of the code maps directly to one of these four steps. by the end of the javascript section you will have implemented all four yourself.

### set up the request

start `src/main.js` with these lines. the import connects our stylesheet. we'll fill it in later.

```javascript
import "./style.css";
const COUNT = 1;
```

`COUNT` is how many pictures we ask for. if NASA returns an error, jump to [the complete code](#the-complete-code) and use the sample to try the same layout tasks.

### show something while loading

before we write any fetch code, try **task 2** first:  
open `src/main.js` and try to display the text “hello world” inside the `#app` div using javascript. don’t look anything up yet, just give it a try and see what happens.

`document.querySelector("#app")` finds the element with `id="app"` in your html. `.innerHTML` sets the content inside it. we will show “loading…” in our case immediately so the page is never blank while waiting for the api.

```javascript
document.querySelector("#app").innerHTML = "<p>loading...</p>";
```

![The code that shows loading on the page](https://cdn.hackclub.com/019e7aa6-2d2d-7c14-84f5-a557af1faa07/2026-05-25%20(5).png)

### fetch the data

`fetch` makes a network request to the nasa api in the background.

```javascript
fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=${COUNT}`)
```

notice the backticks instead of quotes. that’s because we’re embedding `${COUNT}` inside the url. the `${}` syntax replaces the variable with its actual value at runtime.

for example:

```javascript
const name = "alisha";
console.log(`hello ${name}`) // prints: hello alisha
console.log("hello ${name}") // prints: hello ${name}
```

regular quotes treat `${}` as plain text. backticks treat it as code.

### handle the response

now that we have fetched the data, we need to handle what comes back. before i show you how, let’s think about it:

**task 3:** `fetch` gives you back a raw response. kind of like receiving a letter that’s still in the envelope. what do you think you need to do before you can actually read the data inside it? give it a thought, then try writing it yourself.

once you have tried, here is how it works:

```javascript
.then(response => response.json())
```

`fetch` returns a promise, meaning it runs in the background while the rest of the page loads. `.then` runs when it finishes. `response.json()` converts the raw response into a javascript object you can work with.

### use the data

now you actually have the data in your hands. but before i show you what to do with it, here is a task:

**task 4:** you have `data` available now, which is the picture nasa sent back. how do you think you would display just the title on the page? remember what you learned in task 2 about `innerHTML`. give it a try before moving on.

chain this onto the previous `.then` in `main.js`, then open your browser console to see what NASA sent back.

```javascript
.then(([data]) => {
    console.log(data);
})
```

nasa sends a list of pictures, even when you ask for one. the square brackets in `([data])` take the first one out.

> **note:** these `.then()` blocks cannot float around by themselves. they must be chained directly onto the back of your `fetch()` statement like a continuous pipeline as shown in the complete code

you will see fields like `data.title`, `data.hdurl`, `data.explanation`, and `data.media_type`. it should look something like this (NASA has added a few fields since this screenshot):

![The data from the API in the browser's console](https://cdn.hackclub.com/019e7aa7-7d36-769a-85c8-bd3b7f5c1100/2026-05-25%20(6).png)  
the fields we care about are:

-   `data.title`: the name of today’s image
-   `data.hdurl`: the image URL
-   `data.url`: the web page about it
-   `data.explanation`: the description, written in HTML
-   `data.media_type`: tells us if it’s `"image"` or `"video"`

**task 5:** replace the last `.then` with this. `textContent` treats the title as plain text, even if it includes characters like `<`.

```javascript
.then(([data]) => {
  document.querySelector("#app").textContent = data.title;
})
```

![The page with the title Thackeray's Globules](https://cdn.hackclub.com/019e7aa8-536a-74b8-b855-08d3c291ee1b/2026-05-25%20(7).png)

**task 6:** try creating an `h1`, an `img` and a `p` inside the same callback. use `document.createElement`, set the image's `src` and give the paragraph some text.

```javascript
.then(([data]) => {
  const heading = document.createElement("h1");
  heading.textContent = data.title;
  const image = document.createElement("img");
  image.src = data.hdurl;
  image.alt = data.title;
  const caption = document.createElement("p");
  caption.textContent = data.explanation;
  document.querySelector("#app").replaceChildren(heading, image, caption);
})
```

the image might be huge right now. we'll fix that with css. you'll also see tags like `<a>` in the explanation. the complete code turns them into plain text.

### handle image or video

sometimes the picture of the day is a video. an `img` can't display that. check `data.media_type` and link to NASA's page (`data.url`) for videos. keep the heading, media and explanation together by calling `replaceChildren` once at the end.

### handle errors

`fetch` can succeed at contacting the server even if the response is an error like 503. check `response.ok` before you read the JSON. if that fails, the `catch` block below shows our own sample moon and reports the problem in the console.

### the complete code

replace everything in `src/main.js` with this. if you've got this far, take a sip of H2O :D

```javascript
import "./style.css";

const COUNT = 1;
const app = document.querySelector("#app");
const sample = {
  title: "Practice view: a crescent moon",
  media_type: "sample",
  explanation: "This is a CSS sketch. Try loading the page again later for NASA’s picture."
};

function plainText(html) {
  return new DOMParser().parseFromString(html, "text/html").body.textContent;
}

function show(data) {
  const heading = document.createElement("h1");
  heading.textContent = data.title;
  const caption = document.createElement("p");
  caption.textContent = plainText(data.explanation);

  let media;
  if (data.media_type === "sample") {
    media = document.createElement("div");
    media.className = "moon";
  } else {
    const url = new URL(data.media_type === "image" ? data.hdurl : data.url);
    if (url.protocol !== "https:") throw new Error("Expected an HTTPS link");
    if (data.media_type === "image") {
      media = document.createElement("img");
      media.src = url.href;
      media.alt = data.title;
      media.onerror = () => show(sample);
    } else {
      media = document.createElement("a");
      media.href = url.href;
      media.textContent = "View today's media";
    }
  }
  app.replaceChildren(heading, media, caption);
}

app.textContent = "loading...";
fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=${COUNT}`)
  .then(response => {
    if (!response.ok) throw new Error(`NASA returned ${response.status}`);
    return response.json();
  })
  .then(([data]) => show(data))
  .catch(error => {
    console.warn(error);
    show(sample);
  });
```

to try the sample on purpose, temporarily replace the URL inside `fetch(...)` with `"./missing.json"`. you should see the practice heading and explanation. the moon itself appears once you add the CSS. put the original URL back before deploying.

## Styling with CSS

before we get into the interesting stuff, here is a quick refresher on the basics. if you already know these, skip ahead!

| property | what it does |
| --- | --- |
| `#app` | targets the element with `id="app"` |
| `.classname` | targets elements with that class |
| `background` | sets the background color. colors can be hex values like `#100224` or names like `white` |
| `margin: 0` | removes default browser spacing around the element |
| `padding` | adds space inside the element |
| `min-height: 100vh` | makes the element at least as tall as the screen |
| `width` / `height` | sets the size of an element |
| `color` | sets the text color |
| `font-size` | sets how big the text is, `rem` is relative to the root font size |
| `font-weight` | how thick the text is, 900 is the thickest |
| `font-family` | which font to use |
| `text-align` | aligns text left, right, or center |
| `line-height` | spacing between lines of text |
| `max-width` | prevents the element from getting wider than this value |
| `margin: 0 auto` | centers a block element horizontally |
| `text-decoration: underline` | adds underline to text |

if any of this is unfamiliar, i’d recommend going through [MDN’s CSS basics](https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps) first and coming back. this section focuses on two concepts you probably haven’t seen before: **pseudo-elements** and **clip-path**. those are the ones that make this design work and the ones worth spending time on.

### body

`margin: 0` removes the default white gap browsers add around the page. `min-height: 100vh` means the body is at least as tall as the screen. `vh` stands for viewport height. `isolation: isolate` keeps the strips behind the content and above the body's background. paste this into `src/style.css`.

```css
body {
  margin: 0;
  min-height: 100vh;
  isolation: isolate;
  background: #100224;
  color: white;
  font: 1.1rem/1.6 system-ui, sans-serif;
  text-align: center;
}

#app { width: min(80%, 48rem); margin: 0 auto; padding: 2rem 0; }
img { display: block; max-width: 100%; height: auto; margin: auto; }
a { color: #d7baff; }
.moon {
  width: min(56vw, 17rem);
  aspect-ratio: 1;
  margin: auto;
  border-radius: 50%;
  box-shadow: inset 3rem -1rem #fff5ca;
}
```

you should be able to see the difference here:  
![The page after the margins were removed](https://cdn.hackclub.com/019e7aac-6c87-73b2-9dad-07e80067f865/2026-05-26.png)  
![The page before the margins were removed](https://cdn.hackclub.com/019e7aad-3157-7ad0-8640-0a35605d99e7/2026-05-26%20(1).png)

### body::before and body::after

these are called **pseudo-elements**, they are fake elements that css creates without you writing any html. `content: ''` is required to make them appear even though they have no text. `position: fixed` keeps them stuck to the sides even when you scroll. `z-index: -1` puts them behind all your content.  
![Three steps of adding a purple strip to the side of the page](https://cdn.hackclub.com/019e7aad-cf8f-7c1d-af10-23a592e56a08/BeFunky-collage%20(1).jpg)

add this below the first block. the second strip is a mirror of the first.

```css
body::before,
body::after {
  content: "";
  position: fixed;
  inset: 0 auto 0 0;
  width: 7vw;
  background: #7941bb;
  z-index: -1;
}

body::after { left: auto; right: 0; transform: scaleX(-1); }
```

### clip-path: polygon()

this is the fun one. by default `body::before` and `body::after` are just plain rectangles. `clip-path: polygon()` cuts them into any shape you want by defining a list of points. `clip-path` cuts an element into any shape you define using coordinates. `polygon()` think of it like this: you have a rectangular piece of paper and you’re cutting along a zigzag line with scissors. `clip-path` is the scissors, `polygon()` is the path you cut along.

the points are written as `x% y%` pairs going around the shape. append this rule and try moving one of the inner points from `65%` to `35%` to see which notch gets deeper.

```css
body::before,
body::after {
  clip-path: polygon(
    0 0, 100% 0, 65% 10%, 100% 20%, 65% 30%,
    100% 40%, 65% 50%, 100% 60%, 65% 70%,
    100% 80%, 65% 90%, 100% 100%, 0 100%
  );
}
```

### google fonts

google fonts is a free library of fonts you can use in any project without downloading anything. you just add a link in your html and use the font name in css.

go to [fonts.google.com](https://fonts.google.com), pick any font you like, once you have selected your fonts, click **“get font”** then **“get embed code”** and it will give you the exact link to paste in your html. no need to copy it manually.

in my case i am using:

-   [Orbitron](https://fonts.google.com/specimen/Orbitron) for the title.
-   [Black Ops One](https://fonts.google.com/specimen/Black+Ops+One) for the body text.  
    add this in your `index.html`, inside `<head>`.

```html
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@900&family=Black+Ops+One&display=swap" rel="stylesheet">
```

then use them in css with `font-family: 'Orbitron', sans-serif`. the `sans-serif` at the end is a fallback. if google fonts fails to load, the browser uses its default sans-serif font instead.

```css
h1 {
  font-family: 'Orbitron', sans-serif;
}

p {
  font-family: 'Black Ops One', sans-serif;
}
```

![The page with a new font from Google Fonts](https://cdn.hackclub.com/019e7aaf-506e-7731-aa55-baeba12d6f1e/2026-05-26%20(12).png)

### @media (max-width: 600px)

one last thing. on small screens the side strips overlap the content. we hide them on phones using a media query:

```css
@media (max-width: 600px) {
  body::before,
  body::after {
    display: none;
  }
}
```

a **media query** applies styles only when a condition is true. in this case when the screen is narrower than 600px. resize your browser window and watch the strips disappear. that’s it, no javascript needed.  
![The page on a narrow screen without the strips](https://cdn.hackclub.com/019e7aaf-f5a8-7f91-aa67-948410aed3c5/2026-05-26%20(6).png)

and that’s a wrap on the styling! stop the dev server, then run `npm run build` and `npm run preview`. try the preview link in both a wide and a narrow window.

## Pushing to GitHub and Deploying

want to share it? here's how to publish a github project page. stop the preview with Ctrl+C first.

### push to github

create a new repository on github. go to [github.com](https://github.com), click `+` then “new repository”. name it whatever your project is called, set it to public, and **do not add a README or any other files**. replace `yourusername` and `your-repo-name` below and run these commands one by one.

```shell
git init
git remote add origin https://github.com/yourusername/your-repo-name.git
git branch -M main
git add .
git commit -m "first commit"
git push -u origin main
```

### configure vite for github pages

create `vite.config.js` in your project root and replace `your-repo-name` with your actual repo name:

```javascript
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/your-repo-name/',
})
```

this tells vite where your site will be hosted. without it your assets won’t load on github pages.

### create the deploy workflow

what has to happen every time you push a change? github needs to check out your code, install the dependencies from `package-lock.json` with `npm ci`, run `npm run build` and publish the resulting `dist` folder.

here's a workflow based on the [official vite deployment docs](https://vite.dev/guide/static-deploy.html#github-pages). create `.github/workflows/deploy.yml` and paste this in.

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: lts/*

      - run: npm ci

      - run: npm run build

      - uses: actions/configure-pages@v6

      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist

      - uses: actions/deploy-pages@v5
        id: deployment
```

### enable github pages

1.  go to your repo → settings → pages
2.  under “source” select “github actions”
3.  save

then push everything:

```shell
git add .
git commit -m "add deploy workflow"
git push
```

go to the actions tab on github and watch it run. when you see a green checkmark your site is live at: `https://yourusername.github.io/your-repo-name/`

### common errors and fixes

| error | cause | fix |
| --- | --- | --- |
| `cannot set properties of null` | `querySelector` found nothing | make sure `<div id="app">` exists in `index.html` and the script tag is below it in `<body>` |
| you see the practice moon instead of NASA's picture | the request to NASA failed | open the console to read the reason, then try again later |
| blank page | a typo in `main.js` stops everything | open the console. it names the file and the line |
| still seeing vite demo page | old scaffold code still in `main.js` or `style.css` | select all and replace completely |
| 404 on github pages | wrong base path in `vite.config.js` | make sure `base` matches your exact repo name |

one last thing: this workflow only runs when you push to `main`. so every time you make changes to your project, commit and push:

```shell
git add .
git commit -m "describe what you changed"
git push
```

github will automatically rebuild and redeploy your site. you don’t have to touch the workflow again. it just runs in the background every time. think of it as your personal deployment robot that wakes up every time you push code.

## That's it!

here is what we have now:  
![The finished page: a title, a galaxy and its explanation between two purple zigzag strips](https://cdn.hackclub.com/019e7ab0-8296-7103-b85f-1821f63f7e45/2026-05-26%20(7).png)

open the link in the completed github pages deployment and check that you see either today's media or the labeled practice view. now make it yours! try adding a clock or changing the colors.
