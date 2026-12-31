---
title: "Hardware tools and software"
description: "Choose browser-based or desktop CAD and PCB tools for a hardware project."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/macondo/blob/main/content/docs/en/hardware-setup.md"
license: none
ysws: macondo
topics: ["Tools", "Hardware"]
category: "Hardware"
languages: []
difficulty: beginner
time: "15 minutes"
finish: false
imported: true
changed: rewritten
---

Designing a case? You'll need **CAD** software. Laying out a custom circuit board? You'll need a **PCB editor**. If you’re doing both, let’s make sure the two tools agree about the size of your board.

Starting hardware can feel like a lot. New words, new tools, decisions you don't know how to make yet. That's normal, and it passes fast once you have the right tool open in front of you.

## Browser tool or desktop app?

If you're on a Chromebook or can't install software, try a browser tool. If you need to work offline, try a desktop app that stores your files locally. Working with friends? Check what files they can open and whether your project can be public.

## What do I use to design 3D parts?

If your project has an **enclosure**, a **case**, or any 3D-printed part, you need **CAD** software. Here are the two we recommend.

- [Onshape](https://www.onshape.com/en/products/free) runs in the browser. The free plan is for non-commercial work and your documents are public. Try it with a practice part first.
- [Autodesk Fusion](https://www.autodesk.com/products/fusion-360) is a desktop option. Check the system requirements and which licence you qualify for before installing it.

## What do I use to design a circuit board?

If your project has a **custom circuit board**, you need **PCB design** software. Same two-flavor choice as CAD.

- [EasyEDA](https://docs.easyeda.com/en/Introduction/Introduction-to-EasyEDA/) has a browser editor. It's handy when you want to start without installing anything.
- [KiCad](https://www.kicad.org/) is a free, open-source desktop app. It keeps your schematics and board layouts in local project files.

## Try a fit check

Before committing to a tool, try this little exercise. We'll use a made-up board so you can practise without ordering anything.

1. In the PCB editor, start a blank board. On the board outline layer (`Edge.Cuts` in KiCad), draw a closed rectangle 40 mm wide and 25 mm tall. Measure both sides with the distance tool.
2. In the CAD app, sketch a rectangle with the same dimensions. Extrude it by 2 mm to stand in for a board. Save this as a practice part.
3. Sketch a second rectangle around the first, 42 mm by 27 mm, with the same centre. Measure from each edge of the part to the outer rectangle. If the units and centres match, you’ll get 1 mm on every side.
4. Save, close and reopen your work. Can you change the width without starting over? Can your teammate open the file?

If you only need one tool, do just its part of the exercise. For a real case, use the dimensions from your own board and account for connectors and tall components too. The practice dimensions are just there to make the maths easy.
