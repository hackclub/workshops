---
title: "Rust Improvement Engine (JavaScript browser extension)"
description: "Build a JavaScript Chrome extension content script that replaces every Rust mention on a page with Blazing Fast."
topics: [Web]
languages: ["JavaScript"]
tags: ["JavaScript", "Chrome extension", "browser extension"]
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/widget/blob/main/docs/guides/rust-improvement-engine.md
license: "No license in the source repo"
---
Build a content script that changes text on a page: every "Rust" becomes "Blazing Fast".

## 1. Make the folder

- Create a new folder named `rust-improvement-engine`.
- Inside it, create three files: `manifest.json`, `content.js`, and `README.md`.
- Keep all three files in the top level of the folder so Chrome can find them.

## 2. Add manifest.json

`manifest.json` tells Chrome the extension name, version, permissions, and which script should run on web pages. Use Manifest V3. The content script should run on http and https pages so it can look for the word Rust.

```json
{
  "manifest_version": 3,
  "name": "Rust Improvement Engine",
  "version": "1.0.0",
  "description": "Changes every instance of Rust into Blazing Fast.",
  "content_scripts": [
    {
      "matches": ["http://*/*", "https://*/*"],
      "js": ["content.js"]
    }
  ]
}
```

## 3. Write content.js

`content.js` runs inside each matching page. Use a TreeWalker to visit text nodes only. That avoids breaking buttons, links, images, scripts, and layout.

```js
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

let textNode = walker.nextNode();

while (textNode) {
  textNode.nodeValue = textNode.nodeValue.replaceAll("Rust", "Blazing Fast");
  textNode = walker.nextNode();
}
```

## 4. Write README.md

Write a short title and description, plus a few lines on how to load it in Chrome and test it on the [Rust test page](https://widget.hackclub.com/rust-test/).

## 5. Load it in Chrome

1. Open `chrome://extensions`.
2. Turn on Developer mode in the top right.
3. Click **Load unpacked** and choose the `rust-improvement-engine` folder.

## 6. Test it

1. Open https://widget.hackclub.com/rust-test/ and refresh after loading the extension.
2. Confirm Rust becomes Blazing Fast while other page text still works.
3. After editing `content.js`, click the reload button on the extension in `chrome://extensions` before testing again.

## 7. Put your code on GitHub

Create a public repository named `rust-improvement-engine`, upload the three files, and commit them.
