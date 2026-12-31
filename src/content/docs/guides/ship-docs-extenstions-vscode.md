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
changed: improved
---

VS Code Extensions can be made available to the public by publishing them through the VS Code Marketplace, the Open VSX Registry, or distributing them manually via GitHub Releases.
This guide shows how to package your extension as a `.vsix` file and publish it to the VS Code Marketplace, Open VSX or GitHub Releases.

:::note[Not sure which publishing method to use?]
- **VS Code Marketplace** is the official Microsoft store, requires a one-time publisher setup, and reaches the widest VS Code audience.
- **Open VSX Registry** is a free, open alternative used by VSCodium and other editors — no fees required.
- **GitHub Releases** is best for direct distribution or when you want full control over versioning without going through a store.
:::

## Before you publish
Start with an existing extension project and a current Node.js LTS release. Open the folder containing `package.json`, install its dependencies with `npm install` and check that the extension works.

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

Check the contents with `vsce ls` before sharing. In VS Code, choose **Extensions → … → Install from VSIX**, open the generated file and try your command in a normal window. You now have a tested local build.

---

## Option 1 — VS Code Marketplace

Use Microsoft's [manual upload option](https://code.visualstudio.com/api/working-with-extensions/publishing-extension) for the file you just tested.

1. Sign in to [publisher management](https://marketplace.visualstudio.com/manage) with a Microsoft account. Create a publisher if you don't have one.
2. Copy its **ID** into `publisher` in `package.json`. If this changes the manifest, run `vsce package` again and retest the new file.
3. Select your publisher, choose **New extension → Visual Studio Code**, and upload the `.vsix` file. Review the package details and confirm the upload.
4. Check the status in the dashboard. Once validation finishes, search for your extension in VS Code and check the publisher and version.

For later versions, use the update action on the existing listing. The dashboard handles sign-in, so this workflow needs no Azure DevOps personal access token.

---

## Option 2 — Open VSX Registry

A free, open-source alternative to the VS Code Marketplace, compatible with VSCodium and other editors based on VS Code.

### Account Setup

Follow the [Open VSX publishing instructions](https://github.com/eclipse-openvsx/openvsx/wiki/Publishing-Extensions) to link your Eclipse Foundation and GitHub accounts, sign the Open VSX Publisher Agreement and create an [access token](https://open-vsx.org/user-settings/tokens).

Store it in the `OVSX_PAT` environment variable for this session. For example, in Bash, `read -rs OVSX_PAT` reads the token without echoing it. Paste it, press Enter, then run `export OVSX_PAT`.

### Publishing

Use the `publisher` ID from `package.json` in place of `your-namespace`. Only create the namespace the first time. If it already exists, make sure you have publishing access. Change the filename to the one you built.

```bash
npx ovsx create-namespace your-namespace
npx ovsx publish your-extension.vsix
unset OVSX_PAT
```

Check the version on [Open VSX](https://open-vsx.org/).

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
