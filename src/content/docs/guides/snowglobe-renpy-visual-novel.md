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
time: "2 hours"
finish: false
imported: true
changed: improved
---

In this guide, you will write your own text adventure using Ren'Py, a free tool made for exactly this. You do not need any coding experience or any art skills to start. By the end (about 2 hours), you will have a real, playable story with choices that change what happens.

![a Ren'Py visual novel being played](https://cdn.hackclub.com/01a2b495-5e6c-73aa-b201-e24c7d6b1962/screenshot.jpg)

A few things worth having open in another tab as you go:

- [renpy.org](https://www.renpy.org): where Ren'Py lives
- [code.visualstudio.com](https://code.visualstudio.com): the editor you'll write your story in

## Set Up Ren'Py

### Download Ren'Py

Ren'Py is a free tool built specifically for making visual novels and text adventures. It handles all the hard parts, menus, saving, choices, so you can focus on your story.

1. Go to renpy.org and click Download Ren'Py.
2. Download the version for your operating system, then unzip it.
3. Open the Ren'Py launcher, it is the app inside that folder.

### Create Your Project

Now you'll create your game.

1. In the launcher, open **Preferences** and set **Projects Directory** to a folder you can find again, for example a new one called `renpy-games`.
2. Return to the launcher and choose **Create New Project**. Give your story a name like `SnowDay`, choose 1920x1080 as the resolution and pick a color scheme.
3. Ren'Py makes a folder for your story in there. Your story file will be `renpy-games/SnowDay/game/script.rpy`.

### Install VS Code

VS Code is a free code editor, and it's what you'll use to open and edit script.rpy for the rest of this guide.

1. Go to code.visualstudio.com and download it for your computer.
2. Open VS Code, then go to File, then Open Folder, and choose the folder with your story's name, `SnowDay` here. Not `renpy-games`, and not the `game` folder inside it.
3. You should see your whole project in the sidebar on the left, including the game folder inside it.

> Search for a Ren'Py extension in the Extensions panel, the icon that looks like four squares, if you want script.rpy to show up in color instead of plain black and white. It's optional, but it makes your own code easier to read.

### Look Around Your Project

In VS Code's sidebar, open the game folder. Two things matter most while you're learning: script.rpy, where your whole story is written, and the images folder, where the art lives. A fresh project can show placeholders for missing images. We'll define two backgrounds and two expressions ourselves, so you can start without any art files.

> Add your own art once you customise your story! Drop a picture into the images folder, and show it by its filename. Lowk you do not have to make a masterpiece to have a fun story though!

## Write Your Opening Scene

### Meet script.rpy

In VS Code, click script.rpy in the sidebar to open it. Everything under label start: is what plays the moment someone opens your game. It already has a small example in it, and you're about to replace that with your own story.

### Give Your Character a Name

Before Eileen can talk, you need to tell Ren'Py that she exists. Clear the starter example from `game/script.rpy`. Start with the definitions below. `Solid` fills the screen with a color and `Text` gives us a face to show while we're writing.

`script.rpy`:

```text
define e = Character("Eileen", color="#c8ffc8")
image bg room = Solid("#613841")
image bg outside = Solid("#294966")
image eileen happy = Text(":)", size=120, color="#fff")
image eileen concerned = Text(":(", size=120, color="#fff")
```

> e is just a short name you're choosing for Eileen. You could call her el or anything else, as long as you use the same letter every time she speaks.

### Set the Scene

Add this below the definitions. `label start:` marks where the story starts. `scene` clears the scene and shows our warm background. `with dissolve` fades it in.

```text
label start:
    scene bg room with dissolve
```

### Show Her and Give Her a Line

Expand the same `label start:` block so it looks like this. `show` puts a character on screen. Writing e in front of a line in quotes means Eileen is the one saying it. A line with no name in front of it is narration.

`script.rpy`:

```text
label start:

    scene bg room with dissolve
    show eileen happy at truecenter

    e "Hello, and welcome to my game!"
    e "I've been waiting for someone to talk to."
```

> If you draw a face later, put `eileen happy.png` in `game/images` and remove the matching `image eileen happy = Text(...)` line. Ren'Py will use your drawing.

### Test It

You have a whole scene now, so let's see it.

1. Back in the Ren'Py launcher, click Launch Project.
2. Click **Start**. You should see the warm background, a smiling face and Eileen's lines.
3. Click through the dialogue to read it.
4. Keep the game window open, then edit script.rpy in VS Code, save it with cmd/ctrl+s, and press shift+R inside the game to reload it instantly with your changes.

> shift+R is the single most useful shortcut you'll learn today. Use it constantly.

## Add Choices That Change the Story

### The menu Statement

Add this under Eileen's last line in `label start:`. Keep `menu:` indented four spaces, level with the dialogue. Each choice has its own indented instruction. Wait until you've added the two endings before testing.

```text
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

```text
label outside:

    scene bg outside with dissolve
    show eileen concerned at truecenter

    e "It's freezing out here!"
    return


label stay:

    show eileen happy at truecenter

    e "Much better. It's warm in here."
    return
```

> `scene` clears the character too. That's why we show her again after switching to `bg outside`.

### Put It Together

Here's the full picture: your opening scene, then a choice that sends the player down one of two paths. Compare this to your own script.rpy and check that the shape matches.

`script.rpy`:

```text
define e = Character("Eileen", color="#c8ffc8")
image bg room = Solid("#613841")
image bg outside = Solid("#294966")
image eileen happy = Text(":)", size=120, color="#fff")
image eileen concerned = Text(":(", size=120, color="#fff")


label start:

    scene bg room with dissolve
    show eileen happy at truecenter

    e "Hello, and welcome to my game!"
    e "Do you want to go outside, or stay in here with me?"

    menu:

        "Go outside.":
            jump outside

        "Stay in this room.":
            jump stay


label outside:

    scene bg outside with dissolve
    show eileen concerned at truecenter

    e "It's freezing out here!"
    return


label stay:

    show eileen happy at truecenter

    e "Much better. It's warm in here."
    return
```

### Try Both Endings

Launch the project twice and try both choices. Going outside should turn the background blue and the smile into a frown. Staying should keep the warm color and smile. Both endings should return to the main menu.

## Back It Up on GitHub (Optional)

GitHub is a free website that keeps a copy of your project and every version you save. You can skip this and still share your game. It helps when your laptop breaks, or when you break your story and want yesterday's version back.

1. Make an account on [github.com](https://github.com), then install [GitHub Desktop](https://desktop.github.com) and sign in.
2. Go to **File > Add Local Repository** and choose your `SnowDay` folder.
3. GitHub Desktop says that it isn't a repository yet. Click **create a repository**, then **Create Repository**.
4. Click **Publish repository** near the top. Check **Private** if you'd rather keep your story to yourself for now.

From now on, save a version each time you get something new working. In GitHub Desktop, write a short summary like "added a choice with two endings", click **Commit to main** and then **Push origin**.

## Make It Yours

### Ideas to Add

The base of your text adventure works, now it's your story to shape. Here are some ideas!!

1. More choices, add a second menu inside one of your endings to branch even further.
2. More characters, define another Character the same way you defined Eileen, using a different letter.
3. Music, `play music "file.mp3"` at the top of a label plays a song in the background.
4. A point system, `default points = 0` near the top, then `$ points += 1` inside a choice, then later check `if points > 2:` to react to how the player has been playing.
5. Your own art, drop a picture into the images folder and show it by its filename, no drawing skills required if you find free art online (just make sure you're allowed to use it).

### Draw or Find Art

Drawing your own characters? Here's a rough guide to sizes, from the Storyboard quickstart by lilyn, kat and kaylee. Keep the background transparent.

| Project resolution | Height (in px) | Width (in px) |
| :---- | :---- | :---- |
| 1280x720 | 615 | 475 |
| 1920x1080 (recommended) | 900  | 600  |
| 2560x1440 | 1225 | 950 |
| 3840x2160 | 1800 | 1400 |

Try a few sizes. You want to see your character's face even with the dialogue box open!

Don't want to draw everything yourself? These libraries help. Read the license on each page before you use something, and credit the artist.

| Library | What it's good for |
| --- | --- |
| [Free VN Backgrounds Starter Pack](https://potat0master.itch.io/free-visual-novel-backgrounds-starter-pack) | Backgrounds |
| [Visual Novel Sprites (Male) by Chulang](https://chulagames.itch.io/visualnovelspritebychulang) | Building your own male characters, made without AI |
| [Visual Novel Sprites (Female) by Chulang](https://chulagames.itch.io/visual-novel-sprites-by-chulang) | Building your own female characters, made without AI |
| [Kinetic Text Tags](https://wattson.itch.io/kinetic-text-tags) | Text that trembles, bounces or explodes |
| [Lemma Soft Forums](https://lemmasoft.renai.us/forums/viewtopic.php?f=52&t=17302) | Asking people who had the same problem as you |

## Share Your Game

### Build It for the Web

When you're happy with your story, Ren'Py can package it as a web build, so anyone can play it right in their browser, no download needed.

1. Select your project in the launcher and open **Web** (called **Web (Beta)** in some versions). Install web support if prompted.
2. Choose **Build and Open in Browser**. Play through both endings in the tab it opens. The launcher serves the game locally, so keep it running while you test.
3. Find the `-web.zip` in the `-dists` folder next to your project. That's the whole browser game. See [Ren'Py's web guide](https://www.renpy.org/doc/html/web.html) for the other build options.

### Publish It

itch.io is a popular, free place to share browser games like yours with anyone, no download needed for them either.

1. Go to itch.io and make an account.
2. Click Upload New Project.
3. Give it a title and description, then upload the web .zip Ren'Py just built.
4. For Kind of Project, choose HTML, then check This file will be played in the browser next to the .zip you uploaded.
5. Set Visibility, then save your page.

> Do not forget to make your page Public once you're ready, itch.io keeps new projects as Drafts until you change that yourself.

## Congrats, you wrote your first text adventure!

You went from an empty folder to a real, branching story with a character, choices, and endings only the player controls. Keep building on this one, or start your next story completely from scratch.
