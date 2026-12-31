---
title: "Make an animal themed site with SvelteKit"
description: "Set up SvelteKit, make components, store state with runes, add pages and deploy to GitHub Pages."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/The-Zoo/blob/main/zoo.pdf"
topics: [Web]
languages: ["Svelte", "JavaScript", "HTML"]
ysws: the-zoo
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e411-7e24-97ba-cc1138eab2ca/sveltekit-animal-site.png"
---

You will build a small website about an animal you like, with a picture, a panel of facts you can click through and a second page, and put it online. You should know the basics of HTML, CSS and JavaScript.

The steps are for SvelteKit 3. Older tutorials use a `svelte.config.js` file and `$lib` imports, which have since changed.

## 1. Set up SvelteKit

Make a GitHub repository with the `.gitignore` set to **Node**. Clone it and open the repository folder in your editor, or use GitHub Codespaces. If you're not sure, use a codespace: click **Code**, **Codespaces**, **Create codespace on main**.

SvelteKit 3 needs Node.js 22.17 or newer, which `node -v` shows you. In the terminal run:

```bash
npx sv create .
```

Accept the install, keep the default location and say yes if it asks to continue although the folder is not empty. Choose the **minimal** template and no TypeScript. When asked what to add, select `sveltekit-adapter` with the space bar, choose the **static** adapter, and use **npm**.

An *adapter* turns your project into something a particular host can serve. GitHub Pages only serves ready-made files, so we need the static one.

Commit the setup:

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

## 2. Find your way around

- `src/app.html` is the page SvelteKit renders into. You mostly leave it alone.
- `src/lib` holds things you import, such as JavaScript, SVGs and components.
- `src/routes` holds your pages, and its folders decide the addresses.
- `src/routes/+page.svelte` is the home page.
- `src/routes/+layout.svelte` applies to every page. Put fonts, navbars and shared styles here. The page is drawn by the `{@render ...}` line, so keep it.
- `static` holds images.
- `vite.config.js` holds the project's settings.

Save a picture as `static/alice.png`, then replace the contents of `src/routes/+page.svelte`. It looks like normal HTML, without the `<body>` tag:

```svelte
<script>
  import { asset } from '$app/paths';
</script>

<h1>Meet Alice</h1>
<img src={asset('alice.png')} alt="Alice the duck" width="300" />
```

`asset()` builds the right address for a file in `static`, even when your site ends up in a subfolder such as `/your-repo-name`. Svelte warns you when an image has no `alt` text, because screen readers need it. Preview the site with:

```bash
npm run dev
```

## 3. Components and runes

A component is a reusable piece of a page. Make `src/lib/Banner.svelte` containing `<p>Welcome to the duck pond!</p>`. In `src/routes/+page.svelte`, add the import below to the existing script and put `<Banner />` above your heading.

```svelte
<script>
  import Banner from '#lib/Banner.svelte';
</script>

<Banner />
```

`#lib` is short for the `src/lib` folder. The component's name must start with a capital letter, or Svelte will treat it as an ordinary HTML tag. Something that belongs on every page, like a navbar or footer, goes in `+layout.svelte`. Make at least one component of your own.

### A facts panel

Runes are how Svelte tracks values that change. Pick an animal, find at least three facts and show one at a time. Put the following in `src/lib/Facts.svelte` and replace the placeholders with your facts.

```svelte
<script>
  const facts = ['First fact', 'Second fact', 'Third fact'];
  let index = $state(0);
</script>

<div>
  <p>{facts[index]}</p>
  <button onclick={() => (index = (index + 1) % facts.length)}>Next fact</button>
</div>
```

Because `index` is `$state`, the text updates when it changes. An ordinary `let` would change too, but the page would not be redrawn. `% facts.length` takes the remainder after dividing by the number of facts, so after the last fact you are back at number 0. In the existing script in `src/routes/+page.svelte`, add `import Facts from '#lib/Facts.svelte';` and put `<Facts />` below the picture, outside the script. Click **Next fact** three times to get back to the first fact. Add your own twist, such as a back button or an icon for each fact.

## 4. More pages

Create `src/routes/about/+page.svelte` and add `<h1>About Alice</h1>` and a paragraph about your animal. It is served at `/about`.

Then add links to `+layout.svelte`, so every page has them. Inside its `<script>` block add:

```js
import { resolve } from '$app/paths';
```

and above the `{@render ...}` line add:

```svelte
<nav>
  <a href={resolve('/')}>Home</a>
  <a href={resolve('/about')}>About</a>
</nav>
```

Like `asset()`, `resolve()` adds the subfolder for you. A plain `href="/about"` would break once the site is online.

## 5. Deploy to GitHub Pages

First, tell SvelteKit to *prerender*: to build every page into an HTML file ahead of time, because GitHub Pages can't run any code on a server. Open or create `src/routes/+layout.js`. Include each of these exports once. The second puts the About page in `about/index.html` so a direct visit works.

```js title="src/routes/+layout.js"
export const prerender = true;
export const trailingSlash = 'always';
```

Next, open `vite.config.js`. Change the `adapter` line and add `paths` under it, keeping anything else that's there, such as `compilerOptions`:

```js title="vite.config.js"
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      // keep your compilerOptions here, if you have any
      adapter: adapter({ pages: 'docs' }),
      paths: {
        base: process.argv.includes('dev') ? '' : '/your-repo-name'
      }
    })
  ]
});
```

- Replace `your-repo-name` with your repository's name, matching the capitals. Your site is served from that subfolder. It stays empty while you run `npm run dev`.
- `pages: 'docs'` builds the site into a `docs` folder, which GitHub Pages can publish. Every build replaces that folder, so don't keep your own files in it.

Then finish off:

1. Make an empty file called `static/.nojekyll`. Without it, GitHub leaves out the `_app` folder that holds your site's JavaScript and CSS.
2. Stop the dev server with Ctrl+C. Run `npm run build` and look for `docs/index.html`, `docs/about/index.html`, `docs/alice.png` and `docs/.nojekyll`. Then commit and push.

   ```bash
   git add .
   git commit -m "Publish site"
   git push origin main
   ```

3. In your repo's **Settings**, open **Pages**, set the source to **Deploy from a branch**, choose the `main` branch and the `/docs` folder, and save.
4. Once Pages shows a site address, open it. Check the picture, cycle through the facts and refresh the About page directly.

After any change, run `npm run build`, commit and push again. The [adapter-static docs](https://svelte.dev/docs/kit/adapter-static) also show how to have GitHub do the build for you.

## Source

This follows the SvelteKit guide from Hack Club's [The Zoo](https://github.com/hackclub/The-Zoo).
