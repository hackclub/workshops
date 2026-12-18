---
title: "Design tips"
description: "Design tips"
type: guide
authors:
  - { name: "Fabricate" }
ysws: fabricate
topics: [Hardware]
difficulty: beginner
time: "20 minutes"
source: "https://fabricate.hackclub.com/docs/design-tips"
---

# Design Tips

Written by [Alex Ren](https://github.com/qcoral/) for [hwdocs.hackclub.dev](https://hwdocs.hackclub.dev)

Here are some tips on designing your own projects! They don't come in any particular order currently.

### PCBs

- Round the corners on your PCBs! Not only do they make your PCBs look better, they also help you avoid getting cut by them! See example:

|Unrounded corners|Rounded corners|
|---|---|
|[](Images/pcb-corners-rounded.webp)|[](Images/pcb-corners-unrounded.webp)|

- If you're stuck picking between a bunch of passives that are all functionally the same (e.g. 30 different types of capacitors), start with the CAD and work backwards - it'll help you get an idea of which one would physically look the best, which narrows down your choices

### CAD

- Instead of taking a screenshot of the default Onshape blue or Fusion 360 gray, render your project in [Blender](https://www.blender.org/) instead!
- Use variables in Fusion! They allow you to calculate measurements as functions of other ones which saves you a lot of time on iteration

---

## A note on designing for real life

There's a lot of stuff you need to watch out for when designing your project on the computer to make sure that you can actually build them in real life! Here are some of them

- Add a **~0.2mm tolerance** on any 3D printed part that makes contact with something else - this is to account for any inaccuracies in your printer, the filament, etc. **Your parts _WILL NOT_ fit otherwise.**
- You can print out your PCBs on paper and see how large they'll be before actually ordering to get a good gauge for size. KiCad has a built-in feature for this!
- Frequently think about how your parts are actually going to be manufactured and whether or not it's realistic - intricate patterns may often not show up as well depending on your manufacturing method (3D printing, CNC milling, etc)

---

*First published on [fabricate.hackclub.com](https://fabricate.hackclub.com/docs/design-tips). Moved here with small layout changes.*
