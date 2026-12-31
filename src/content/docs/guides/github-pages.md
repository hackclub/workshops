---
title: "GitHub Pages"
description: "Launch your website with GitHub's free hosting."
type: workshop
authors:
  - { name: "sethtrei", github: "sethtrei" }
source: "https://workshops.hackclub.com/github_pages/"
license: "CC BY-SA 4.0"
topics: [Tools]
difficulty: beginner
time: "45 minutes"
imported: true
last_checked: 2026-12-18
---

Updated for current tools (checked 2026-12-18).

_This workshop has been retired and is no longer maintained or recommended._

---

Welcome! In this workshop you will set up a GitHub Pages Website!

To start you need a GitHub account and either a
[GitHub Codespace](https://github.com/features/codespaces) or Git installed on
your computer with an editor such as [VS Code](https://code.visualstudio.com).

# What is GitHub Pages?

GitHub Pages is a way of using a GitHub repository to make a website. By the end
of the workshop you will have a link to get you to your website.

# What is a Repository?

A repository is a location (or folder) where code and other files can be
stored. The word `repository` is sometimes shortened to `repo`.

# Create a Repository

Make a repository following this format:

    (yourusername).github.io

So if your username is `supersam`, your repository would be `supersam.github.io`.

> ![GitHub's Create a new repository page with the name yourusername.github.io](https://cdn.hackclub.com/01a28feb-715c-7c23-8abf-5e6b26917655/2createrepo.gif)

# Clone into Codespaces or Your Editor

Open your Codespace, or a terminal on your computer, and choose a folder to clone
your repository into. Now that we have a place to put our code, we want to set up
a way to edit our code.

1. Get the link for cloning. Click the green **Code** button on your repository
   and copy the HTTPS link.

2. Open a terminal (in Codespaces or VS Code, press Ctrl and the backtick key,
   the one above Tab, or go to Terminal > New Terminal).

3. In the terminal type: `git clone [then the link you just copied]`

   > ![A terminal with git clone typed into it](https://cdn.hackclub.com/01a28feb-73e5-7375-8b96-33b7e4135331/1clone.gif)

**Congrats! You can now edit and save in your repository!**

You should start creating the necessary files for a website. (`index.html`,
`style.css`, etc)

---

# Part 2

In this part of the workshop, you will learn how to sync your editor's files into
your GitHub Repository.

# Committing and Publishing to GitHub

In this part of the workshop, you will learn how to put the code from your editor
into your GitHub repository.

### Committing and Publishing to GitHub

After you make changes to your site in your editor you will need to put the
changes on GitHub for the changes to show up on your site.

1.  **Switch into your repo in the terminal**

        cd [repository name]

2.  **Add your changes to the commit list by doing...**

        git add .

3.  **Commit your changes with the following format**

        git commit -m "Here you type what the commit does. Keep the quotations."

    This will get your changes ready to push to GitHub

4.  **Push your changes**

        git push

    It will ask for your username and password.

    :::note[Your password won't work here]
    GitHub no longer accepts your account password for `git push`. When it asks
    for your password, use a **personal access token** instead. Create one on
    GitHub under **Settings** → **Developer settings** → **Personal access
    tokens**, give it access to your repository, and paste it when git asks.
    (You can also set up an [SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh).)
    In Codespaces you're usually signed in already.
    :::

    Note: When you type your token it won't show up in the terminal.

# Let's Explain What you Just Did

You just used git to push your repository from your editor to your repository on
GitHub.

**GitHub and git?**

Git is a tool for organizing the files in your repository, as well as moving
your repository between your editor and GitHub. Because Git is only controlled
through the terminal, GitHub is a website that provides a user interface for git
(buttons and pictures instead of just text).

# So what is the URL?

The URL to your website is the same name as your repository so it should be
`[username].github.io`.

# Done!

Congrats! Now you can share the URL to anyone!

> ![Stephen Colbert dancing with joy](https://cdn.hackclub.com/01a28feb-768c-735b-8bbc-ee6bc714ef23/0celebrate.gif)
