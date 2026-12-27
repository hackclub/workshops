---
title: "Git and GitHub from the terminal"
description: "Install Git, clone a repository, commit, branch and fix common mistakes."
type: guide
authors:
  - { name: "cloudglides" }
source: "https://github.com/hackclub/embassy/blob/main/content/guides/git-and-github.md"
ysws: embassy
topics: [Tools]
languages: ["Git"]
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
---

Git saves versions of your code. GitHub is where those versions live so other people can open them and so you do not lose the project when your laptop dies.

## Install

- [git](https://git-scm.com/downloads)
- [VS Code](https://code.visualstudio.com/download), or any editor you like
- a [GitHub](https://github.com) account

Set your name and email once, in a terminal:

```sh
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## Get your repo onto your computer

Create the repository on GitHub, then copy its URL. In a terminal:

```sh
cd Documents/Projects
git clone https://github.com/you/your-project.git
cd your-project
```

If you already have a folder of code and no repo, create the GitHub repo empty and push into it:

```sh
git init
git remote add origin https://github.com/you/your-project.git
git add -A
git commit -m "first commit"
git push -u origin main
```

## Commits

A commit is a snapshot you can come back to. Make one whenever the project reaches a state you would not mind being stuck with.

```sh
git add -A
git commit -m "add a start screen and pause menu"
git push
```

- One commit, one change. "add pause menu" beats "stuff" and "fix".
- Commit at least once an hour while you are working, and always before you stop.
- Write the message for the person reading the history later, which is you.

[Conventional commits](https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13#examples) are a neat pattern (`feat: add pause menu`) if you want a rule to follow. Any clear message is fine.

## Branches

Not required for a solo project, but useful once you try something risky:

```sh
git switch -c new-menu
# work, commit
git switch main
git merge new-menu
```

If a merge goes wrong, `git status` tells you which files need attention. That is normal, not broken.

## When something looks wrong

| symptom | what to try |
| --- | --- |
| `nothing to commit` | you have not changed any tracked files, or you forgot `git add` |
| `rejected, fetch first` | `git pull --rebase` then `git push` |
| you deleted a file you wanted | `git restore path/to/file` |
| you want to undo the last commit but keep the code | `git reset --soft HEAD~1` |

Do not delete the `.git` folder to fix a problem. Ask for help instead, someone has hit the same error.
