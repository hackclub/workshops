---
title: "Deploying a Site"
description: "Publish a static site for free with GitHub Pages, Vercel or Netlify."
topics: [Web]
category: "Start here"
order: 5
authors:
  - { name: "aaryanporwal", github: "aaryanporwal" }
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/05-deploying-a-site.md
license: "No license in the source repo"
---
Once your site works locally, "deploying" just means putting the files somewhere the public internet can reach. *Deploying* is the process of putting your code into the environment where people can see it. *Hosting* means keeping those files on a server that is always on.

## What you will build

A live web address for your site. Optionally, you will also connect your own custom domain (a name you own, like `yourname.com`, that points to your site).

## What you need

- A working static site: a folder of plain files such as `index.html` and `style.css`. A static site sends the same files to every visitor without running a server-side program.
- A [GitHub](https://github.com) account. Your code will live in a GitHub *repository* (a project folder that Git tracks).
- Optional: the GitHub Student Developer Pack, which gives you a free one-year custom domain from Namecheap. Hack Club's Hack Pack can get you approved for it.

If you don't have a site yet, the Hack Club workshop this guide draws on used a starter React app. Create React App is deprecated, so it uses [Vite](https://vite.dev) instead. You need [Node.js](https://nodejs.org) installed (it includes `npm`). In a terminal, type:

```shell
npm create vite@latest my-awesome-app -- --template react
cd my-awesome-app
npm install
npm run dev
```

You should see a preview of the app at `http://localhost:5173`. Press <kbd>Ctrl+C</kbd> in the terminal to stop it.

## Step 1: Put your project on GitHub

*Git* is a version control system that records changes to your files as *commits*. A *remote* is the copy of your repository on GitHub, and a *branch* is a line of commits (usually `main`).

1. Turn your project folder into a Git repository and make a first commit. Stop the preview first if it's running:

   ```shell
   git init
   git add .
   git commit -m "Initial Commit"
   ```

   The `npm create vite@latest` command doesn't make a repository for you, so `git init` is still needed. If Git asks for your name and email address, set them once, then run the commit again:

   ```shell
   git config --global user.email "<your email>"
   git config --global user.name "<your name>"
   git commit -m "Initial Commit"
   ```

   You should see the commit finish without an error.

2. Open [GitHub](https://www.github.com), sign in, and click the "New" button in the top left. Give the repository a unique name and click "create repository".

3. On the screen that appears next, click the clipboard icon beside "…or push an existing repository" to copy the commands. Go back to your terminal, make sure you are inside your project folder, and paste them. The copied commands tell your local Git where the remote is and which branch to push to.

4. When Git asks for a username and password, type your GitHub username, then paste a **personal access token** where the password goes. GitHub no longer accepts your account password here. To create a token, go to **Settings** → **Developer settings** → **Personal access tokens**, create one with access to your repository, and copy it. You can also set up an [SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh) instead. In Codespaces you're usually signed in already.

   You should see your files on the repository's page on GitHub. Refresh the page if they don't appear.

A repository is public by default, which means anyone can copy your code. If you want the source to stay private, change the repository to private in its settings.

## Step 2: Host the site

Pick one option. Both are free and give you a live URL.

### Option 1: GitHub Pages (great for plain static sites)

1. In the repository, go to **Settings → Pages** (see [Git & GitHub](#04-git-and-github.md) if you need help with the repository).
2. Under "Build and deployment", choose the branch (usually `main`) and folder (usually `/` or `/docs`).
3. GitHub gives you a URL like `https://you.github.io/your-repo/`.

   You should see your site at that URL. Every time you push, the site rebuilds automatically.

### Option 2: Netlify or Vercel (a bit more powerful)

The steps below use Netlify. Vercel works the same way: sign in with GitHub, import the repository, and leave the defaults for a plain static site.

1. Go to [Netlify](https://www.netlify.com), log in (or create an account), and click "New site from Git".
2. Select "GitHub" as the provider, scroll down to find your repository, and click "Deploy Site".
3. Click "Domain Settings". Netlify gives you a generated address that you can open to see your site.

   You should see your project at that address. Both Netlify and Vercel redeploy on every push and give you preview URLs for branches.

## Step 3: Add a custom domain (optional)

Netlify's default address is hard to remember, so you can connect your own domain. Think of DNS records as the "postage information" that tells the internet where to send requests for your domain.

1. Get a free one-year domain from [Namecheap Education](https://nc.me) using your GitHub account. You don't need a credit card for this.
2. In Netlify's Domain Settings, click "Add custom domain", type the domain you got from Namecheap, and click "Verify".
3. If Netlify says your domain already has an owner, click "Yes, add domain".
4. Copy the `.app` link shown on the Domain Settings screen. You will register it with your domain on Namecheap.
5. Sign in to `namecheap.com` with the account you used to get the domain. On the Dashboard, click **Manage**, then **Advanced DNS**.
6. Click "Add New Record". Choose `CNAME` from the dropdown. Type `www` in the Host field. Paste the `.app` link into the Value field. Leave TTL on "Automatic", then click the green check mark.

   A CNAME (Canonical Name) record makes one hostname point to another. When a DNS client requests a name that is a CNAME, the lookup repeats with the new hostname. Here, `www` points to your Netlify site.

7. Wait a while. You should see your domain shown in green on Netlify's Domain Settings screen. Then type your new domain into a browser's address bar.

Netlify's [custom domain docs](https://docs.netlify.com/domains-https/custom-domains/) cover more options.

## What actually happens

Your files (`index.html`, `style.css`, etc.) get copied onto a server that's always on and connected to the internet. Visiting the URL just downloads those files to the visitor's browser — same as opening them locally, except now anyone can reach them.

## Where to go next

- **Subdomain**: A subdomain such as `workshops.yoursite.com` is a separate web address from your root domain. Many sites redirect `example.com` to `www.example.com`, so check the [www vs non-www](https://seranking.com/blog/www-vs-non-www/) difference when you set up your domain.
- **Free email forwarding**: Some domain providers, such as Namecheap, can forward mail sent to `you@yourdomain.com` to an email account you already use.
- **Open or closed source**: If you want others to see your code, choose an [open source license](https://opensource.org/licenses) (the [choosealicense.com](https://choosealicense.com) site can help). If you don't, keep the repository private.

Congrats! You now know the basics of web development.

---

Parts of this guide are adapted from the Hack Club workshop "Deploying Websites" by aaryanporwal ([source](https://workshops.hackclub.com/hosting/)), licensed CC BY-SA 4.0.
