---
title: "Hardware projects"
description: "Explore Treasure Island and find prizes!"
type: guide
authors:
  - { name: "Voyage" }
ysws: voyage
topics: [Programs]
difficulty: beginner
time: "15 minutes"
source: "https://voyage.hackclub.com/guides/hardware-projects"
---

[Skip to content](#main)

[Guides](https://voyage.hackclub.com/guides) · [Building](https://voyage.hackclub.com/guides#building) · updated 17 Dec 2026

Did you make a hardware project? Here's a small guide on how to prepare your project to be shipped!

## 1. Getting your project files

This is probably the most important part of the guide. Make sure all of your project's files are in your Github repository! This usually includes:

- firmware
- PCB source files (.kicad\_pro, .kicad\_pcb, .kicad\_sch)
- and a full CAD assembly (.step, .f3d, .stl, .3mf, etc)

### Firmware

Does your project have custom firmware? Upload it to your Github repo! The firmware should do more than blinking an LED and utilize each of the hardware components.

### PCB

If you made a PCB, you'll need the PCB source files and the Gerber files. Projects with schematics but no PCBs (ex. hand-wired keyboards) need a PDF or screenshot of the schematic!

For KiCad, upload the .kicad\_pro, .kicad\_pcb, and .kicad\_sch files. To get the Gerber files, open your .kicad\_pcb project in the PCB editor and go to File -> Plot. To get a schematic PDF, open your .kicad\_sch file in the Schematic editor and go to File -> Print.

On EasyEDA, go to File -> Export -> EasyEDA. To get the Gerber files, go to File -> Generate PCB Fabrication File (Gerber). To get a schematic PDF, go to File -> Export -> PDF.

### CAD

If your project has 3D-printed parts, you need a .step file for them. Submitting an STL on its own isn't allowed. Your Github repository needs to have:

- The native file from your CAD software (like an .f3d or an Onshape link)
- A .step file for your 3D-printed parts, if your project has any
- A slicer-ready file (like .stl or .3mf) for those parts

## 2. Organizing the files

Now that all your files are in your repository, it's time to organize them into different folders! Make 3 folders named "CAD", "Firmware", and "PCB", then drop each of your project files in their respective folder.

## 3. Make a BOM

The Bill of Materials (BOM) is a list of all the items you used in your project. Every BOM should include the item name, quantity, cost, description, and a purchase link. Here's an example BOM.csv you can copy and paste!

| Item | Qty | Unit cost | Description | Link |
| --- | --- | --- | --- | --- |
| RP2040 Pico | 1 | $4.00 | Microcontroller | https://example-shop.com/pico |
| 0.96 inch OLED | 1 | $3.50 | I2C display, 128x64 | https://example-shop.com/oled |
| Tactile switch | 4 | $0.20 | Buttons | https://example-shop.com/switch |
| M3 x 8 screw | 6 | $0.05 | Case screws | https://example-shop.com/m3 |

The BOM is for your self-reference- local currencies are A-OK as long as you've added costs and links to each item.

## 4. Write a README

As with all Voyage projects, your hardware project needs a well-written README! It should have:

- your project's name and a short description
- 2-3 screenshots/pictures of your project (this can be a render, or an IRL picture if you built it)

For projects with PCBs, include a PDF or screenshot of the schematic. For projects with custom firmware, include instructions on how to build and flash the firmware. For projects with CAD, include:

- 2-3 screenshots/pictures of your CAD file
- print settings for your slicer-ready files (material, layer height, infill, etc)

If your hardware project has hazardous materials, write about how you handled them in your README. Some basic examples include:

- Lithium batteries (Lipo)
- Lasers
- Motors or heaters that could hurt someone
- Battlebots

If your project is unable to be built (design-only), you can still submit it to Voyage! Leave a note in the README explaining why you couldn't build your project.

![](https://voyage.hackclub.com/logo-480.webp)

---

*First published on [voyage.hackclub.com](https://voyage.hackclub.com/guides/hardware-projects). Moved here with small layout changes.*
