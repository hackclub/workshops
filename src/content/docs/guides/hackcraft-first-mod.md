---
title: "Set up your first Minecraft mod"
description: "Install IntelliJ, create a Fabric mod project, run it and commit it with Git."
type: guide
authors:
  - { name: "cheyao" }
  - { name: "ItsFelix5" }
source: "https://hackcraft.hackclub.com/guide"
ysws: hackcraft
topics: [Games]
languages: ["Java"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

## No experience?

Don't know how to start modding Minecraft? We've got you covered!

*This tutorial assumes you have basic knowledge of Java, if you don't know Java, we recommend you learn it first. You can find a good tutorial [Online](https://www.learnjavaonline.org/), [In IDE](https://academy.jetbrains.com/?tag=Java), [Or here if you are looking for a quick overview by example.](https://learnxinyminutes.com/java)*

### Setting up your project

First, we will require a powerful IDE. For this guide, we will use [IntelliJ IDEA](https://www.jetbrains.com/idea/download/).

*You can use another IDE but IntelliJ is by far the best, especially for mixins. Tip: You can get Ultimate edition for free with the [student pack](https://www.jetbrains.com/academy/student-pack).*

After it has been downloaded onto your computer, open up the application, and click on the "Plugins" on the bar on the left side of your screen.

Search for "Minecraft Development", and click install on the plugin.

To developing Minecraft mods, we are going to use the [Fabric mod loader](https://fabricmc.net/) and its API. If there's something you're confused about, go check their [docs](https://fabricmc.net/develop/)!

*Fabric is a lightweight modular and modern modding toolchain that does almost nothing on its own, instead it relies more on vanillas infrastructure and a separate API mod to fill in the gaps. If you are coming from Forge, you will notice that Fabric is a lot simpler and flexible making the switch very easy.*

Finally, it's time to create a new project!

Use the [Fabric template mod generator](https://fabricmc.net/develop/template/): enter a mod name and a package name (for example `com.yourwebsite`, `io.github.username` or `me.name`), then download the zip.

Extract your zip file, open the folder with Intellij and take a look at your beautiful mod.

Now, lets launch the game for the first time! You can find the launch profiles in the top-right corner of the window. Click the dropdown menu to see the available launch profiles.

*Getting no JDK or version 25 not supported errors? Go to File > Project Structure and set your JDK to a compatible version or download a new JDK (I recommend JBR 25).*

There should be a client and server profile, click on the green play button next to the label that reads "Minecraft Client".

![Run Minecraft](https://cdn.hackclub.com/01a2b488-96e1-7a78-85a0-b35dbef8c1fe/run-mc.webp)

Your game should now launch! Remember that everytime you make changes in your code and want to test it, you must relaunch Minecraft.

### Before you continue

You should commit your changes often. Before you can do this, first you need to setup your Git repository. You can do this by running `git init` in your project folder in a terminal.

Then to commit your changes, run `git add .` and `git commit` in your terminal. Alternatively, you can use the "commit" tab in Intellij on the left, select the files you want to commit, write a commit message and click the "commit" button.

### What do I do next?

Follow the Fabric tutorial for modding! It's excellent: if you want to add your first item, we highly suggest you follow [Fabric's guide to adding your first item](https://docs.fabricmc.net/develop/items/first-item)!

Want to change some existing Minecraft behaviour? [Try using Mixin!](/guides/change-minecraft-with-mixins)

Want to create your own textures and models? [Use BlockBench](https://blockbench.net/) ([good style guide](https://www.blockbench.net/wiki/guides/minecraft-style-guide))

Go for the [Fabric documentation](https://docs.fabricmc.net/develop/) or [Fabric wiki](https://wiki.fabricmc.net/tutorial:start) (less good and up to date, more complete) for anything else!
