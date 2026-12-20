---
title: "Page Color Picker (advanced guide)"
description: "Build a Chrome extension that picks a color from the current page and copies its hex value."
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: advanced
time: "2 hours"
source: https://github.com/hackclub/widget/blob/main/docs/guides/page-color-picker.md
license: "No license in the source repo"
---
# Page Color Picker (advanced guide)

Add a popup, content script messages, and browser APIs: pick a color from the current page and copy its hex value.

You will write the logic in JavaScript, build the popup with HTML and style it with CSS, and use JSON in `manifest.json` to tell Chrome about the extension.

## 1. Make the folder

Create a folder named `page-color-picker` with four files at the top level: `manifest.json`, `content.js`, `popup.html`, and `README.md`.

## 2. Add manifest.json

The `activeTab` permission lets the popup ask the current page for a color after the user clicks it. The content script runs on http and https pages so it can listen for messages from the popup.

```json
{
  "manifest_version": 3,
  "name": "Page Color Picker",
  "version": "1.0.0",
  "description": "Pick a color from the current page and copy the hex value.",
  "permissions": ["activeTab", "scripting"],
  "action": {
    "default_popup": "popup.html"
  },
  "content_scripts": [
    {
      "matches": ["http://*/*", "https://*/*"],
      "js": ["content.js"]
    }
  ]
}
```

## 3. Add popup.html

`popup.html` is the small window that opens when someone clicks your extension icon: a preview square, a hex value, and one button that starts picking.

> Chrome extensions block inline scripts under Manifest V3. If the button does nothing, move the `<script>` contents into `popup.js` and load it with `<script src="popup.js"></script>`.

```html
<!doctype html>
<html>
  <head>
    <style>
      body { width: 220px; margin: 0; padding: 14px; font-family: Arial, sans-serif; }
      #preview { width: 100%; height: 72px; border: 2px solid #111; background: #ffdf34; }
      button { width: 100%; margin-top: 10px; padding: 9px; font-weight: 700; }
    </style>
  </head>
  <body>
    <strong>Page Color Picker</strong>
    <div id="preview"></div>
    <p id="hex">#ffdf34</p>
    <button id="pick">pick page color</button>

    <script>
      const preview = document.querySelector("#preview");
      const hex = document.querySelector("#hex");
      const button = document.querySelector("#pick");

      button.addEventListener("click", async () => {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        const response = await chrome.tabs.sendMessage(tab.id, { type: "pick-color" });

        preview.style.background = response.color;
        hex.textContent = response.color;
        await navigator.clipboard.writeText(response.color);
      });
    </script>
  </body>
</html>
```

## 4. Write README.md

A short title and description, plus how to load it in Chrome, click the popup, and test picking a color.

## 5. Write content.js

Listen for the `pick-color` message. Use the EyeDropper API when the browser supports it, and fall back to the page background color otherwise.

```js
function rgbToHex(color) {
  const match = color.match(/\d+/g);

  if (!match) {
    return "#ffdf34";
  }

  return (
    "#" +
    match
      .slice(0, 3)
      .map((value) => Number(value).toString(16).padStart(2, "0"))
      .join("")
  );
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type !== "pick-color") {
    return;
  }

  async function pickColor() {
    if ("EyeDropper" in window) {
      const picker = new EyeDropper();
      const result = await picker.open();
      return result.sRGBHex;
    }

    return rgbToHex(getComputedStyle(document.body).backgroundColor);
  }

  pickColor()
    .then((color) => sendResponse({ color }))
    .catch(() => sendResponse({ color: "#ffdf34" }));

  return true;
});
```

## 6. Load it in Chrome

Open `chrome://extensions`, turn on Developer mode, click **Load unpacked**, choose the folder, and pin the extension.

## 7. Test it

Open any normal website, click the extension icon, then **pick page color**. Confirm the preview square and hex text update. Reload the extension in `chrome://extensions` after each edit.

## 8. Put your code on GitHub

Create a public repository named `page-color-picker`, upload the four files, and commit them.
