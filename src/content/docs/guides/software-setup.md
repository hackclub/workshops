---
title: "Software setup"
description: "Install GitHub Desktop and VS Code, edit a README, and publish your first commit."
type: guide
authors:
  - { name: "Macondo" }
ysws: macondo
topics: ["Tools"]
category: "Software"
difficulty: beginner
time: "1 hour"
source: "https://macondo.hackclub.com/docs/environment"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b495-532b-74f3-8131-ec1a93c526f1/lets-get-started.webp"
---

Have you ever ended up with a folder called `project-final-final`? Let's save different versions of the same project with Git instead. You'll need a Windows or macOS computer for [GitHub Desktop](https://desktop.github.com) and a GitHub account.

## What am I setting up, and why?

Two things, and they work as a pair:

- **Git and GitHub** let you save versions of your code and share them online. You can go back and see what changed between two saves. GitHub is the website your code lives on, and **GitHub Desktop** is an app that makes Git easy without touching the command line.
- **VS Code** is the editor you actually write code in.

You will install GitHub Desktop first, then VS Code, then open your project in both. The rest of this page is just that, one click at a time.

## How do I set up Git with GitHub Desktop?

### 1. Create a GitHub account

If you don't have one yet, sign up at [github.com](https://github.com). Pick a username you're happy with, it'll show up on all your projects.

---

### 2. Download GitHub Desktop

Go to [desktop.github.com](https://desktop.github.com) and download the app. Install it, then sign in with your GitHub account when it asks.

---

### 3. Create a new repository

A repository (or "repo") is just a project folder that Git tracks. In GitHub Desktop, click **File -> New Repository**. Give it a name (your project name works fine), pick where to save it on your computer, and check "Initialize this repository with a README." Click **Create Repository**.

![GitHub Desktop create repository dialog](https://cdn.hackclub.com/01a2b495-532b-74f3-8131-ec1a93c526f1/lets-get-started.webp)

---

### 4. Explore the interface

After creating your repo, you'll see the main GitHub Desktop interface. The left side shows your changes, the middle shows file diffs, and the top bar lets you switch between repositories and branches.

![GitHub Desktop main interface](https://cdn.hackclub.com/01a2b495-5e22-7ced-89fe-cc4d314100c7/explore-github-desktop.webp)

---

## How do I install VS Code?

VS Code (Visual Studio Code) is a free code editor made by Microsoft. It's what most people use, and it works on Windows, Mac, and Linux.

### 1. Download it

Go to [code.visualstudio.com](https://code.visualstudio.com) and click the big download button. It should detect your operating system automatically. Run the installer when it finishes downloading.

---

### 2. Open your repo in VS Code

Back in GitHub Desktop, click **Repository -> Open in Visual Studio Code** (or the "Open in Visual Studio Code" button). If you see a different editor, open VS Code and use **File → Open Folder** to pick your repository.

![GitHub Desktop open in editor button](https://cdn.hackclub.com/01a2b495-6e18-7702-892e-fc3f84dff2e8/open-in-editor.webp)

---

### 3. Get familiar with the layout

On the left you'll see a file explorer. Click `README.md`, add a sentence about what you want to build, and save with Ctrl+S (Cmd+S on Mac). You can also open the built-in terminal with **View → Terminal** or Ctrl plus the backtick key (`` ` ``).

---

### 4. Install extensions

Click the squares icon on the left sidebar (or press `Ctrl+Shift+X`) to open the Extensions panel. Search for and install anything relevant to your project. If you're building a website, look for "Live Server" (lets you preview your site in the browser). If you're using Python, grab the "Python" extension.

Want to see how much time you spend in your editor? You can [set up Hackatime](/guides/pixl-300-hackatime/) if you like.

---

## How do the two apps work together?

Now that both are installed, here's the loop you'll repeat as you build: write code in VS Code, then save and upload it with GitHub Desktop.

### Making commits (saving your work)

After you've made some changes to your code in VS Code, switch back to GitHub Desktop. You'll see a list of files that changed on the left side. The right side shows exactly what changed in each file, with green lines for additions and red for deletions.

![GitHub Desktop showing file changes](https://cdn.hackclub.com/01a2b495-772c-78ab-b224-2c14b10083cf/viewing-changes.webp)

At the bottom left, there's a "Summary" text field. Type a short description of what you changed (like "add homepage layout" or "fix button color") and click **Commit to main**. That saves a snapshot of your code.

![GitHub Desktop commit message field and commit button](https://cdn.hackclub.com/01a2b495-83d0-741f-ab34-ac15b6cbacff/commit-message.webp)

---

### Pushing to GitHub

For a new local repository, click **Publish repository**. Check the name and keep the repository private unless you want to share it publicly. Review your files for passwords or keys before publishing. Confirm with **Publish repository**. On later commits, click **Push origin** to send your changes to GitHub.

![GitHub Desktop push origin button](https://cdn.hackclub.com/01a2b495-91e5-7bcb-ad83-18313b3a301c/push-to-origin.webp)

Open the repository on GitHub in your browser. Can you see the sentence you added to the README? If you only see it on your computer, check that you've saved the file, committed the change, and pushed the commit.

Don't save all your work for one giant commit at the end. Commit each small, working change as you go so you can easily find it later.

## What if I already have a repo on GitHub?

If you already have a repo on GitHub (or someone shared one with you), you can download it with GitHub Desktop. Click **File -> Clone Repository**, find the repo in the list (or paste the URL), pick where to save it, and click **Clone**. Then open it in VS Code the same way as before.

## What if I can't install anything?

Use **Codespaces**, which gives you VS Code in the browser. On [github.com](https://github.com), click the green **New** button, give the repository a name, tick the README and click **Create repository**. Then click **Code -> Codespaces -> Create codespace on main**. The repo opens in a browser editor, ready to use, and you commit as described in the next part.

## Can I commit right inside VS Code?

Yes, and it works the same in Codespaces. On your own computer you need [Git](https://git-scm.com/downloads) installed for it.

First check which name and email Git will put on your commits. Choose **Terminal -> New Terminal** and run:

```bash
git config user.name
git config user.email
```

If one of them is missing or wrong, set it for this repo. The email goes into the commit history, so use the no-reply address from GitHub's email settings if you want to keep yours private.

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```

Now make a commit:

1. Open `README.md`, add a sentence and save the file.
2. Open **Source Control** on the left and click `README.md` to see your edit highlighted. Click **+** beside the file to stage it. Only staged changes go into the commit.
3. Type a message like `Describe the project in the README` in the message box and click **Commit**.
4. Choose **... -> Push** in Source Control, and sign in to GitHub if it asks.
5. Refresh the repo page on GitHub. You should see your sentence and your commit message. Click the message to see exactly what changed.

Want to do the same with commands? Continue with [Git and GitHub from the terminal](/guides/embassy-git-and-github/).
