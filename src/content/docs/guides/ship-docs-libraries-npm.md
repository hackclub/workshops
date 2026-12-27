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
time: "1 hour"
finish: false
imported: true
---

Set up a JavaScript package, publish it to npm and update it later. Write a README that shows how to use it before you publish.

### Installing Node.js

You need Node.js and npm (Node Package Manager) installed to publish packages. We recommend using a Node version manager like `fnm`.

**With fnm**
1. Install `fnm` (Fast Node Manager)

On Linux:
```shell
curl -fsSL https://fnm.vercel.app/install | bash
```

On macOS:
```shell
curl -fsSL https://fnm.vercel.app/install | bash
```

On Windows:
```shell
winget install Schniz.fnm
```

2. Install the latest LTS version of Node.js

```shell
fnm use --install-if-missing 20
```

**With the installer**
1. Download the installer from https://nodejs.org/
2. Run the installer and follow the prompts. npm is included automatically.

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
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": ["hackclub", "awesome"],
  "author": "Your Name",
  "license": "MIT"
}
```

**Create a `.npmignore` file**

This file works exactly like `.gitignore` but tells npm which files to *exclude* from your published package. Exclude tests, source maps, and other development files.

```text title=".npmignore"
node_modules/
tests/
.env
```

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

Make sure your `README.md` is well-written and includes examples of how to import and use your code!

### Distributing to npm

1. Create an account on [npmjs.com](https://www.npmjs.com/signup).
2. Open your terminal and log in using your credentials:

```shell
npm login
```

3. (Optional but recommended) Test what files will be included in your package before publishing:

```shell
npm pack --dry-run
```

4. Publish your package to the npm registry:

```shell
npm publish
```

:::note[Publishing scoped packages]
If you named your package `@yourusername/package-name`, npm assumes it is a private package by default. To publish a scoped package publicly, run:

`npm publish --access public`
:::

5. Go to `https://www.npmjs.com/package/your-package-name`. This is your package page.

---

## Updating your package

If you make changes to your code and want to publish an update, you must bump the version number in your `package.json`. You cannot overwrite an existing version on npm.

Use the `npm version` command to update the version automatically:

```shell
npm version patch # Bumps 1.0.0 to 1.0.1
npm publish
```
