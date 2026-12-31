---
title: "Make your first pull request: draw a dino"
description: "Draw a dinosaur and open your first pull request on Hack Club's dinosaurs repo."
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
thumbnail: "https://cdn.hackclub.com/01a2cd3c-ca40-73d9-9ff2-116d5b1b39a1/draw-a-dino.png"
---

Hack Club takes pride in its poorly drawn dinos. In this guide you draw one and propose adding it to the [dinosaurs repo](https://github.com/hackclub/dinosaurs) with a pull request, which is how changes get into almost any project on GitHub. You need a [GitHub account](https://github.com/signup). Everything happens in the browser.

## 1. Draw your dino

Draw a dinosaur in any drawing program, or use a photo of one you drew on paper. Save it as an image named after you or your dino, for example `orpheus.png`.

## 2. Find the repo

Go to [github.com/hackclub/dinosaurs](https://github.com/hackclub/dinosaurs). If you want to bookmark it, click **Star**. You can fork it either way.

![Starring the repo](https://cdn.hackclub.com/01a29d45-8e6e-7185-85d1-a6ed466d17b2/star.gif)

## 3. Fork it

Click **Fork**, type `drawing-dino` into the repository name box and click **Create fork**. A fork is your own copy of the repo, where you can change anything.

![Creating a fork](https://cdn.hackclub.com/01a29d45-8f20-79b6-83fd-75577d6f0f8f/new-branch.gif)

## 4. Upload your drawing

In your fork, click **Add file**, then upload your image. In the first box under **Commit changes**, type `Add orpheus.png` (with your file name), then commit.

![Uploading the image](https://cdn.hackclub.com/01a29d45-8fce-74f5-8b66-6d96d4c1e4e9/upload.gif)

Don't open a pull request yet.

## 5. Add your dino to the README

Find `README.md` in the list of files, open it and click the pencil icon. Add these lines at the bottom, using your dino's name and file name:

```markdown
"Orpheus"

![Orpheus, a dinosaur drawn in red](orpheus.png)
```

Commit with the message `Add Orpheus to README`.

![Editing the README](https://cdn.hackclub.com/01a29d45-9117-7fca-8795-ec3f105b4d0e/edit-readme.gif)

## 6. Open the pull request

Go back to your fork, click **Contribute**, then **Open pull request**. Title it `Add Orpheus` and click **Create pull request**.

![Opening the pull request](https://cdn.hackclub.com/01a29d45-91d2-7442-b4a5-a81b2dd5294c/create-pr.gif)

When you can see your drawing in the pull request’s **Files changed** tab, you’re done. If a maintainer merges the pull request, your dino joins the collection.
