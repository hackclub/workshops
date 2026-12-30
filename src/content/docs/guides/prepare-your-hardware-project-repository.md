---
title: "Prepare a hardware project repository"
description: "Gather your firmware, PCB and CAD files, organize the repository, and add a bill of materials and a README."
type: guide
authors:
  - { name: "Voyage" }
source: "https://voyage.hackclub.com/guides/hardware-projects"
ysws: voyage
topics: [Hardware]
languages: []
difficulty: beginner
time: "30 minutes"
imported: true
changed: rewritten
---

Did you make a hardware project? Let's put the pieces in one place so a friend (or future you!) can find the source, see what to buy and build it again.

## 1. Getting your project files

Create a project folder on your computer. Gather the files for the parts you actually built.

### Firmware

Include the source, dependencies and board configuration. Remove passwords, network details and private keys. If the code needs a configuration file, add an example with placeholders.

### PCB

Save the editable schematic and board, including any custom symbols or footprints. For a hand-wired project, include a wiring diagram or schematic PDF.

- **KiCad**. Keep the `.kicad_pro`, `.kicad_pcb` and `.kicad_sch` files together. In the PCB Editor, open **File > Plot**, choose Gerber and select the copper, mask, silkscreen and outline layers. Choose a clean output folder, click **Plot**, then **Generate Drill Files** and generate the drill files in that same folder. Check the layers and holes together in Gerber Viewer.
- **EasyEDA Standard**. Save the editable source for both drawings. In the PCB editor choose **File > Generate PCB Fabrication File (Gerber)**. Check the downloaded ZIP for the Gerbers and `.DRL` drill files.

### CAD

Keep the native CAD file or a link to the shared design. A STEP export is useful for opening the model in another CAD tool. For printed parts, include an STL or 3MF for the slicer too.

## 2. Organizing the files

Use a folder for each part of your build. For example, here's a layout for a project with all three.

```text
my-project/
  README.md
  BOM.csv
  CAD/
  Firmware/
  PCB/
    fabrication/
```

Keep the editable drawings in `PCB/` and the exported files in `PCB/fabrication/` so you can replace them when the board changes.

## 3. Make a BOM

The Bill of Materials (BOM) is a list of all the items you used in your project. For each part, list the name, quantity, cost, description and a purchase link. Here's an example BOM.csv you can copy and paste!

```csv
Item,Qty,Unit cost,Description,Link
RP2040 Pico,1,$4.00,Microcontroller,REPLACE_WITH_PICO_URL
0.96 inch OLED,1,$3.50,"I2C display, 128x64",REPLACE_WITH_DISPLAY_URL
Tactile switch,4,$0.20,Buttons,REPLACE_WITH_SWITCH_URL
M3 x 8 screw,6,$0.05,Case screws,REPLACE_WITH_SCREW_URL
```

These prices are examples. Replace them and the sample links with your own parts and note the currency.

## 4. Write a README

Write a README that answers a builder's first questions. Include

- your project's name and a short description
- a photo or screenshot of your project (this can be a render, or an IRL picture if you built it)

For projects with PCBs, include a PDF or screenshot of the schematic. For projects with custom firmware, include instructions on how to build and flash the firmware. For projects with CAD, include:

- a view of your CAD assembly
- print settings for your slicer-ready files (material, layer height, infill, etc)

If your hardware project has hazardous materials, write about how you handled them in your README. Some basic examples include:

- Lithium batteries (Lipo)
- Lasers
- Motors or heaters that could hurt someone
- Battlebots

If your project is unable to be built (design-only), leave a note in the README explaining why you couldn't build your project.


## 5. Put it on GitHub

1. Sign in to [GitHub](https://github.com/), click **+ > New repository**, name it and choose who can see it. Leave the README option off because you've already made one. Click **Create repository**.
2. On the empty repository page, choose **uploading an existing file**. For later updates use **Add file > Upload files**.
3. Drag the contents of `my-project` into the upload area, including the folders. Check that `README.md` is at the top level and no secrets or temporary files are included. For files over the browser's 25 MiB limit, use Git or link to a shared CAD export.
4. Enter a short summary such as “Add board files and assembly instructions” and click **Commit changes**.

Open the repository home page. Check that your README renders and its links open. Download the project with **Code > Download ZIP**, unzip it somewhere new and try opening the board or building the firmware from that copy. If it needs a file that only exists on your machine, now's the time to add it!
