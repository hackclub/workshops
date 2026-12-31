---
title: "Chrome Extension"
description: "Make a Chrome extension with a notepad you can edit."
type: workshop
authors:
  - { name: "shmishtopher", github: "shmishtopher" }
source: "https://workshops.hackclub.com/chrome_extension/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["HTML", "CSS", "JavaScript"]
difficulty: beginner
time: "45 minutes"
imported: true
last_checked: "2026-12-18"
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a28fe8-7c15-72b5-b097-03143b49a43c/0load_unpacked_extension.png"
---

We'll build a little notepad in a Chrome popup. Type a note, close the popup and open it again to get your text back.

## Creating a New Extension

All Chrome extensions start with a `manifest.json` file that describes the extension and its permissions. Create an empty directory called `hack-pad` and save this file inside it.

```json
{
  "name": "Hack Pad",
  "version": "1.0",
  "description": "A Hack Club Workshop",
  "manifest_version": 3
}
```

To load our extension into Chrome, navigate to `chrome://extensions`, toggle developer mode, and click "Load unpacked". Select your working directory (the one containing your manifest), and you should see a card that looks like this:

![Load unpacked extension](https://cdn.hackclub.com/01a28fe8-7c15-72b5-b097-03143b49a43c/0load_unpacked_extension.png)

## Adding an Interface

If we want to give our extension a GUI, we need to specify it in our `manifest.json`. Our application will launch a simple popup, which we can specify in the `action` field.

```json
{
  "name": "Hack Pad",
  "version": "1.0",
  "description": "A Hack Club Workshop",
  "manifest_version": 3,
  "action": {
    "default_title": "Hack Pad",
    "default_popup": "pages/popup.html"
  }
}
```

Create three new directories: "pages", "scripts", and "styles" in the root of your project. Add `popup.html`, `main.js`, and `popup.css` to their respective directories.

```html
<!-- pages/popup.html -->

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="../styles/popup.css" />
    <title>Hack Pad</title>
  </head>
  <body>
    <div class="notepad">
      <h1>Hack Notes</h1>
      <div id="notepad" contenteditable="plaintext-only" role="textbox" aria-label="Note" aria-multiline="true"></div>
    </div>

    <script src="../scripts/main.js"></script>
  </body>
</html>
```

```css
/* styles/popup.css */

html,
body {
  width: 500px;
  height: 400px;
  padding: 0;
  margin: 0;

  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}

.notepad {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  margin-top: auto;
  margin-bottom: 15px;

  width: 100%;
  height: 100%;
}

.notepad > h1 {
  font-family: Verdana, Geneva, Tahoma, sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #333333;
}

.notepad > div {
  width: calc(100% - 30px);
  height: calc(100% - 15px);
  background-color: #f9f9f9;
  border-radius: 5px;
  overflow-y: auto;

  box-sizing: border-box;
  outline: none;
  padding: 10px;
}

.notepad > div::-webkit-scrollbar {
  width: 6px;
}

.notepad > div::-webkit-scrollbar-track {
  width: 6px;
  background: #f9f9f9;
}

.notepad > div::-webkit-scrollbar-thumb {
  position: relative;
  right: 5px;
  width: 6px;
  background: #e0e0e0;
  border-radius: 3px;
}
```

To view our popup, reload the extension and choose **Hack Pad** from the extensions menu (top right of the browser window). You'll see a popup that looks like this:

![popup](https://cdn.hackclub.com/01a28fe8-7eac-76c6-a8b2-b90d47621ff4/1popup.png)

The `contenteditable` attribute lets you type into the box. Try typing a word and closing the popup. When you open it again, the word is gone because Chrome creates a fresh popup each time.

## Adding Functionality

Use [Chrome's storage API](https://developer.chrome.com/docs/extensions/reference/api/storage) to save the note in this browser profile. Give the extension the `storage` permission by updating `manifest.json`.

```json
{
  "name": "Hack Pad",
  "version": "1.0",
  "description": "A Hack Club Workshop",
  "manifest_version": 3,
  "permissions": ["storage"],
  "action": {
    "default_title": "Hack Pad",
    "default_popup": "pages/popup.html"
  }
}
```

With the "storage" API enabled, we can use it in `main.js`:

```js
// scripts/main.js

const notepad = document.getElementById('notepad')
notepad.contentEditable = 'false'

chrome.storage.local.get({ notepad: '' }, (saved) => {
  notepad.innerText = saved.notepad
  notepad.contentEditable = 'plaintext-only'
  notepad.focus()

  notepad.addEventListener('input', () => {
    const text = notepad.textContent ? notepad.innerText : ''
    chrome.storage.local.set({ notepad: text })
  })
})
```

We give `get` an empty string as the default. That's what you see the very first time, before there's anything to load. We wait for the saved note before enabling editing so a slow read can't overwrite your first few letters.

The `input` event fires when you type, paste or delete text. Chrome can leave a `<br>` in an empty editor. Checking `textContent` lets us save an empty string in that case. Otherwise, `innerText` keeps the line breaks in your note. Local storage stays in this Chrome profile and is cleared if you remove the extension.

Go back to `chrome://extensions`, reload Hack Pad and open the popup. It should start blank. Paste a two-line note, close the popup and reopen it. Now clear the whole note and reopen it once more. It should be blank again!

## Challenges

1. Give your extension an icon (hint: add it to the manifest)
2. Add the ability to save multiple notebooks
3. Pack and publish your extension!

Try adding a character counter that updates in the same `input` listener. Can you also show the count when the popup first opens?
