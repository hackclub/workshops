---
title: "Split Keyboard"
description: "Make your own split keyboard, from the PCB to the case."
type: guide
authors:
  - { name: "koeg" }
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/split-keyboard/guide.md"
license: none
ysws: forge
topics: [Hardware]
tags: ["xiao nrf52840", "zmk"]
category: "Keyboards and macropads"
difficulty: intermediate
time: "4-6 hours"
imported: true
---

Made by @koeg 

<div class="flex justify-center my-8">
  <img src="https://cdn.hackclub.com/01a2b4a1-868e-78f0-9a37-b63cd9aab787/de46c106573fb5001fc260372f0709ae17f415cd_split-keyboard.webp" alt="Hackpad Image" style="width: 40%;" />
</div>

Hii! Do you not want to get carpal tunnel? Or just think that split keyboard are cool? Then you are in the right place!

In this guide you will be learning how to make a wireless split keyboard

This guide is meant to be an extension to the [hackpad guide](https://hackpad.hackclub.com/guide), so if you are a total beginner to keyboards/electronics, read that first, and then come back here :)

In this tutorial we are going to use the same form factor board as in the hackpad tutorial, but with different internals. The example uses a Nordic nRF52840 microcontroller, which has wireless capabilities.

Firmware is configured with ZMK; this guide covers the keyboard hardware and links to the ZMK documentation rather than teaching a programming language.

If you want to dive a little bit deeper before starting, Joe Scotto has some good videos on [how keyboard work](https://www.youtube.com/watch?v=7LyziNdFlew&list=PLBD2IS_t_iWZDMdG_ZF57x9Ebm3kxKqxF) and on [how kicad works](https://www.youtube.com/watch?v=8WXpGTIbxlQ&list=PLBD2IS_t_iWZDMdG_ZF57x9Ebm3kxKqxF&index=2)

This guide is made by @koeg. The source files for the project are in this [repository](https://github.com/mito-keyboard/mito-simplified).

## Installing Libraries

After you created the kicad project, we need to install some libraries. We will be installing the same OPL libraries as in the hackpad tutorial, here is the [link](https://hackpad.hackclub.com/guide#pcb_design) for that section.

Unlike in the hackpad tutorial, where we used the official seeed footprints, this time we need to install a custom footprint based on the official ones. Because the battery charging pins are on the bottom of the board, which we will be using to charge the battery, they are not accessible if we use the official footprints.

You can download it from [github](https://github.com/mito-keyboard/mito-simplified/blob/main/modified-XIAO-nRF52840-SMD.kicad_mod), move it into your KiCad project folder, and add it like the OPL library.

We also need to download the library for the switches, we will be using [marbastlib](https://github.com/ebastler/marbastlib), you can find the installation instructions in the repo

Also install [panelization.pretty](https://github.com/madworm/Panelization.pretty) for mousebites

## Schematic

Now we can start creating our schematic.

### Sheets

Because we are creating a split, we essentially want to have the same circuitry for both sides, but not the same layout. We can achieve this by using hierarchical sheets. This way the circuitry we make will be duplicated.

To create a hierarchical sheet, click on this icon on the right sidebar or press <kbd>S</kbd>

![image of sheets icon](https://cdn.hackclub.com/01a2b4a0-c9db-7abe-a3ea-aa64e473925b/efaa0a56ce293a919388c76a0a62ff41d1e1388d_screenshot_from_2025-09-18_17-05-12.webp)

Now draw a rectangle and left-click; a popup should appear:

![image of popup](https://cdn.hackclub.com/01a2b4a0-d48b-77d7-b30b-2081667026e1/3f98026538ad029f426aab7c6060405b8318c13b_image.webp)

Change the `Sheetname` to `left`, and the `Sheetfile` to `side.kicad_sch`, and click ok

Now create another sheet, set `Sheetfile` to `side.kicad_sch`, but the `Sheetname` to `right`.

Your root sheet should look something like this:

![image of root sheet](https://cdn.hackclub.com/01a2b4a0-ddc8-782a-a979-622f1ea3000e/232d7595f84c8177ca4b1d17ed85b5323bd76470_image.webp)

And your left sidebar something like this:

![image of left side bar](https://cdn.hackclub.com/01a2b4a0-e873-79b1-ad19-1ceba50faa71/9f867ffd0ee5d93b4bf2c06b2958c7e39a89a9f4_image.webp)


![image of left side bar](https://cdn.hackclub.com/01a2b4a0-e873-79b1-ad19-1ceba50faa71/9f867ffd0ee5d93b4bf2c06b2958c7e39a89a9f4_image.webp)

You can now double-click on one of the sheet rectangles in the root sheet or in the left sidebar. You can now place down a switch, for example, and navigate to the other sub/child sheet. You will notice that the switch that you placed down in the other sub-sheet is also in this sub-sheet.

![left sheet](https://cdn.hackclub.com/01a2b4a0-f192-7116-846a-cefe558a6e1f/af42ed0710e41f69f9a204e6d65187a265a18988_image.webp)
![right sheet](https://cdn.hackclub.com/01a2b4a0-fd36-77a9-a2e4-6533f7c508a8/063c21ddabb9d0133596868089eef84a38a7c34a_image.webp)

## Circuitry

Now finally we can start to design our keyboard!!!

Add the `XIAO-nRF52840-SMD` symbol:

![symbol add xiao](https://cdn.hackclub.com/01a2b4a1-0584-7022-9c3f-c68a69c565aa/9f32be16de764ec09f8353341732586cadcf3e31_image.webp)

a switch `SW_Push`:
![symbol add switch](https://cdn.hackclub.com/01a2b4a1-0f3f-79bd-ad0d-11b34d7ddd46/508824b27185819cc122c0095860bb55e2b5bc6a_image.webp)

and a diode `D` (you will see later why we need this):
![symbol add diode](https://cdn.hackclub.com/01a2b4a1-19a0-73e0-8e40-1780937ac20b/bfb718542115ac52a37f3bf214ca7d14b19877ea_image.webp)

### Keyboard Matrix

You may be wondering, why did we need to place down a diode???? You may also notice that the Xiao doesn't have enough pins for a full half of a split keyboard. In comes the humble keyboard matrix; with it we only have to connect one pin per column and one pin per row, drastically reducing the number of pins needed for a keyboard.

The matrix works by giving power to each column one at a time and checking which keys are pressed down in that row. The matrix will represent our final keyboard layout on our PCB, in this example if we have 4 rows and 5 columns, and one lonely thumb button in the 5th column and the 5th row, in our matrix in the schematic. We will have the same layout of switches on our PCB. We need diodes to prevent *ghosting*, whereby pressing down one key, the keyboard detects more than one keypress. If you want you can read into [keyboard matrixes here](https://docs.qmk.fm/how_a_matrix_works).

For now all you need to know is that every key has its own diode; this is like one unit:

![image of diode and button](https://cdn.hackclub.com/01a2b49f-1c7b-739b-ac29-88455b2076c3/33681c7410a242de5ab273f34b54981f62390f1e_image.webp)

You can now make a matrix out of these *units*; you have to connect the switches to the columns and the diodes to the rows. In this example, in one row I only have one button, which is for my thumb:

![image of complete keyboard matrix](https://cdn.hackclub.com/01a2b4a1-242c-7dbd-87a2-5e9d18293bd5/8c6b3592f3e6753ceb8ae607c27ebd0e00642e0b_image.webp)

You may notice that there are *labels*, like `COL0`, `COL1`, etc., and `ROW0` and `ROW1`. These are labels. You can place these using the <kbd>L</kbd> shortcut or from the right sidebar. We can use labels to clean up our schematic. Instead of routing from our Xiao to the column, we just place a label with the same name at the column and one at the Xiao's pin:

![image of label underlined](https://cdn.hackclub.com/01a2b4a1-2f3c-7ba5-b78d-df31158887dd/a90b3c58bd5df7542c97ac9a3628a8a4d1532f31_screenshot_from_2025-09-19_19-02-35.webp)

### Battery

Adding a battery is really easy because the Xiao already has battery management built in. We need to add two pads where the battery can be connected to the PCB. In this case I used two test points, one for the negative side of the battery (aka ground) and one for the live side (aka vbat):
![battery test points](https://cdn.hackclub.com/01a2b4a1-3894-71a5-96e4-2232ad8d31ec/8e1525612dd7caaf1f778b6a265cf52f8bf205cf_image.webp) 

And then connect the pin `VBAT` to the `BAT` pin of the xiao
![xiao with VBAT connected](https://cdn.hackclub.com/01a2b4a1-44a0-713c-b2e6-5ce75aeef89f/036a2fd978cb7d53da835fcdc22340f0d6523826_image.webp)

#### Sensing the battery voltage

This is an optional feature that lets you see from your computer how much juice is left in your keyboards.

We can achieve this by using a voltage divider, basically two resistors that divide the battery voltage by an amount, so we can measure it with our Xiao. It looks like this. Make sure to use these values for the resistors:

![voltage divider](https://cdn.hackclub.com/01a2b4a1-4f11-7156-91b1-840edab7e0fc/87baf956562da1c00fbacef4ac0aca21ecf18782_image.webp)

And then add the corresponding label (`BT_PIN` in our case) to the Xiao; make sure that it is an analog pin (has A* at the end):

![xiao with battery sense](https://cdn.hackclub.com/01a2b4a1-596c-7f5e-9039-af54398fd213/68369d14d01bcd017b65245544f49e787819f39e_image.webp)

### Mounting points

In one of the hierarchical sheets, add 4-6 mounting points. I recommend you use M2-M3 screws.

### Mousebites

You should add three mounting points to the root sheet; we will assign mousebite footprints to these later on

![mounting symbols](https://cdn.hackclub.com/01a2b4a1-6257-7295-b5b1-0fe766182e91/5b231b23c9059899a5ae47f747ec0d6b5d030035_image.webp)

## Footprints

You're done with your schematic!!! 

Here is how mine looks:
![image of author's schematic](https://cdn.hackclub.com/01a2b4a1-6aaf-7931-b3d6-bb519273d10e/ee8f02e3d22dab1d87f76df884054d016a0411cf_image.webp)

Now it's time to assign some footprints! First, open the footprint assigner tool.

For the Xiao, assign the custom footprint that you downloaded earlier; its name should be `modified-XIAO-nRF52840-SMD`

For the buttons I used chalk hotswap sockets from `marbastlib`, but you can use any other keyswitch.

For the diodes I used `1N5819` which are SMD, so it's a bit harder to solder, but I recommend them if you want a compact design. If you go for THT diodes, don't place them next to the switches but rather somewhere else on the PCB. The footprint for this is `Diode_SMD:D_SOD-123`

For the resistors, I recommend `Resistor_SMD:R_0805_2012Metric`, but you can use any other package.

For the mousebites/breakoffs, assign the `panelization:mouse-bite-5mm-slot` footprints from the library that we downloaded earlier

For the testpoints/battery pads, I used `TestPoint:TestPoint_Pad_D2.0mm`, but you can use larger.
## PCB

This part is basically the same as hackpad, so layout, then routing, except for the mousebites. So in this section I will give some tips for laying out a split keyboard

Here is my final pcb:
![pcb](https://cdn.hackclub.com/01a2b4a1-7451-743a-8888-720897170bf7/ac8bc9cfffae5f68557d8226a8db07c000685a9e_image.webp)

### If the two halves are symmetrical

then you should make the edge.cuts for one half, select all the edge.cuts, right click, and `flip horizontal`, and now you have two symmetrical edge.cuts

### Mousebites layout

You should find two flat sides of your two PCBs, place the mousebites there, and edit the edge cuts so it matches the mousebites footprint template:

![flat side with mousebites](https://cdn.hackclub.com/01a2b4a1-7d0a-703a-85fc-0a709512d49d/23e81cdffe61fe6fedf424bdde600486798ad084_image.webp)

## Firmware

You will have to use the [ZMK](https://zmk.dev/docs) firmware, ZMK has excellent documentation and tutorials, and it explains it better then I could. It has a learning curve, but there is no getting around that

[Back to Starter Projects](https://blueprint.hackclub.com/starter-projects)
