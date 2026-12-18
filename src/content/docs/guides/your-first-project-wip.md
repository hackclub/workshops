---
title: "Your first project (WIP)"
description: "Explore Treasure Island and find prizes!"
type: guide
authors:
  - { name: "Voyage" }
ysws: voyage
topics: [Programs]
difficulty: beginner
time: "15 minutes"
source: "https://voyage.hackclub.com/guides/your-first-project"
---

[Skip to content](#main)

[Guides](https://voyage.hackclub.com/guides) · [Getting started](https://voyage.hackclub.com/guides#getting-started) · updated 17 Dec 2026

DEVELOPER'S NOTE: THIS IS A WORK-IN-PROGRESS!! Sections of the guide may be missing or inaccurate! Proceed with caution!

---

Howdy! Welcome to the world of programming. In this guide, I (Nick, artist of Voyage) will guide you through the basics of creating your first project: a personal website, written with HTML, CSS, and Javascript!

!\[Image goes here]

Here's a quick summary on how to make your first website:

- Installing code software (Visual Studio Code, Hackatime, and Git/Github CLI)
- Write the HTML page
- Add CSS styling
- Code Javascript interaction
- Deploy your website with Github Pages
- Ship your project!

## Installing code software

To start coding our project, we need to install 3 apps:

- **Visual Studio Code** is a code editor that lets you, well, write code!
- **Hackatime** is the time-tracking tool Voyage uses to accurately track how long you've worked on your project (so you can earn coins!).
- **Git** is an app that takes 'commits' (snapshots) of your code while you work, and **Github CLI** 'pushes' your commits online to share with other people. If you mess up, you can always go back to a previous commit without losing progress.

### Installing Git and Github CLI

To install Git, go to the [installation page](https://git-scm.com/install) and run the commands for your operating system.

To install Github CLI, first create a Github account at [github.com/signup](https://github.com/signup), then visit [cli.github.com](https://cli.github.com) and run the commands for your operating system.

Open a new terminal and run `gh auth login` to log into your Github account.

### Installing Visual Studio Code

Visit [code.visualstudio.com/download](https://code.visualstudio.com/download) and click the blue "Download" button for your operating system.

- On Windows, open the .exe file to run the installer and follow the prompts.
- On MacOS, open the .dmg file and drag `Visual Studio Code.app` into the Applications folder.
- On Debian/Ubuntu Linux, open your terminal and run `sudo apt install ./Downloads/(file).deb`.
- On Fedora Linux, open your terminal and run `sudo dnf install ./Downloads/(file).rpm`.
- On any other Linux distribution (.tar.gz file) , open your terminal and run `tar -xvf ./(file).tar.gz` to extract the file, then run `cd VSCode-linux-x64 || ./code`.

Open Visual Studio Code and click the 'Sign in to Github' button at the bottom.

### Installing Hackatime

To start installing Hackatime, first create a Hack Club Auth account at [auth.hackclub.com](https://auth.hackclub.com). Go to [hackatime.hackclub.com](https://hackatime.hackclub.com) and click the "Sign in with Hack Club" button.

Follow the Hackatime setup guide on [hackatime.hackclub.com/setup](https://hackatime.hackclub.com/setup), or read the [docs](https://hackatime.hackclub.com/docs) to set it up on your text editor of choice.

You're ready to start coding! Open Visual Studio Code to get started.

## Write the HTML page

To start, create a folder anywhere you'd like named 'my-website'- this is where your files will be stored! Open up Visual Studio Code and click on File -> Open Folder on the top left corner.

Welcome to Visual Studio Code! This is where you'll be writing the code for your website. Here's a quick visual guide on what all the buttons and gimmicks on the screen are. ![](https://voyage.hackclub-assets.com/o0xauuqrso9slsjj5lemuwwvtrmf)

The bar on the very left side of the screen is called the 'Activity Bar'. Use this to navigate through different views, which are just slightly to the right of the Activity Bar. We're currently in the 'Explorer' view. The Explorer view shows you a list of all the files in your folder for easy access.

Click the 'New File...' button in the Explorer View to create a new file named `index.html`. The center of the screen, taking up the majority of the space, now shows the code editor.

!\[ INSERT PHOTO HERE ]

### The basics of HTML

Paste this template code into the code editor:

```
<!DOCTYPE html>
<html>
    <head>
        <title>My website</title>
    </head>
    <body>
        <h1>This is my website</h1>
        <p>Hello from index.html!</p>
    </body>
</html>
```

DEVELOPER'S NOTE: EXPLAIN WHAT TAGS R AND HOW THEY WORK AND ALL THE KNIDS U CAN USE

Wouldn't it be nice to *see* what our website actually looked like? VS Code extensions to the rescue!

On the Activity Bar, click the last icon to open the Extensions page. Type in `live server` into the search bar, and click on 'Live Server' by Ritwick Dey, and hit the 'Install' buttton!

![](https://voyage.hackclub-assets.com/pxkj4689cgg0z0ntn16ly46i1r91)

Go back to the Explorer panel and open your `index.html` file again, then click the small 'Go Live' button on the bottom right corner. Click the 'Split editor right' button on the right side of the screen, then click the 'Integrated Browser' option in the dropdown just below.

![](https://voyage.hackclub-assets.com/3d3f5gluimhhj33igehluynwqf8o)

Much better!

DEVELOPERS NOTE KEEP TALKING ABOUT HTML AND STUFF AHHHHHH

Let's save a snapshot of our work using Git and Github so we don't lose our progress! To use Git and Github, we need to run commands in our terminal- open the terminal by clicking View -> Terminal on the top menu bar.

First, we need to set up our folder as a Git repository. Run `git init` in the terminal. When making a commit of your code, you can 'stage' (add) files to be included in the commit. To see the status of your files and commits, run `git status`.

Run `git add ./index.html`. To write a commit, run `git commit -m "My update in quotations here".` Now we need to push these changes to Github! Run `gh repo create` and follow the prompts - make sure you select 'Public' so other people can see your code too.

## Add CSS styling

Click the 'New File...' button in the Explorer View to create a new file named `style.css`.

DEVELOPERS NOTE ADD MORE INFO ABOUT CSS

Your CSS file is done! Don't forget to save your changes with Git. Run `git add --all` to stage all your files, then run `git commit -m "My update in quotations here"` and `git push` to push your changes to Github!

## Code Javascript interaction

Click the 'New File...' button in the Explorer View to create a new file named `script.js`.

DEVELOPERS NOTE ADD MORE INFO ABOUT JS

Your website is now finished! Don't forget to save your changes with Git. Run `git add --all` to stage all your files, then run `git commit -m "My update in quotations here"` and `git push` to push your changes to Github!

### Making a Github Pages website

First, go to your project's Github repository and click the "Settings" button in the top panel. ![](https://voyage.hackclub-assets.com/4a30j2d64blluwcq349tfycoc61m) Navigate to the "Pages" tab and select the 'main' branch.![](https://voyage.hackclub-assets.com/5kdmvlch7v1f1q9hv1poxdv5qi96) Click the save button to enable Github pages on your website! ![](https://voyage.hackclub-assets.com/0fxblqhg4zq57vkrad5drpgdg8ec) Github Pages has been enabled! Github will automatically create live 'deployments' of your website each time you update the 'main' branch. Your first deployment can be found in the "Deployments" tab. ![](https://voyage.hackclub-assets.com/an8wokqu56vg5sywnh5dlsuf5kzu) Congrats on making your first Github Pages deployment! ![](https://voyage.hackclub-assets.com/pxsdtoqq2mya7shgxewgzqead4u3)

## What now?

- Make an [explorable](https://explorables.hackclub.com)!
- Add more pages to your personal site
- Add minigames with Javascript!
- Draw an 88x31 button to share with friends!
- Draw a custom cursor!
- Add sound effects!
- Code animations on your website with three.js and p5.js!

### Resources

- [HTML Dog](https://htmldog.com) has introductory, intermediate, and advanced guides to writing HTML, CSS, and Javascript! It's where I first learned how to code websites.
- [HTML5 Doctor](https://html5doctor.com) is an online reference for making accessible websites with semantic tags.
- [Flexbox Froggy](https://flexboxfroggy.com/) is a fun game that teaches you how to use CSS
- [Neocities](https://neocities.org) is a free web hoster with a large community making super super cool personal websites. [Nekoweb](https://nekoweb.org) is a smaller spinoff of Neocities that's also popular! I recommend you check both out.

![](https://voyage.hackclub.com/logo-480.webp)

---

*First published on [voyage.hackclub.com](https://voyage.hackclub.com/guides/your-first-project). Moved here with small layout changes.*
