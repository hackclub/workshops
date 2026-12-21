---
title: "Plan a custom 3D printer"
description: "Set goals and map the major subsystems before you start the CAD model."
type: guide
authors:
  - { name: "Dari" }
credits:
  - { name: "Infill", for: "the original design tips", url: "https://github.com/hackclub/infill/blob/main/website/src/content/docs/overview/DesigningTips.md" }
  - { name: "Alex Ren", for: "MIT copyright and permission notice", url: "https://github.com/hackclub/infill/blob/main/LICENSE" }
source: "https://github.com/hackclub/infill/blob/main/website/src/content/docs/overview/DesigningTips.md"
license: "MIT"
ysws: infill
topics: [Hardware, CAD]
category: "Projects"
difficulty: intermediate
time: "1 hour"
imported: true
finish: false
---

Use this checklist to map the major printer subsystems and the interfaces between them before detailed CAD. It is not a step-by-step build or wiring guide.

## Map the major subsystems

A custom printer has several parts that need to fit and work together:

- **Frame:** record the outside dimensions, mounting points, and the space available for moving parts.
- **Motion system and gantry:** list the axes, usable travel, rail or belt lengths, and the clearances needed through the full movement range.
- **Toolhead:** note the hotend, fans, probe, carriage, and the room needed for parts and fasteners.
- **Z axis and bed assembly:** capture the plate size, support points, leveling hardware, and room for heaters and wiring.
- **Electronics:** list the controller, motors, sensors, power supply, and how cables can reach each moving assembly.

Sketch how the subsystems connect, then check for collisions, inaccessible fasteners, and cable paths across the full range of motion. A simple interface list helps catch conflicts before detailed modeling.

For detailed part research and a full CAD design example, see [The Anicept Vex: a CoreXY 3D printer](/guides/the-anicept-vex-my-adventures-with-a-corexy-3d-printer/). Review its safety section before building or powering a printer.

## Source and license

Adapted from [Infill's design tips](https://github.com/hackclub/infill/blob/main/website/src/content/docs/overview/DesigningTips.md). This guide does not reproduce the Neutrino planning diagram or other source images.

~~~text
MIT License

Copyright (c) 2025 Alex Ren

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
~~~
