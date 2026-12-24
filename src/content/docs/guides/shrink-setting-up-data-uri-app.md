---
title: "Setting up a compact HTML app"
description: "Set up an HTML project that builds a compact data URI with Terser."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/shrink/blob/main/app/%28guides%29/app/guides/content/setup.md"
license: "MIT"
ysws: shrink
topics: ["Web"]
category: "Websites and CSS"
languages: ["JavaScript"]
difficulty: intermediate
time: "45 minutes"
finish: false
imported: true
---

You might wonder... How the helly do i write these Data URIs? The truth it: nobody writes the data URI line by hand! You actually write a relatively HTML file, and a build script packs it into the one line :) It's quick and easy to set that up:

## 1. install things

1. An editor. I'd personally recommend [VS Code](https://code.visualstudio.com) if you're getting started.
2. [Node.js](https://nodejs.org), which comes with `npm`. The purpose is that it runs the build script.
3. [git](https://git-scm.com), and an account on any git host you like (GitHub, GitLab, Codeberg, a self-hosted one, whatever!).

## 2. make the folder

Make a new folder called `my-app` (or whatever name you want). In VS Code, go to File → Open Folder and pick it.

Then open a terminal inside VS Code with Terminal → New Terminal (if you're not using VS Code just do it whatever way you want.) Check that Node and git are there:

```sh
node -v
git --version
```

## 3. set up the project

```sh
git init
npm init -y
npm install --save-dev terser
```

By running these commands, it makes a `package.json` and installs terser, which shrinks JavaScript. Now make these files in your folder:

- `src/index.html`, with this to start. You'll replace it with your app soon :D

```html
<body>
  <h1>it works!</h1>
  <style>
    body { background: black; color: white; font-family: sans-serif; }
  </style>
  <script>
    const title = document.querySelector("h1");
    title.onclick = () => (title.textContent = "you clicked it");
  </script>
</body>
```

All of your project goes in this file! Use ONE `<style>` tag for CSS and ONE `<script>` tag for JavaScript. It'll essentially functions as a HTML file, but cooler :-D

## 4. add the build script

Make `build.mjs` in your folder. It's DEFINITELY okay if you don't understand it! Basically all it does is it shrinks your file to a one-line Data URI.

```js
// Turns src/index.html into one data URI. Run: node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { minify } from "terser";

const LIMIT = 3072;
const src = readFileSync("src/index.html", "utf8");

// Squeeze whitespace in shaders written as glsl`...` (terser leaves strings alone).
function glsl(code) {
  return code
    .replace(/\/\/.*|\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([-+*\/=<>(){}\[\];,!&|?:])\s*/g, "$1")
    .trim();
}

let html = "";
for (const part of src.split(/(<script>[\s\S]*?<\/script>|<style>[\s\S]*?<\/style>)/)) {
  if (part.startsWith("<script>")) {
    const js = part.slice(8, -9).replace(/glsl`([^`]*)`/g, (_, s) => JSON.stringify(glsl(s)));
    const { code } = await minify(js, { toplevel: true, compress: { passes: 3 } });
    html += "<script>" + code + "</script>";
  } else if (part.startsWith("<style>")) {
    html += part
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*([{};:,>])\s*/g, "$1")
      .replace(/;}/g, "}");
  } else {
    html += part.replace(/<!--[\s\S]*?-->/g, "").replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
  }
}

// Only these three break a data URI. Encoding anything else costs bytes for nothing.
const uri = "data:text/html," + html.replace(/%/g, "%25").replace(/#/g, "%23").replace(/\n/g, "%0A");

mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", html);
writeFileSync("dist/uri.txt", uri);

const bytes = Buffer.byteLength(uri);
console.log(bytes + " / " + LIMIT + " bytes, " + (bytes > LIMIT ? bytes - LIMIT + " over" : LIMIT - bytes + " left"));
```

```sh
node build.mjs
```

It prints how many bytes you've used (the test file is around 200) and makes a `dist` folder. It exports to `dist/uri.txt`, which is your app as one line in Data URI. You can check it out by pasting the URI link in your browser.

## 5. put it online

On your git host, make a new empty repo. Then in the terminal, you run:

```sh
git add .
git commit -m "first commit!"
```

Your host gives the new repo a URL (it usually ends in `.git`). Copy it, and run these with your URL in place of the placeholder:

```sh
git remote add origin https://your-git-host.com/you/my-app.git
git branch -M main
git push -u origin main
```

To commit:

```sh
git add .
git commit -m "say what you changed"
git push
```

Try to push frequently when you work!

## How do i work?

Edit `src/index.html` and keep it open in a browser tab (drag the file onto the tab).

If you get a blank page, press F12 (Cmd+Option+J on a Mac) to open the console.





