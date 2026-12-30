---
title: "Publishing a Package to npm"
description: "Set up a Node.js package, publish it to npm and release updates."
type: guide
authors:
  - { name: "ObayM" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/libraries/npm.mdx"
topics: [Software]
languages: ["JavaScript"]
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
changed: improved
---

Set up a JavaScript package, publish it to npm and update it later. Write a README that shows how to use it before you publish.

### Installing Node.js

Install the current [Node.js LTS](https://nodejs.org/en/download/) release. The installer includes npm. Open a new terminal and make sure both commands print versions.

```shell
node --version
npm --version
```

### Creating a project

**Create your project directory**

```shell
mkdir my-awesome-package
cd my-awesome-package
```

**Initialize `package.json`**

Run the following command to generate a `package.json` file. This file holds all the metadata about your package.

```shell
npm init
```

You will be prompted to answer several questions. Most importantly:
- **package name:** Must be unique on npm! You can use scoped packages like `@yourusername/package-name` to avoid collisions.
- **version:** Start with `1.0.0`
- **entry point:** Usually `index.js`

Alternatively, use `npm init -y` to accept all default values.

**Configure your `package.json`**

Make sure your `package.json` has the correct metadata:

```json title="package.json"
{
  "name": "your-unique-package-name",
  "version": "1.0.0",
  "description": "A very awesome package",
  "main": "index.js",
  "files": ["index.js"],
  "keywords": ["hackclub", "awesome"],
  "author": "Your Name",
  "license": "MIT"
}
```

Replace the example name with your own. The `files` list limits what you publish. npm also includes metadata and files such as the README and licence.

### Write your code

Create your main entry point file (`index.js`).

```javascript title="index.js"
function sayHello(name) {
    return `Hello, ${name}! Welcome!`;
}

module.exports = {
    sayHello
};
```

Run `node -e "console.log(require('./').sayHello('Ada'))"` from the project folder. You should see `Hello, Ada! Welcome!`. In `README.md`, show how to call `sayHello` with your package name instead of `./`.

### Distributing to npm

1. Create an account on [npmjs.com](https://www.npmjs.com/signup), verify your email and enable [two-factor authentication](https://docs.npmjs.com/requiring-2fa-for-package-publishing-and-settings-modification/) for interactive publishing. Have your second factor ready when you publish.
2. Open your terminal and log in using your credentials:

```shell
npm login
npm whoami
```

3. Confirm the username is yours. Check the following file list for anything private before publishing.

```shell
npm pack --dry-run
```

4. When your own project is ready, run the command below and complete the authentication prompt. For a scoped package, use the public command in the note instead.

```shell
npm publish
```

:::note[Publishing scoped packages]
If you named your package `@yourusername/package-name`, npm assumes it is a private package by default. To publish a scoped package publicly, run:

`npm publish --access public`
:::

5. Run `npm view your-unique-package-name version` with your actual package name. Look for `1.0.0`.

---

## Updating your package

If you make changes to your code and want to publish an update, you must bump the version number in your `package.json`. You cannot overwrite an existing version on npm.

Use the `npm version` command to update the version automatically:

```shell
npm version patch # Bumps 1.0.0 to 1.0.1
npm publish
```
