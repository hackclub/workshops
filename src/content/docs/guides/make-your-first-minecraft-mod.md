---
title: "Make your first Minecraft mod"
description: "Set up a Fabric mod in IntelliJ IDEA and add your first item to Minecraft."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
source: "https://hackcraft.hackclub.com/guide"
license: "none"
ysws: hackcraft
topics: [Games]
difficulty: beginner
time: "1 hour"
imported: true
---

## No Experience?

Don't know how to start modding Minecraft? We've got you covered!

_This tutorial assumes you have basic knowledge of Java, if you don 't know Java, we recommend you learn it first. You can find a good tutorial [Online](https://www.learnjavaonline.org/),[In IDE](https://academy.jetbrains.com/?tag=Java),[Or here if you are looking for a quick overview by example.](https://learnxinyminutes.com/java)_

### Setting up your project

skip

First, we will require a powerful IDE. For this guide, we will use [IntelliJ IDEA](https://www.jetbrains.com/idea/download/).

_You can use another IDE but IntelliJ is by far the best, especially for mixins.  
Tip: You can get Ultimate edition for free with the [student pack](https://www.jetbrains.com/academy/student-pack)._

After it has been downloaded onto your computer, open up the application, and click on the "Plugins" on the bar on the left side of your screen.

Search for "Minecraft Development", and click install on the plugin.

We also need to setup time tracking for your project. Search "Wakatime" and click install. After that, click Restart IDE.

After that, connect to your [hackatime](https://hackatime.hackclub.com/) and setup Hackatime following the instructions on the website if you haven't already.

_Wakatime is the plugin you should install. Hackatime is our custom server that recieves the data it sends. If you get asked for an API key use that of hackatime, you never need to create a wakatime account._

To developing Minecraft mods, we are going to use the [Fabric mod loader](https://fabricmc.net/) and its API. If there's something you're confused about, go check their [docs](https://fabricmc.net/develop/)!

_Fabric is a lightweight modular and modern modding toolchain that does almost nothing on its own, instead it relies more on vanillas infrastructure and a separate API mod to fill in the gaps. If you are coming from Forge, you will notice that Fabric is a lot simpler and flexible making the switch very easy._

Finally, it's time to create a new project!

Mod id:   
_Examples: com.yourwebsite, io.github.username, me.name_  
Version: 26.1.2  


Extract your zip file, open the folder with Intellij and take a look at your beautiful mod.

Now, lets launch the game for the first time! You can find the launch profiles in the top-right corner of the window. Click the dropdown menu to see the available launch profiles.

_Getting no JDK or version 25 not supported errors? Go to File > Project Structure and set your JDK to a compatible version or download a new JDK (I recommend JBR 25)._

There should be a client and server profile, click on the green play button next to the label that reads "Minecraft Client".

![Run Minecraft](https://hackcraft.hackclub.com/images/run-mc.webp)

Your game should now launch! Remember that everytime you make changes in your code and want to test it, you must relaunch Minecraft.

### Before you continue

You should commit your changes often. Before you can do this, first you need to setup your Git repository. You can do this by running `git init` in your project folder in a terminal.

Then to commit your changes, run `git add .` and `git commit` in your terminal. Alternatively, you can use the "commit" tab in Intellij on the left, select the files you want to commit, write a commit message and click the "commit" button.

### What do I do next?

Follow the Fabric tutorial for modding! It's excellent: if you want to add your first item, we highly suggest you follow [Fabric's guide to adding your first item](https://docs.fabricmc.net/develop/items/first-item)!

Want to change some existing Minecraft behaviour? [Try using Mixin!](https://hackcraft.hackclub.com/guide/mixin)

Want to create your own textures and models? [Use BlockBench](https://blockbench.net/) ([good style guide](https://www.blockbench.net/wiki/guides/minecraft-style-guide))

Go for the [Fabric documentation](https://docs.fabricmc.net/develop/) or [Fabric wiki](https://wiki.fabricmc.net/tutorial:start) (less good and up to date, more complete) for anything else!

## How do I submit my finished project?

Join [our slack channel](https://app.slack.com/client/T0266FRGM/C07NQ5QAYNQ) (#mc-modding) on [Hack Club's Slack](https://hackclub.com/slack/), then follow the instructions to join.

Only after joining Hack Club's Slack you may submit.

[Submitting](https://hackcraft.hackclub.com/projects)
