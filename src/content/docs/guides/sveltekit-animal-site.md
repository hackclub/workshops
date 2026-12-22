---
title: "Make an animal themed site with SvelteKit"
description: "Set up SvelteKit, make components, store state with runes, add pages and deploy to GitHub Pages."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/The-Zoo/blob/main/zoo.pdf"
topics: [Web]
languages: ["Svelte", "JavaScript", "HTML"]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
---

You should know the basics of HTML, CSS and JavaScript. Set up [Hackatime](https://hackatime.hackclub.com) first if you want to count your time.

## 1. Set up SvelteKit

Make a GitHub repository with the `.gitignore` set to **Node**. Open it in an editor that has Node.js. If you're not sure, use a codespace: click **Code**, **Codespaces**, **Create codespace on main**.

In the terminal run:

```bash
npx sv create
```

Accept the install, keep the default location, choose the **minimal** template and no TypeScript. When asked what to add, select `sveltekit-adapter` with the space bar, choose the **static** adapter, and use **npm**.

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
- `src/routes/+layout.svelte` applies to every page. Put fonts, navbars and shared styles here. The page is drawn by `{@render children?.()}`.
- `static` holds images.

Upload a picture to `static`, then edit `+page.svelte`. It looks like normal HTML, without the `<body>` tag:

```svelte
<h1>Meet Alice</h1>
<img src="alice.png" alt="Alice the duck" />
```

Svelte warns you when an image has no `alt` text, because screen readers need it. Preview the site with:

```bash
npm run dev
```

## 3. Components and runes

A component is a reusable piece of a page. Put a file such as `Banner.svelte` in `src/lib`, then use it:

```svelte
<script>
  import Banner from '$lib/Banner.svelte';
</script>

<Banner />
```

The name must start with a capital letter. Something that belongs on every page, like a navbar or footer, goes in `+layout.svelte`. Make at least one component of your own.

### A facts panel

Runes are how Svelte tracks values that change. Pick an animal, find at least three facts and show one at a time:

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

Because `index` is `$state`, the text updates when it changes. Add your own twist, such as a back button or an icon for each fact.

## 4. More pages

Make a folder in `src/routes`, for example `about`, and put a `+page.svelte` in it. It is served at `/about`.

## 5. Deploy to GitHub Pages

1. Open the [adapter-static docs](https://svelte.dev/docs/kit/adapter-static), find the GitHub Pages section and copy the config into `svelte.config.js`. Set the base path to `'/your-repo-name'`, matching the capitals.
2. Make an empty file called `static/.nojekyll`.
3. Run `npm run build`, rename the `build` folder to `docs`, then commit and push.
4. In your repo's **Settings**, open **Pages**, choose the `main` branch and the `docs` folder, and save.
5. Back on the repo page, a check mark shows it deployed. Turn on **Use your GitHub Pages website** in the repo's details.

## Source

This follows the SvelteKit guide from Hack Club's [The Zoo](https://github.com/hackclub/The-Zoo).
