---
title: "Publishing a VS Code Extension"
description: "Package a VS Code extension and publish it to the Marketplace, Open VSX or GitHub."
type: guide
authors:
  - { name: "CoolCream" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/extenstions/vscode.mdx"
topics: [Tools]
languages: ["JavaScript", "TypeScript"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
---

VS Code Extensions can be made available to the public by publishing them through the VS Code Marketplace, the Open VSX Registry, or distributing them manually via GitHub Releases.
This guide shows how to package your extension as a `.vsix` file and publish it to the VS Code Marketplace, Open VSX or GitHub Releases.

:::note[Not sure which publishing method to use?]
- **VS Code Marketplace** is the official Microsoft store, requires a one-time publisher setup, and reaches the widest VS Code audience.
- **Open VSX Registry** is a free, open alternative used by VS Codium and other editors — no fees required.
- **GitHub Releases** is best for direct distribution or when you want full control over versioning without going through a store.
:::

## Before you publish
Before packaging, double-check that every part of your extension works as intended.

**Test the extension locally**

Press `F5` in VS Code to launch an Extension Development Host and verify your extension behaves correctly.

**Verify your `package.json`**

Make sure `package.json` is valid and contains all required fields for a VS Code extension.
A few important things to check:
- `name`, `displayName`, `version`, and `publisher` are set
- `engines.vscode` specifies the minimum supported VS Code version
- `activationEvents`, `contributes`, and any commands are declared correctly
- The `icon` field points to a valid image file if you have one

**Install the packaging tool**

```bash
npm install -g @vscode/vsce
```

**Package the extension**

Run the following command from your project root to produce a `.vsix` file:

```bash
vsce package
```

**You now have a `.vsix` file ready to publish!**

---

## Option 1 — VS Code Marketplace

The official Microsoft marketplace. Requires a free Azure DevOps account and publisher setup.

### Account Setup

**Create a Microsoft account**

You'll need a Microsoft account to sign in to Azure DevOps and the VS Code Marketplace publisher dashboard.

**Create an Azure DevOps organization**

Go to [dev.azure.com](https://dev.azure.com) and create a new organization. This is needed to generate a Personal Access Token (PAT).

**Generate a Personal Access Token (PAT)**

In your Azure DevOps organization, go to **User Settings → Personal Access Tokens** and create a token with the **Marketplace (Manage)** scope. Copy and save this token — you'll need it to publish.

**Create a publisher**

Go to the [VS Code Marketplace publisher management page](https://marketplace.visualstudio.com/manage) and create a new publisher. The publisher name must match the `publisher` field in your `package.json`.

### Publishing

**Log in with your PAT**

```bash
vsce login <your-publisher-name>
```

Enter your Personal Access Token when prompted.

**Publish the extension**

```bash
vsce publish
```

This packages and uploads your extension to the Marketplace in one step. Alternatively, upload the `.vsix` file manually through the publisher dashboard.

**Wait for the review process**

Microsoft reviews new extensions before they go live. Review time can vary.

**Confirm the listing is live**

Once approved, your extension will appear in the VS Code Marketplace and be installable directly from the VS Code Extensions panel.

---

## Option 2 — Open VSX Registry

A free, open-source alternative to the VS Code Marketplace, compatible with VS Codium and other editors based on VS Code.

### Account Setup

**Create an Eclipse Foundation account**

Register at [open-vsx.org](https://open-vsx.org) using your GitHub account or by creating an Eclipse Foundation account.

**Create a namespace**

Your namespace is equivalent to a publisher name. Create one that matches the `publisher` field in your `package.json`.

**Generate an access token**

In your Open VSX account settings, generate an access token. Save it — you'll need it to publish.

**Install the Open VSX publishing tool**

```bash
npm install -g ovsx
```

### Publishing

**Publish the extension**

```bash
ovsx publish <your-extension.vsix> -p <your-access-token>
```

**Confirm the listing is live**

Open VSX does not have a manual review step — your extension should be available on [open-vsx.org](https://open-vsx.org) shortly after upload.

---

## Option 3 — GitHub Releases

Best for direct distribution, private extensions, or publishing without going through a store.

**Package the extension**

```bash
vsce package
```

This produces a `.vsix` file in your project root.

**Create a GitHub Release**

Go to your repository on GitHub, click **Releases → Draft a new release**, and fill in the tag version and release notes.

**Attach the `.vsix` file**

Upload the `.vsix` file as a release asset before publishing the release.

**Share the install instructions**

Users can install the extension by downloading the `.vsix` file and running:

```bash
code --install-extension your-extension.vsix
```

Or by opening VS Code, going to **Extensions → ··· → Install from VSIX**, and selecting the downloaded file.

---

## Updating your extension

These steps apply regardless of which publishing method you use.

**Increase the version number**

Every published version must have a higher version number than the previous one. Update the `version` field in `package.json`.

**Repackage the extension**

```bash
vsce package
```

**Republish or upload the new release**

Follow the same publishing steps for your chosen method — Marketplace, Open VSX, or a new GitHub Release.
