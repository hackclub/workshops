---
title: "Your Game, on Sprig ... in a Flash!"
description: "Upload your finished Sprig game so it runs on your physical Sprig console."
topics: [Games]
category: "Sprig"
difficulty: beginner
time: "15 minutes"
source: https://github.com/hackclub/sprig/blob/main/docs/UPLOAD.md
license: MIT
ysws: sprig
thumbnail: "https://cdn.hackclub.com/01a2b62f-c140-76c7-8a7f-d5462c2aef79/default_screen.jpg"
---

So you have it, resting on your desk in front of you, in all of its spriggy glory: the handheld Sprig console!

Ready to play a game you made in the Sprig editor on the handheld?

Fortunately, there isn't too much that you have to do:

- Download a copy of the operating system we made for the device
- Hold down the "BOOTSEL" button on the back of the device, and plug it in
- Drag and drop the operating system onto the device ("flash" the OS onto it)

That's all!

## Have no fear, UF2 is here!

Click on [this link](https://sprig.hackclub.com/pico-os.uf2) to download Spade, the operating system for the Sprig console.

## BOOTSEL

![The back of a Sprig, with an arrow to the small white button on the Pico](https://cdn.hackclub.com/01a2b62f-bf2b-7a14-8928-ce69302faca5/sprig.png)

Hold BOOTSEL while you plug in your Sprig with a USB data cable, then release the button.

## Drag n Drop

It should appear in your file menu as a separate drive, much like a USB.

![A file window, with an arrow from pico-os.uf2 to the RPI-RP2 drive](https://cdn.hackclub.com/01a2b62f-c09f-7754-acbb-286acae16882/drag_n_drop.png)

Just drop the .uf2 in there, and you're good to go! The device should immediately restart, and a message should appear on the screen.

> **Note:** If you're having trouble getting the .uf2 file onto the Pico using the macOS Finder, try using the command line tool `cp` instead.
> For example, if you downloaded the .uf2 file to your Downloads folder, you could run the following command in your terminal to copy the file to the Pico.

```sh
cp -X ~/Downloads/pico-os.uf2 /Volumes/RPI-RP2
```

![The Sprig's screen saying: please upload a game](https://cdn.hackclub.com/01a2b62f-c140-76c7-8a7f-d5462c2aef79/default_screen.jpg)


## Okay but how do I upload MY game?

![drop!](https://cdn.hackclub.com/01a2b495-9ee8-76d3-80cb-9714ca70790f/lRotxY.png)

Open up your game in the editor, click the "Run on Device" button in the top right, and select the Sprig from the menu (again, like a USB device.)

That's it! You're done :)

> [!NOTE]
> Make sure you're using a Chromium-based browser such as Edge or Chrome.
> If you're using Linux, check the Linux section below because you probably need more setup!


## But I use Linux!

Chances are, you need to do some additional setup to flash your game on Linux. But don't fear - it's straightforward!

### Join the group!

For most Linux distributions, you need to add your user to the `dialout` group. If this group doesn't exist, or it doesn't work, add your user to the `uucp` group instead.

If you're on Arch, or an Arch-based distro, you will likely need to use `uucp` as the `dialout` group doesn't exist.

To add a user to a group, run the following command replacing the groupname and user as appropriate:
```sh
sudo usermod -aG dialout orpheus
```
> [!NOTE]
> You will likely be prompted for your password. Don't worry if you can't see it - that's normal! Just type it out as normal and press enter

**Make sure to reboot your system after making this change** and you should be good to get flashing!

### If the browser can’t see the Sprig

A browser installed through Flatpak may be unable to see the serial port. Try a desktop installation of Chrome or another browser with [Web Serial support](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API#browser_compatibility). Reopen the Sprig editor and select your device again.

Happy sprigging! :D

## Still having problems?

Don't fret! The Sprig team and community members are happy to help over on the Hack Club Slack. Just ask your question in our [#sprig channel](https://hackclub.enterprise.slack.com/archives/C02UN35M7LG)!
