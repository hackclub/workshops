---
title: "Build a small browser extension"
description: "Make a Manifest V3 extension with a popup, a content script and storage."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://braize.hackclub.com/guides/browser-extension/"
ysws: braize
topics: [Web]
languages: ["JavaScript"]
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c763-71ab-8725-3717796dc7e9/braize-browser-extension.png"
---

Your first extension needs one job. Let's save the current page's title and address in Chrome and highlight its headings so you can see what you've saved. Close the popup, open it again, and your last bookmark should still be there.

## Make a folder

Create an `extension` folder in your editor with these five plain text files. No build step needed.

```text
extension/
  manifest.json
  popup.html
  popup.js
  content.js
  styles.css
```

## 1. Write `manifest.json`

Start with Manifest V3.

```json
{
  "manifest_version": 3,
  "name": "Heading Helper",
  "version": "0.1.0",
  "description": "Save one bookmark and highlight the page headings.",
  "action": {
    "default_popup": "popup.html"
  },
  "permissions": ["activeTab", "scripting", "storage"]
}
```

[`activeTab`](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) gives us temporary access to the page when someone clicks the extension. With `scripting` we can run our own file there. `storage` keeps our bookmark on this computer. We don't need access to every site in the background.

## 2. Make the popup work

Put the button and a space for the last bookmark in `popup.html`. Load the script last so it can find both elements.

```html
<!doctype html>
<meta charset="utf-8">
<link rel="stylesheet" href="styles.css">
<button id="save">Save current page</button>
<p id="out"></p>
<script src="popup.js"></script>
```

In `styles.css`, give the popup room to breathe. A long URL should wrap instead of stretching the popup.

```css
body { width: 260px; padding: 12px; font: 14px system-ui; }
button { padding: 8px; }
#out { overflow-wrap: anywhere; }
```

Add this to `popup.js`. The popup starts fresh every time you open it, so first we read the previous bookmark. When you click Save, we run the content script on the active tab and replace the saved bookmark.

```js
const out = document.querySelector('#out');
function show(page) {
  out.textContent = page ? page.title + ' — ' + page.url : 'No saved page yet.';
}
chrome.storage.local.get('lastSavedPage').then(data => show(data.lastSavedPage));

document.querySelector('#save').addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });
    const page = { title: tab.title, url: tab.url };
    await chrome.storage.local.set({ lastSavedPage: page });
    show(page);
  } catch {
    out.textContent = 'Try a normal website. Chrome protects its internal pages.';
  }
});
```

## 3. Add the content script

Unlike the popup, `content.js` sees the website's document. Find every top-level and second-level heading there and give it a yellow outline. An outline won't move the surrounding text.

```js
for (const heading of document.querySelectorAll('h1, h2')) {
  heading.style.outline = '3px solid #ffcc00';
}
```

## 4. Test Locally

1. Go to `chrome://extensions`, enable **Developer mode**, click **Load unpacked** and select the `extension` folder.
2. Visit [Example Domain](https://example.com/). Open the extension from Chrome's extensions menu and click **Save current page**. Look for a yellow outline around the heading.
3. Reload the page. The outline should disappear. Open the popup again. The saved title and URL should still be there.
4. If you change the manifest or content script, click the extension's reload button on `chrome://extensions` and refresh the test page.

## Give it an icon

Chrome supplies a default icon. To use your own, save a square 128 × 128 PNG as `icon.png` next to the manifest. Add the following line just above `"action"`, keeping the trailing comma.

```text
  "icons": { "128": "icon.png" },
```

Reload the extension and check the icon on its card. For more sizes, see [Chrome's icon guide](https://developer.chrome.com/docs/extensions/reference/manifest/icons).

## Let a script run by itself

So far your script waits for a click. A content script can also run on its own, every time you open a page. Let's build a second extension that swaps the word "Rust" for "Blazing Fast".

Make a new folder called `word-swapper` with two files. In `manifest.json`, `matches` lists the pages the script runs on. We start with one test page, so it leaves every other site alone.

```json
{
  "manifest_version": 3,
  "name": "Word Swapper",
  "version": "1.0.0",
  "description": "Swaps one word for another.",
  "content_scripts": [
    {
      "matches": ["https://widget.hackclub.com/rust-test/*"],
      "js": ["content.js"]
    }
  ]
}
```

In `content.js`, a `TreeWalker` visits every piece of text on the page. We skip code, styles and boxes that someone is typing in.

```js
function swapWords() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode = walker.nextNode();

  while (textNode) {
    const parent = textNode.parentElement;
    if (!parent.isContentEditable && !parent.closest('script, style, textarea')) {
      textNode.nodeValue = textNode.nodeValue.replaceAll('Rust', 'Blazing Fast');
    }
    textNode = walker.nextNode();
  }
}

swapWords();
new MutationObserver(swapWords).observe(document, { childList: true, subtree: true });
```

Many sites, including our test page, redraw parts of themselves after they load, which would bring the old words back. The `MutationObserver` on the last line runs `swapWords` again whenever something is added to the page.

Load the new folder the same way as the first one and open the [Rust test page](https://widget.hackclub.com/rust-test/). The words should already be swapped. Then pick your own two words and your own page.
