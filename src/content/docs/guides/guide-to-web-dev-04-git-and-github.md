---
title: "Git & GitHub"
description: "Set up Git, commit a project, push it to GitHub and use branches to try things safely."
topics: [Web]
category: "Start here"
order: 4
build_next: [guide-to-web-dev-05-deploying-a-site]
difficulty: beginner
time: "45 minutes"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/04-git-and-github.md
license: none
changed: rewritten
---

Git tracks changes to your code over time. GitHub hosts your Git projects online so others (and future you) can see and collaborate on them.

Have the click counter from [JavaScript Basics](/guides/guide-to-web-dev-03-javascript-basics/#worked-example) handy, or use your own site. We’ll save a working copy, change the heading on a branch and put the result on GitHub.

## One-time setup

[Install Git](https://git-scm.com/install/), open a new terminal in your project folder and run `git --version`. You should see a version number. Sign in to [GitHub](https://github.com/) or create an account.

Git puts a name and email on each commit. If you haven't set yours, replace the examples below with your details. You can use the private `noreply` address from your GitHub email settings. The `--global` option sets defaults for all your repositories.

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## Starting a project

Check that you’re in the folder containing `index.html`. If you already have a Git repository, skip `git init` and use your existing branch name.

```bash
git init -b main
git status
git add index.html app.js
git diff --staged
git commit -m "Save the working click counter"
```

`git add` stages the files you want in the next snapshot. Use your own file names if they differ, including any CSS or images your page needs. In a project like Vite, review `.gitignore` first, then use `git add .` to include the project files. Keep private keys, `.env` files and `node_modules` out of Git.

`git diff --staged` shows you exactly what will be saved. Press **q** if the output fills the terminal. After the commit, `git status` should say the working tree is clean if you included all your changes.

## Try a branch

A branch lets you experiment while keeping the working version on `main`.

```bash
git switch -c clearer-heading
```

Change the heading in `index.html` to “How many clicks?” and save. Open the page and check that the counter still works, then run the everyday loop.

```bash
git status
git diff
git add index.html
git commit -m "Explain what the counter measures"
```

Write commit messages that explain *why*, not just *what* - "Fix nav not closing on mobile" beats "update code".

Switch back to `main` and reload your page. The old heading is back! Bring the change across with a merge.

```bash
git switch main
git merge clearer-heading
git log -2 --oneline
```

The log should show both commits and the page should have the new heading.

## Connecting to GitHub

1. [Create an empty repository](https://github.com/new) under your account. Pick a name and visibility. Leave README, license and `.gitignore` unchecked so the online copy starts empty.
2. Copy the **HTTPS** address from the new repository. Use it in place of the example address below. `origin` is a nickname for that copy, and `-u` remembers where to send future pushes.

```bash
git remote add origin https://github.com/you/your-repo.git
git push -u origin main
```

If your Git installation opens a browser, sign in and approve Git’s access. If the terminal asks for a password, GitHub expects a [personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) there. Use a fine-grained token for just this repository with **Contents → Read and write**, and a short expiration. Keep it out of your code and remote URL. [Git Credential Manager or GitHub CLI](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git) can handle sign-in for you.

Refresh your repository on GitHub. Open `index.html` and look for your changed heading. From now on, `git push` sends new commits and `git pull` brings down and integrates changes from the remote branch.

And finally, [deploy your site](/guides/guide-to-web-dev-05-deploying-a-site/) to put the page itself online.
