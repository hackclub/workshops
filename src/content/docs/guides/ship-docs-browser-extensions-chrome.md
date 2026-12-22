---
title: "Publishing to the Chrome Web Store"
description: "Package a Chrome extension and get it published on the Chrome Web Store."
type: guide
authors:
  - { name: "KuzuiYaridomi" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/browser-extensions/chrome.mdx"
topics: [Web, Software]
languages: ["JavaScript"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

Chrome Extensions can be made available to the public by publishing them in the Chrome Web Store.
This guide shows how to package your extension as a ZIP file and publish it through the Chrome Web Store Developer Dashboard, so people can install it like any other extension.

:::note[Building for Firefox or publishing via Github Releases instead?]
If your extension is meant for Firefox Add-ons, please use the [Firefox guide](/guides/ship-docs-browser-extensions-firefox/) instead. Firefox uses `.xpi` packages and has a different publishing flow.
If you're publishing your extension through a Github Release, please use the [Other extensions guide](https://github.com/hackclub/ship/blob/main/content/docs/browser-extensions/other.mdx) instead.
:::

## Before you publish
Before uploading, double-check to ensure every part of your extension works as intended.

**Check that the extension runs locally**

Enable Developer mode and use Load unpacked to test the folder before zipping it.

**Verify your manifest**

Make sure manifest.json is valid JSON and contains the required fields for your extension.
A few important things to check:
- manifest.json is in the root folder
- there are no JSON comments
- the version number is correct
- icons, permissions, and background/content scripts are declared properly

**Zip the finished extension and you're good to go!**

## Registration and Payment:
This is an essential part of setting up your account and paying the fees required to publish your extension in the google extension store!

**Create a Google Developer Account.**

Use a correct google account since the developer account is connected to your google account.

**Open the Chrome Web Store Developer Dashboard**

**Accept the developer agreement**

Chrome will ask you to agree to the Chrome Web Store Developer Agreement and related policies before you can publish.

**Pay the one-time registration fee**

Complete the registration payment step in the dashboard. After payment, the developer account becomes eligible to publish items.

**Fill out your developer profile**

Set up the account information, support email, and any other required profile details in the dashboard so your extension listing has proper contact info.

## Uploading your extension

**Open Chrome Developer Dashboard**

**Click “Add new item”**

This creates a new Chrome Web Store listing for your extension.

**Upload your ZIP file**

Choose the final `.zip` file that contains your extension.

**Wait for the item to be created**

If the manifest and ZIP are valid, Chrome will create the item and take you to the item editor page.

## Store listing

**Write a clear title and description**

The title should match the extension’s purpose, and the description should explain exactly what it does.

**Add screenshots and icons**

Use clean images that show what the extension does. Avoid blank or placeholder screenshots.

**Fill in privacy and permissions details**

**Add usage instructions if needed**

## Submitting the extension for review

**Double-check everything**

Before submission, confirm that:
- the extension works
- the ZIP is correct
- the store listing is filled out
- the privacy information is accurate
- the version number is higher than any previous upload

**Click “Submit for Review”**

Once everything is ready, submit the item from the dashboard.

**Wait for Chrome’s review process**

The extension will be reviewed before it is published. The review time can vary depending on the item.

**Publish when approved**

If you choose immediate publishing, the extension goes live after review. If you defer publishing, you can publish it manually later.

**Your extension now will be live on the google extension store for anybody to try out.**

## Updating your extension

**Increase the version number**

Every uploaded version must have a higher version number than the previous one.

**Rebuild the ZIP**

Package the full extension again, including all changed and unchanged files.

**Upload the new ZIP**

Use the dashboard to upload the new version and submit it for review if required.
