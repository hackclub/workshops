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
difficulty: intermediate
time: "45 minutes plus the review"
finish: false
imported: true
changed: rewritten
---

Chrome Extensions can be made available to the public by publishing them in the Chrome Web Store.
This guide shows how to package your extension as a ZIP file and publish it through the Chrome Web Store Developer Dashboard, so people can install it like any other extension.

You’ll need a working Manifest V3 extension. You can do the local checks and make the ZIP for free. Registration is only needed to publish in the store.

> [!IMPORTANT]
> Google only takes developers who are old enough to sign a contract where they live. If you're not, ask a parent before you start. They can make the account and publish your extension with you.

## Before you publish
Before uploading, double-check to ensure every part of your extension works as intended.

**Check that the extension runs locally**

Open `chrome://extensions`, enable **Developer mode**, then click **Load unpacked**. Choose the folder containing `manifest.json`. For a project with a build step, use the output folder. Try each feature, then check the extension card for errors.

**Verify your manifest**

Make sure manifest.json is valid JSON and contains the required fields for your extension.
A few important things to check:
- manifest.json is in the root folder
- there are no JSON comments
- the version number is correct
- icons, permissions, and background/content scripts are declared properly

## Pack the extension

Open the folder you tested. Select its contents, right-click, and choose your system’s ZIP or Compress option. On macOS or Linux you can also run the following from that folder.

```sh
zip -r ../extension.zip .
```

Open the archive. You should see `manifest.json` immediately alongside your scripts and icons. If you see a single folder instead, open that folder and compress its contents again. Leave out private keys, credentials, source control files and unrelated build tools.

## Register as a developer

1. Sign in to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) with an account you plan to keep. Google [requires two-step verification](https://developer.chrome.com/docs/webstore/program-policies/two-step-verification) to publish.
2. For a new publisher, review the agreement and check the one-time fee before paying. Google lists [US$5 for a new developer account](https://developer.chrome.com/blog/cws-role-expansion-developer-dashboard). The [registration guide](https://developer.chrome.com/docs/webstore/register) shows the screen.
3. Complete the developer profile and verify your contact email.

## Uploading your extension

In the dashboard, choose **Add new item → Choose file**, select your ZIP, then choose **Upload**. If Chrome reports a missing manifest, double-check the top level of your ZIP. After a successful upload, open the new item. See [Google’s illustrated walkthrough](https://developer.chrome.com/docs/webstore/publish) for the dashboard screens.

## Store listing

**Write a clear title and description**

The title should match the extension’s purpose, and the description should explain exactly what it does.

**Add screenshots and icons**

Use clean images that show what the extension does. Avoid blank or placeholder screenshots.

**Fill in privacy and distribution details**

Under **Privacy practices**, describe the extension’s one purpose, explain why each permission is needed and list any data collected. In **Distribution**, choose who can install it. For a listing people can find in search, select public visibility. Include instructions in **Test instructions** if reviewers need special steps to try your extension.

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

Once the dashboard shows **Published**, open the listing in a separate Chrome profile and install it. Run the same checks you made on the unpacked copy.

## Updating your extension

**Increase the version number**

Every uploaded version must have a higher version number than the previous one.

**Rebuild the ZIP**

Package the full extension again, including all changed and unchanged files.

**Upload the new ZIP**

Use the dashboard to upload the new version and submit it for review if required.
