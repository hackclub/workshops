---
title: "Good Git commits"
description: "Save useful checkpoints and write commit messages that explain your changes."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://coral.hackclub.com/docs/building/good-git-commits"
ysws: coral
topics: [Tools]
languages: ["Git"]
difficulty: beginner
time: "10 minutes"
finish: false
imported: true
---

A Git commit is a saved checkpoint of your project. Good commits make it easier to see how your work developed and track down the change that caused a bug.

## 1. Keep each commit focused

Try to keep one commit focused on one useful change. That could be adding a feature, fixing a bug, or updating a group of related files.

If your commit message needs a huge list of unrelated changes, it's probably worth splitting it into smaller commits.

## 2. Write a useful message

A good commit message tells people what changed. Start with an action word, like add, fix, update, or remove.

Good examples:

```
add settings page
fix collision detection for moving platforms
update wiring diagram for revision two
refactor audio playback controls

```

Not-so-useful examples:

```
changes
update
fix
stuff
final final v3

```

## 3. Commit when you finish a meaningful chunk

You don't need to commit every few minutes, but don't wait until the whole project is finished either. Make a commit when you've finished a change you'd want to keep as a checkpoint.

## 4. Keep your commit history honest

Your commits should show work you actually did. Don't fake a commit history or make a big batch of changes look like it happened over lots of different days.

## 5. Avoid common mistakes

- Don't commit API keys, passwords, or .env files.
- Don't upload huge generated folders like node_modules unless you have a specific reason.
- Don't use a vague message for every commit.
- Don't commit files that have nothing to do with the project.

One useful habit: run git status before committing, then write a message that sums up what changed.
