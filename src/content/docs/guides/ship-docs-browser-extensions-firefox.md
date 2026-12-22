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
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

Firefox extensions are distributed through Firefox Add-ons (AMO - addons.mozilla.org).
Unlike Chrome, Firefox uses `.xpi` files (which are essentially signed ZIP archives). 
Your extension must be properly packaged, uploaded, and **signed by Mozilla** before it can be installed normally.

:::note[Building for Chrome instead publishing via Github Releases instead?]
If your extension is meant for Chrome, please use the [Chrome guide](/guides/ship-docs-browser-extensions-chrome/). 
If you're publishing your extension through a Github Release, please use the [Other extensions guide](https://github.com/hackclub/ship/blob/main/content/docs/browser-extensions/other.mdx) instead.
:::

## Before you publish
Before uploading, double-check to ensure every part of your extension works as intended.

**Check that the extension runs locally**

Go to: **"about:debugging#/runtime/this-firefox"**

Click "Load Temporary Add-on" and select your manifest.json.

**Verify your manifest**

Make sure manifest.json is valid JSON and contains the required fields for your extension.
A few important things to check:
- manifest.json is in the root folder
- there are no JSON comments
- the version number is correct
- icons, permissions, and background/content scripts are declared properly

## Creating an AMO account

**Create a Firefox account**

Go to Firefox Add-ons (AMO) and sign in or create an account.

**Open the Developer Hub**

Navigate to the Developer Hub (usually “Submit a New Add-on”).

**Agree to policies**

Accept Mozilla’s Add-on policies and guidelines before continuing.

:::note[Free publishing]
Unlike Chrome, Firefox extension publishing is completely free. 
:::

## Uploading your extension

**Click “Submit a New Add-on”**

**Upload your ZIP file**

Mozilla will process and validate it.

**Choose distribution type**

Choose:
- **Listed** (public store)
- **Unlisted** (private `.xpi` download)

## Signing and .xpi Files

Once uploaded, Mozilla signs your extension.

Your uploaded .zip becomes a signed .xpi
The .xpi is what users actually install
You can download the signed file from the dashboard
:::note[What is an .xpi?]
A `.xpi` file is just a signed version of your extension package. You do NOT manually create it — Mozilla generates it after upload. 
:::

## Filling out store listing

**Add basic details**

Provide extension name, summary, and description.

**Upload screenshots and icons**

Show what your extension does.

**Fill privacy information**

Explain permissions and data usage clearly.

**Mention instructions and usage**

## Submitting for review:

**Double-check everything**

Ensure:
- extension works
- ZIP is correct
- listing is complete

**Submit for review**

**Wait for approval**

**Publish!!**

- Listed → goes live.
- Unlisted → downloadable `.xpi` is provided.

## Updating an extension on firefox

**Modify your extension**

**Increase version number**

Update `version` in `manifest.json`.

**Re-upload ZIP**

**Wait for re-signing**

## If your add-on is rejected

If for some reason your addon was rejected by firefox and don't accept to add your extension,
Publish your .xpi file as a github release instead.
