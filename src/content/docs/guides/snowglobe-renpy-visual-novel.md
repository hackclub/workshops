---
title: "Build a Ren'Py visual novel"
description: "Write a branching text adventure in Ren'Py, back it up on GitHub and publish it on itch.io."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://snowglobe.hackclub.com/renpy-text-adventure"
ysws: snowglobe
topics: [Games]
languages: ["Python", "Ren'Py"]
difficulty: beginner
time: "2 to 3 hours"
finish: false
imported: true
---

In this guide, you will write your own text adventure using Ren'Py, a free tool made for exactly this. You do not need any coding experience or any art skills to start. By the end (about 2-3 hours), you will have a real, playable story with choices that change what happens, saved safely on GitHub the whole way through.

![a Ren'Py visual novel being played](https://cdn.hackclub.com/01a2b495-5e6c-73aa-b201-e24c7d6b1962/screenshot.jpg)

A few things worth having open in another tab as you go:

- [renpy.org](https://www.renpy.org): where Ren'Py lives
- [desktop.github.com](https://desktop.github.com): the app you'll use to save your work
- [code.visualstudio.com](https://code.visualstudio.com): the editor you'll write your story in

## Get GitHub Ready

### Make a GitHub Account

GitHub is a free website where your project's history lives. Every time you save your work there, you get a backup and a timeline you can always go back to. Before writing a single line of your story, let's get this set up.

1. Go to github.com and click Sign up.
2. Pick a username, enter your email, and make a password.
3. Confirm your email when GitHub sends you a code.

### Install GitHub Desktop

GitHub Desktop is an app that lets you save and upload your work by clicking buttons instead of typing commands. It is the friendliest way to use GitHub when you are just starting out.

1. Go to desktop.github.com and download it for your computer.
2. Open it once it installs, and sign in with the GitHub account you just made.

### Create Your Repository

A repository, repo for short, is just a project folder that GitHub keeps track of. You are going to make one now, before you even open Ren'Py, so your project has a safe home from the very first click.

1. In GitHub Desktop, go to File, then New Repository.
2. Name it something like my-renpy-game.
3. Choose a Local Path, this is the folder on your computer where the project will live.
4. Leave everything else as it is, and click Create Repository.

> Remember the folder you chose. In a few minutes, this is exactly where your Ren'Py project is going to go.

### Publish It to GitHub

Right now your repository only exists on your computer. Publishing it sends a copy up to GitHub.com, so your work is backed up somewhere safe even if something happens to your laptop.

1. In GitHub Desktop, click the Publish repository button near the top.
2. Keep it Public if you want to show your game off later, or check Private if you would rather keep it to yourself for now.
3. Click Publish Repository.

## Set Up Ren'Py

### Download Ren'Py

Ren'Py is a free tool built specifically for making visual novels and text adventures. It handles all the hard parts, menus, saving, choices, so you can focus on your story.

1. Go to renpy.org and click Download Ren'Py.
2. Download the version for your operating system, then unzip it.
3. Open the Ren'Py launcher, it is the app inside that folder.

### Create Your Project

Now you'll create your game, and put it exactly where GitHub is already watching.

1. In the launcher, click New Project.
2. Give it a name, this becomes both the game's title and its folder name.
3. When it asks where to save it, choose the same repository folder you made with GitHub Desktop, so the two line up from the start.
4. Click Create.

> If Ren'Py made its own new folder instead of using yours, that is fine too, just move everything inside it into your repository folder afterward.

### Install VS Code

VS Code is a free code editor, and it's what you'll use to open and edit script.rpy for the rest of this guide.

1. Go to code.visualstudio.com and download it for your computer.
2. Open VS Code, then go to File, then Open Folder, and choose your project's folder, the same one GitHub Desktop is tracking.
3. You should see your whole project in the sidebar on the left, including the game folder inside it.

> Search for a Ren'Py extension in the Extensions panel, the icon that looks like four squares, if you want script.rpy to show up in color instead of plain black and white. It's optional, but it makes your own code easier to read.

### Look Around Your Project

In VS Code's sidebar, open the game folder. Two things matter most while you're learning: script.rpy, where your whole story is written, and the images folder, where the art lives. Ren'Py already gave you a background and a character named Eileen to start with, so you have something to work with immediately.

> Add your own art once you customise your story! Drop a picture into the images folder, and show it by its filename. Lowk you do not have to make a masterpiece to have a fun story though!

### Save Your First Commit

Time to save your progress for the first time. This is called a commit, and you should get comfortable doing this often, ideally every time you make something new work.

1. Open GitHub Desktop. You should see a long list of new files, that is your fresh Ren'Py project.
2. In the box at the bottom left, write a summary like started my Ren'Py project.
3. Click Commit to main.
4. Click Push origin at the top to send it up to GitHub.

> A good habit from here on: commit every time you get something new working, even something small. It only takes a few seconds, and it means you can never lose more than a few minutes of work.

## Write Your Opening Scene

### Meet script.rpy

In VS Code, click script.rpy in the sidebar to open it. Everything under label start: is what plays the moment someone opens your game. It already has a small example in it, and you're about to replace that with your own story.

### Give Your Character a Name

Before Eileen can talk, you need to tell Ren'Py that she exists. In VS Code, add this line near the top of script.rpy, above label start:.

`script.rpy`:

```python
define e = Character("Eileen", color="#c8ffc8")
```

> e is just a short name you're choosing for Eileen. You could call her el or anything else, as long as you use the same letter every time she speaks.

### Set the Scene

scene changes the background, and with dissolve fades gently into it instead of snapping straight there. This becomes the first line under label start:.

`script.rpy`:

```python
label start:

    scene bg room with dissolve
```

### Show Her and Give Her a Line

show puts a character on screen. Writing e in front of a line in quotes means Eileen is the one saying it. A line with no name in front of it is narration.

`script.rpy`:

```python
label start:

    scene bg room with dissolve
    show eileen happy

    e "Hello, and welcome to my game!"
    e "I've been waiting for someone to talk to."
```

> happy is one of Eileen's expressions that already came with your project. Open the images folder to see what else is there, some Ren'Py versions also include concerned and vhappy.

### Test It

You have a whole scene now, so let's see it.

1. Back in the Ren'Py launcher, click Launch Project.
2. Your game should open in its own window, showing the background, Eileen, and her lines.
3. Click through the dialogue to read it.
4. Keep the game window open, then edit script.rpy in VS Code, save it with cmd/ctrl+s, and press shift+R inside the game to reload it instantly with your changes.

> shift+R is the single most useful shortcut you'll learn today. Use it constantly.

## Add Choices That Change the Story

### The menu Statement

A menu shows the player a list of choices and waits for them to click one. Each choice needs its own indented block underneath it.

`script.rpy`:

```python
menu:

    "Go outside.":
        jump outside

    "Stay in this room.":
        jump stay
```

> jump sends the player to a different label, a named section of your script.

### Write Two Endings

Each choice above jumps to a label you haven't written yet. Create both of them below label start:, and give each one its own return at the end, that's what tells Ren'Py the story is finished.

`script.rpy`:

```python
label outside:

    scene bg whitehouse with dissolve
    show eileen concerned

    e "It's freezing out here!"
    return


label stay:

    show eileen happy

    e "Much better. It's warm in here."
    return
```

> whitehouse is the second background your project came with. If your images folder has different names, use those instead, the idea stays the same either way.

### Put It Together

Here's the full picture: your opening scene, then a choice that sends the player down one of two paths. Compare this to your own script.rpy and check that the shape matches.

`script.rpy`:

```python
define e = Character("Eileen", color="#c8ffc8")


label start:

    scene bg room with dissolve
    show eileen happy

    e "Hello, and welcome to my game!"
    e "Do you want to go outside, or stay in here with me?"

    menu:

        "Go outside.":
            jump outside

        "Stay in this room.":
            jump stay


label outside:

    scene bg whitehouse with dissolve
    show eileen concerned

    e "It's freezing out here!"
    return


label stay:

    show eileen happy

    e "Much better. It's warm in here."
    return
```

### Commit Again

You just built a whole branching scene, so save it. Same habit as before: open GitHub Desktop, write a short summary of what changed, commit, and push.

1. Open GitHub Desktop.
2. Write a summary like added a choice with two endings.
3. Click Commit to main.
4. Click Push origin.

> Try to commit after every big step from here on. If your game ever breaks in a way you can't fix, you can always go back to your last commit.

## Make It Yours

### Ideas to Add

The base of your text adventure works, now it's your story to shape. Here are some ideas!!

1. More choices, add a second menu inside one of your endings to branch even further.
2. More characters, define another Character the same way you defined Eileen, using a different letter.
3. Music, play music "file.mp3" at the top of a label plays a song in the background.
4. A point system, default points = 0 near the top, then $ points += 1 inside a choice, then later check if points > 2: to react to how the player has been playing.
5. Your own art, drop a picture into the images folder and show it by its filename, no drawing skills required if you find free art online (just make sure you're allowed to use it).

## Share Your Game

### Build It for the Web

When you're happy with your story, Ren'Py can package it as a web build, so anyone can play it right in their browser, no download needed.

1. In the launcher, select your project and click Build Distributions.
2. Check the Web box under the list of platforms, then click Build.
3. Ren'Py will put together a folder of web files, and zip it up for you automatically.

### Publish It

itch.io is a popular, free place to share browser games like yours with anyone, no download needed for them either.

1. Go to itch.io and make an account.
2. Click Upload New Project.
3. Give it a title and description, then upload the web .zip Ren'Py just built.
4. For Kind of Project, choose HTML, then check This file will be played in the browser next to the .zip you uploaded.
5. Set Visibility, then save your page.

> Do not forget to make your page Public once you're ready, itch.io keeps new projects as Drafts until you change that yourself.

## Congrats, you wrote your first text adventure!

You went from an empty folder to a real, branching story with a character, choices, and endings only the player controls, backed up on GitHub the entire way. That's genuinely how real developers work. Keep building on this one, or start your next story completely from scratch.
