---
title: "Make your first commit with Git and Hackatime"
description: "Set up VS Code or Codespaces, track your time with Hackatime, and save your work to GitHub."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://docs.google.com/presentation/d/1Bvlc6PLaPOWEu_K9H2rqyYPyxSbU_-iYkh6T2AW9Kf4/edit"
topics: [Tools]
languages: ["Shell"]
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
---

## Set up your editor

1. Download [VS Code](https://code.visualstudio.com/download) and [Git](https://git-scm.com/downloads).
2. Sign in to [Hackatime](https://hackatime.hackclub.com) with your Hack Club Slack account.
3. Install the WakaTime extension in VS Code, then run the script from [the setup page](https://hackatime.hackclub.com/my/wakatime_setup). This points the extension at Hackatime.

Once you start coding, check Hackatime to see that your project shows up.

If you can't install programs, for example on a school laptop, use [GitHub Codespaces](#use-codespaces-instead).

## Make a repo

A repository, or repo, is a place that keeps all your code. It can be public or private.

1. Go to [github.com](https://github.com), sign in and click the green **New** button.
2. Give it a name and a short description, and keep it public so people can see how you made it.
3. Add a README, which is where you write what the project is and how to use it.
4. Pick a `.gitignore` for your language if you know it.
5. Pick a license, which tells people what they may do with your code. Apache 2.0 is a reasonable default.

## What Git does

Git saves your changes permanently, keeps the history of your code and lets you work with friends.

## Clone the repo

Cloning copies everything in the repo to your computer. Copy the repo's address from GitHub, then run this in a terminal:

```bash
git clone https://github.com/YOUR_NAME/YOUR_REPO.git
```

Open the new folder in VS Code and make a file.

## Commit

A commit is a snapshot of your code that you can go back to. Commit often, about once an hour, with one feature or change in each.

1. Click the source control icon and sign in with GitHub if asked.
2. Stage the files you want in this commit. Leave out anything that is broken or unfinished.
3. Write a message that says what changed, such as `Add info page and search`. [Conventional commits](https://www.conventionalcommits.org/) such as `feat: add search` also work.
4. Commit, then push.

GitHub only shows what you have committed and pushed, so it can differ from what is on your computer. Pull often to keep your copy up to date.

## Branches

A branch is a separate copy of the code where you can experiment, like copying a shared document before editing it. If you and a friend each work on a branch, a mistake in one doesn't break the working code on `main`. When your feature works, merge it back. If both branches changed the same lines, Git asks you to resolve the conflict line by line.

## Use Codespaces instead

Codespaces is VS Code in the browser. It needs no installation and works from any computer, but it needs an internet connection and can take a moment to start.

1. Open your repo, click **Code**, then **Codespaces**, then **Create codespace on main**.
2. Get your API key from [the Hackatime setup page](https://hackatime.hackclub.com/my/wakatime_setup) and paste the script into the Codespaces terminal. Do this for every new codespace.
3. Install the WakaTime extension. A small clock at the bottom shows your time being tracked.
4. Edit code, stage, commit and push as above.

## Put it online

- A site made of only HTML, CSS and JavaScript can be hosted on [GitHub Pages](https://pages.github.com/).
- Other web projects need a host such as Vercel, Render or Railway.
- A Python program can be packaged with PyInstaller by running `pyinstaller --onefile yourfile.py`. Upload the result to your repo's Releases.
