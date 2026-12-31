---
title: "Publishing a Firefox Add-on"
description: "Package a Firefox extension, get it signed by Mozilla and listed on AMO."
type: guide
authors:
  - { name: "KuzuiYaridomi" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/browser-extensions/firefox.mdx"
topics: [Web, Software]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
finish: false
changed: improved
---

Your extension works on your own computer, and now you want others to use it. Firefox add-ons live on [Firefox Add-ons](https://addons.mozilla.org), called AMO for short. Publishing there is free.

One thing is different from Chrome: normal Firefox only installs add-ons that Mozilla has **signed**. So even if you share the file yourself, it has to go through Mozilla once.

:::note[Is your extension for Chrome?]
Use the [Chrome guide](/guides/ship-docs-browser-extensions-chrome/) instead. Most extensions can go in both stores.
:::

## What you need

- [ ] A finished browser extension with a `manifest.json`. Don't have one? [Build a small browser extension](/guides/braize-browser-extension/) first.
- [ ] Firefox
- [ ] An email address for a Mozilla account

## Steps

### 1. Check that it works in Firefox

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on** and select your `manifest.json`.
3. Try every part of your extension.

It's called temporary because it's gone when you close Firefox. Did something break that works in Chrome? MDN has a list of [what each browser supports](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Browser_support_for_JavaScript_APIs).

### 2. Add the Firefox lines to your manifest

Firefox needs two things that Chrome doesn't: a name for your add-on that nobody else has, and a line that says which data it collects. Every new add-on needs that second line since November 2025.

Add this to `manifest.json`:

```json title="manifest.json"
"browser_specific_settings": {
  "gecko": {
    "id": "my-addon@example.com",
    "data_collection_permissions": {
      "required": ["none"]
    }
  }
}
```

- **`id`** looks like an email address, but it doesn't have to be one. Pick something of your own and never change it later.
- **`none`** means your add-on collects no data and sends none away. Does it send something, like the address of the page someone is on? Then write that kind of data instead. [Mozilla's page on data consent](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/) lists the words to use.

Check these too:

- `manifest.json` has no comments in it, and every bracket is closed.
- The version is right, like `1.0.0`.
- You only ask for permissions that your add-on uses.

Load it in Firefox once more to see that it still works.

### 3. Make the ZIP

Mozilla wants one ZIP file. `manifest.json` has to be at the top of it, and not inside a folder.

1. Open your extension's folder.
2. Select everything **inside** it, not the folder itself.
3. Right-click and choose **Compress** on a Mac, or **Send to** and **Compressed (zipped) folder** on Windows.

On macOS or Linux you can also run this in the folder:

```sh
zip -r ../extension.zip . -x ".*"
```

Open the ZIP to check. You should see `manifest.json` right away.

### 4. Make an account and upload

1. Go to the [Developer Hub](https://addons.mozilla.org/developers/) and sign in, or create a Mozilla account.
2. Choose **Submit a New Add-on**. Read the agreement and [Mozilla's rules for add-ons](https://extensionworkshop.com/documentation/publish/add-on-policies/) before you accept them.
3. Choose how people will get it:
   - **On this site** puts it in the public store.
   - **On your own** gives you a signed file that you share yourself, on your website or on GitHub.
4. Upload your ZIP. Mozilla checks it and shows errors and warnings. You have to fix the errors. Warnings are worth a look, but they don't stop you.

It also asks if you used tools that change your code, like a bundler or a minifier. If you did, upload your own source code too, so a person can read it.

### 5. Fill in the page

For the public store, you write what people see:

- a name and a short summary that says what it does
- a longer description with how to use it
- an icon and a few screenshots
- a privacy policy, if your add-on sends data anywhere

### 6. Send it in

Press the button to submit the version. Mozilla signs it, and your ZIP turns into an `.xpi` file. That's the file Firefox installs.

- **Public store:** your add-on gets its own page. A person may still look at it later.
- **On your own:** download the signed `.xpi` from the Developer Hub and share that file.

## Update it later

1. Change your code and test it.
2. Raise the version number in `manifest.json`, like from `1.0.0` to `1.0.1`. Mozilla doesn't accept the same number twice.
3. Make a new ZIP and upload it as a new version in the Developer Hub.

Everyone who has it gets the update by itself.

## If Mozilla rejects it

The email says which rule it broke. Often it's a permission you don't need, missing source code or data that you didn't declare. Fix that, raise the version number and send it in again. If you don't understand the reason, you can answer the reviewer.

An unsigned file on GitHub isn't a way around it, because normal Firefox won't install it.
