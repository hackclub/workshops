---
title: "Git and GitHub from the terminal"
description: "Install Git, clone a repository, commit, branch and fix common mistakes."
type: guide
authors:
  - { name: "cloudglides" }
credits:
  - { name: "Utkarsh Chandel", for: "the .gitignore example, from Alchemize's Git guide", url: "https://github.com/hackclub/Alchemize" }
source: "https://github.com/hackclub/embassy/blob/main/content/guides/git-and-github.md"
ysws: embassy
topics: [Tools]
languages: ["Git"]
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
changed: rewritten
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

Your commit name and email don't sign you in. For HTTPS, install [GitHub CLI](https://cli.github.com/) and run `gh auth login`. Choose **GitHub.com**, then **HTTPS**, agree to authenticate Git and follow the browser sign-in. If a push asks for a password in the terminal, cancel with Ctrl+C, [check your Git credentials](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git) and retry. GitHub doesn't accept account passwords for Git pushes.

Pick **one** of these starting points. Replace the example URLs and folder names with your own.

### The project is on GitHub

Use a repository you can push to. If you're starting fresh, [create one](https://github.com/new) with a README. Copy its HTTPS URL from **Code** and open a terminal in the folder where you keep projects.

```sh
git clone https://github.com/you/your-project.git
cd your-project
```

Cloning downloads the files and history. Git remembers the original repository as `origin`. Run `git branch --show-current` and use that name wherever this guide uses `main`.

### The project is only on your computer

Create an **empty** GitHub repository. Skip the README, license and ignore file options. In your existing project folder, create a file called `.gitignore` and list what Git should leave out, one pattern per line. For a new JavaScript project, these keep your secrets and the installed packages out:

```text
.env
node_modules/
```

Do this before your first commit, because ignoring a file won't remove it from Git once you've committed it. Then check `git status` for anything private before staging.

```sh
git init
git remote add origin https://github.com/you/your-project.git
git status
git add -A
git diff --staged
git commit -m "Add the initial project files"
git branch -M main
git push -u origin main
```

`git init` starts the local history. We name the first branch `main`, then `-u` tells Git which remote branch to use for future pushes. Refresh GitHub and check that your files are there.

## Commits

A commit is a snapshot you can come back to. Make one whenever the project reaches a state you would not mind being stuck with.

Try adding a sentence to `README.md` about how to run the project. `git add` stages your change for the next snapshot. `git commit` saves it locally and `git push` sends your commits to GitHub.

```sh
git diff
git add README.md
git commit -m "explain how to run the project"
git push
```

- One commit, one change. "add pause menu" beats "stuff" and "fix".
- Write the message for the person reading the history later, which is you.

[Conventional commits](https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13#examples) are a neat pattern (`feat: add pause menu`) if you want a rule to follow. Any clear message is fine.

## Branches

A branch lets you try something without changing `main`. Start with a clean `git status`. Make another README edit on the new branch, then bring it back into `main`.

```sh
git switch -c new-menu
# Edit README.md to describe the menu, then save it.
git add README.md
git commit -m "describe the new menu"
git switch main
git merge new-menu
git push
git log --oneline -3
```

If a merge goes wrong, `git status` tells you which files need attention. Resolve the marked sections, stage the files and commit, or use `git merge --abort` to back out of a conflicted merge.

## When something looks wrong

| symptom | what to try |
| --- | --- |
| `nothing to commit` | you have not changed any tracked files, or you forgot `git add` |
| `rejected, fetch first` | With a clean working tree and shared history, run `git pull --rebase` then `git push`. To cancel a conflicted rebase, use `git rebase --abort`. |
| you deleted a tracked file and have not staged the deletion | `git restore path/to/file` |
| you want to undo the last unpushed commit and keep its changes staged (requires a previous commit) | `git reset --soft HEAD~1` |

Do not delete the `.git` folder to fix a problem. Ask for help instead, someone has hit the same error.
