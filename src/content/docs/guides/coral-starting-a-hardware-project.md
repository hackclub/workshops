---
title: "Starting a hardware project"
description: "Sketch a hardware idea, plan its parts, organize its files, and test the build in small steps."
type: guide
authors:
  - name: "Hack Club"
source: "https://coral.hackclub.com/docs/building/starting-a-hardware-project"
license: "No license in the source repo"
ysws: coral
topics: ["Hardware"]
category: "Start here"
languages: []
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

## 1\. Come up with an idea

Pick something you'd actually enjoy making. Maybe it's a robot, desk gadget, wearable, electronic instrument, custom controller, or something that solves an everyday annoyance.

Draw a rough sketch and label the important parts. Think about what someone will do with your project and how they'll use it.

![Concept sketch of an LED keychain](https://cdn.hackclub.com/019e9a77-6da9-7745-953a-f195132b2cd8/paste-1780707978107.png)

Don't worry about making the sketch perfect. It's just there to help you think things through.

## 2\. Work out what you need

Make a list of the parts you think you'll need. Check their size, voltage, current, compatibility, and rough cost.

Not sure whether two parts will work together? Ask before ordering them.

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

Start with the easiest part. Test a sensor on its own, get a motor moving, or print a small part before making the full enclosure.

Take photos and write down what you learn. When something doesn't work, note what happened and what you tried. Failed experiments still count as progress.

## 6\. Keep your design files and evidence

Take photos of the physical build and record a quick demo when it works.

The [Hardware Codex](https://codex.hackclub.com/) and [Adafruit Learn](https://learn.adafruit.com/) are both good places to find tutorials and design ideas.
