---
title: "Make your first pull request: draw a dino"
description: "Draw a dinosaur and add it to Hack Club's dinosaurs repo with a pull request."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://draw-dino.hackclub.com/"
topics: [Tools]
languages: ["Markdown"]
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
---

Hack Club takes pride in its poorly drawn dinos. In this guide you draw one and add it to the [dinosaurs repo](https://github.com/hackclub/dinosaurs) with a pull request, which is how changes get into almost any project on GitHub. You need a [GitHub account](https://github.com/signup). Everything happens in the browser.

## 1. Draw your dino

Draw a dinosaur in any drawing program, or use a photo of one you drew on paper. Save it as an image named after you or your dino, for example `orpheus.png`.

## 2. Star the repo

Go to [github.com/hackclub/dinosaurs](https://github.com/hackclub/dinosaurs) and click **Star**. This bookmarks the repo.

![Starring the repo](/guides/draw-a-dino/star.gif)

## 3. Fork it

Click **Fork**, type `drawing-dino` into the repository name box and click **Create fork**. A fork is your own copy of the repo, where you can change anything.

![Creating a fork](/guides/draw-a-dino/new-branch.gif)

## 4. Upload your drawing

In your fork, click **Add file**, then upload your image. In the first box under **Commit changes**, type `Add orpheus.png` (with your file name), then commit.

![Uploading the image](/guides/draw-a-dino/upload.gif)

Don't open a pull request yet.

## 5. Add your dino to the README

Find `README.md` in the list of files, open it and click the pencil icon. Add these lines at the bottom, using your dino's name and file name:

```markdown
"Orpheus"

![](orpheus.png)
```

Commit with the message `Add Orpheus to README`.

![Editing the README](/guides/draw-a-dino/edit-readme.gif)

## 6. Open the pull request

Go back to your fork, click **Contribute**, then **Open pull request**. Title it `Add Orpheus` and click **Create pull request**.

![Opening the pull request](/guides/draw-a-dino/create-pr.gif)

A maintainer reviews it and, once it is merged, your dino is part of the collection.
