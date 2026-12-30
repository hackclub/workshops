---
title: "Starting a hardware project"
description: "Sketch a hardware idea, plan its parts, organize its files, and test the build in small steps."
type: guide
authors:
  - name: "Hack Club"
source: "https://coral.hackclub.com/docs/building/starting-a-hardware-project"
license: none
ysws: coral
topics: ["Hardware"]
category: "Start here"
languages: []
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
changed: improved
---

## 1\. Come up with an idea

Pick something you'd actually enjoy making. Maybe it's a robot, desk gadget, wearable, electronic instrument, custom controller, or something that solves an everyday annoyance.

Draw a rough sketch and label the important parts. Think about what someone will do with your project and how they'll use it.

![Concept sketch of an LED keychain](https://cdn.hackclub.com/019e9a77-6da9-7745-953a-f195132b2cd8/paste-1780707978107.png)

Don't worry about making the sketch perfect. It's just there to help you think things through.

## 2\. Work out what you need

Make a list of the parts you think you'll need. Check their size, voltage, current, compatibility, and rough cost.

Say you're building a desk light that responds to a sensor. Look up the exact sensor board and microcontroller you're considering. Check both the supply voltage *and* the signal voltage in their datasheets. A sensor might accept 5 V power but need 3.3 V signals. If a 5 V output would feed a 3.3 V-only input, pick compatible parts or use a suitable level shifter.

Check the maximum current each part draws and add those numbers together. Can your power source supply that much? Check the limit on any regulator supplying the parts too. Record the part number and a link to each datasheet so you can check your choices later.

As your design comes together, make a bill of materials (BOM). It's a list of all the components and materials you'll need for the build.

You can use this [BOM spreadsheet template](https://docs.google.com/spreadsheets/d/1maI6o3gMH7iFf2YkcOIJNg3B32JRLoNRscTOKz6hCpg/edit?usp=sharing) to get started. The image below shows an example of what a parts list could look like:

![Example hardware bill of materials](https://cdn.hackclub.com/019faa27-0dd7-78d7-ab11-79af1ad1b14e/paste-1785266113485.png)

## 3\. Create a GitHub repository

Create a repository for your project so your design files, firmware, parts list, photos, and notes all stay together.

![GitHub new repository screen](https://cdn.hackclub.com/019faa3a-e3a5-7762-83fe-26dee71aaaea/paste-1785267413776.png)

## 4\. Organise your files

Keep the repository tidy as you go. Here's a simple folder setup you could start with:

```text
project-name/
├── CAD/
├── PCB/
├── firmware/
├── photos/
├── BOM.csv
└── README.md
```

Only keep folders that make sense for your project. A project without a custom PCB doesn't need a PCB folder. Here's an example of a neatly organised project repository:

![Example of an organised hardware project repository](https://cdn.hackclub.com/019faa3b-b681-71a1-845d-163630397f07/paste-1785267467646.png)

## 5\. Build and test one part at a time

For the desk light, plug in just the controller and run a blink example. With power disconnected, add the sensor. Power up and print its readings to the serial monitor. Cover it, uncover it, and write down both readings. Pick a threshold between them and use it to switch the built-in LED. Try it in the room where you'll actually use it before designing the case.

If the readings never change, check the wiring with the power off, then check the pin numbers in your code. Change one thing at a time so you know what fixed it.

Take photos and write down what you learn. When something doesn't work, note what happened and what you tried. Failed experiments still count as progress.

## 6\. Keep your design files and evidence

Take photos of the physical build and record a quick demo when it works.

The [Hardware Codex](https://codex.hackclub.com/) and [Adafruit Learn](https://learn.adafruit.com/) are both good places to find tutorials and design ideas.
