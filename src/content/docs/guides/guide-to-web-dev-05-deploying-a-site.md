---
title: "Deploying a Site"
description: "Publish a plain HTML site or a Vite build and test your live URL."
topics: [Web]
category: "Start here"
order: 5
authors:
  - { name: "aaryanporwal", github: "aaryanporwal" }
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/05-deploying-a-site.md
license: none
changed: rewritten
---
Once your site works locally, *deploying* it means putting the files somewhere the public internet can reach. *Hosting* means keeping them on a server that visitors can reach even when your computer is off.

## What you will build

A live web address for your site. Optionally, you will also connect your own custom domain (a name you own, like `yourname.com`, that points to your site).

## What you need

- The [click counter](/guides/guide-to-web-dev-03-javascript-basics/#worked-example) or another site you’ve made. For the counter you just need `index.html` and `app.js` in the same folder.
- A [GitHub](https://github.com/) account and your project in a repository. Follow [Git & GitHub](/guides/guide-to-web-dev-04-git-and-github/) if you haven’t pushed it yet.

## Step 1: Check what you’re deploying

**Plain HTML, CSS and JavaScript** can go straight online. Open `index.html` locally, click the button and check that the count goes up. Make sure `index.html` is in the top level of the repository and the files it uses are on GitHub too.

**Vite projects** need a build first. If you already use Vite, run these commands in the folder that contains `package.json`.

```sh
npm install
npm run build
npm run preview
```

Open the address printed by the preview command and test the site. Press **Ctrl+C** when you’re done. [Vite builds the site](https://vite.dev/guide/static-deploy.html) into `dist` by default. Push the source, including `package.json` and your lockfile, and let Netlify or Vercel build it again. You can leave `dist` out of Git.

## Step 2: Host the site

Pick **one** of these options. Anyone with the live address may be able to see the files you publish, so check for private data first.

### GitHub Pages for plain files

1. In a public repository, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**. Select `main` and `/ (root)`, then click **Save**.
3. Give GitHub a few minutes to publish. Return to **Settings → Pages** and open **Visit site**. A project address usually looks like `https://you.github.io/your-repo/`.

If your script or styles are missing, check the spelling and capitalization of the file names. Use a relative path such as `./app.js`. A path starting with `/` goes to the root of the domain, outside your project folder. For more help, see [GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

### Netlify for plain files or Vite

1. Sign in to [Netlify](https://www.netlify.com/). On **Projects**, select **Add new project → Import an existing project**.
2. Choose **GitHub**, grant access to your repository and select it. Choose the branch you pushed, usually `main`.
3. For plain files at the root, leave the build command empty and use `.` as the publish directory. For Vite, set **Build command** to `npm run build` and **Publish directory** to `dist`.
4. Start the deployment. When it finishes, open the address ending in `.netlify.app`. If the build fails, open the deploy log and look for the first error. Check [Netlify’s project guide](https://docs.netlify.com/manage/projects/add-new-project/) if you get stuck.

### Vercel for plain files or Vite

Sign in to [Vercel](https://vercel.com/), import the GitHub repository as a new project and select **Deploy**. For a plain site at the root use the **Other** preset and leave the build command empty. For [Vite](https://vercel.com/docs/frameworks/frontend/vite), check that Vercel detected the framework and that the output directory is `dist`. Open the deployment URL when it’s ready.

## Step 3: Check the live page

Open the live URL in a private browser window. If you deployed the click counter, try the button. In your local `index.html`, change the text inside `<title>`. If there’s no title yet, add `<title>My first deployment</title>` inside `<head>`. The counter has no `<head>` yet, so put `<head><title>Click counter</title></head>` just before `<body>`. Save the file, then commit and push from your project folder.

```sh
git add index.html
git commit -m "Update the page title"
git push
```

Wait for the deployment to finish, then reload the live URL. When the title in the browser tab changes, you’ve tested the whole trip from your editor to a visitor’s browser.

### Add a custom domain (optional)

The generated address is enough to share your site. If you already own a domain and chose Netlify, open the project’s **Domain management** page and add your domain. Follow [Netlify’s DNS instructions](https://docs.netlify.com/manage/domains/get-started-with-domains/) for the exact host and value to enter at your DNS provider. For a `www` CNAME, use the target hostname without `https://` or a trailing slash. Keep existing records for other services, such as email. Check that the new address opens over HTTPS once DNS and certificate setup finish.

## What actually happens

Your files (`index.html`, `style.css`, etc.) get copied onto a server that's always on and connected to the internet. Visiting the URL just downloads those files to the visitor's browser — same as opening them locally, except now anyone can reach them.

Congrats! You now know the basics of web development.

---

Parts of this guide are adapted from the Hack Club workshop "Deploying Websites" by aaryanporwal ([source](https://workshops.hackclub.com/hosting/)), licensed CC BY-SA 4.0.
