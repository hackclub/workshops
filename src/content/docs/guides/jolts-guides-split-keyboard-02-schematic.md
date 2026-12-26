---
title: "Wireless Split Keyboard: Schematic and matrix"
description: Draw the key matrix and both halves of a wireless split keyboard in KiCad.
topics: [Hardware, CAD]
difficulty: intermediate
time: "2 hours"
source: https://github.com/hackclub/jolts/blob/main/content/guides/split-keyboard/02-schematic.mdx
license: "No license in the source repo"
---

Now we can start creating our schematic.

## Hierarchical sheets

Because we are creating a split, we essentially want to have the same
circuitry for both sides, but not the same layout. We can achieve this
by using hierarchical sheets. This way the circuitry we make will be
duplicated.

### Create the left sheet

- To create a hierarchical sheet, click on this icon on the right
  sidebar or press <kbd>S</kbd>

  ![Sheets icon](https://cdn.hackclub.com/01a2b489-72ae-7f18-a1d5-71d00da98417/efaa0a56ce293a919388c76a0a62ff41d1e1388d_screenshot_from_2025-09-18_17-05-12.webp)

- Now draw a rectangle and left-click; a popup should appear:

  ![Sheet popup](https://cdn.hackclub.com/01a2b48f-2a88-74a3-a799-1f9d35d0b4c5/3f98026538ad029f426aab7c6060405b8318c13b_image.webp)

- Change the `Sheetname` to `left`, and the `Sheetfile` to
  `side.kicad_sch`, and click ok.

### Create the right sheet

- Now create another sheet, set `Sheetfile` to `side.kicad_sch`, but
  the `Sheetname` to `right`.

  ![Root sheet](https://cdn.hackclub.com/01a2b48f-76e4-7eda-adc8-b5faa2f953fd/232d7595f84c8177ca4b1d17ed85b5323bd76470_image.webp)

- And your left sidebar something like this:

  ![Left sidebar](https://cdn.hackclub.com/01a2b48f-c67c-7844-8aa9-79caace92fb3/9f867ffd0ee5d93b4bf2c06b2958c7e39a89a9f4_image.webp)

You can now double-click on one of the sheet rectangles in the root
sheet or in the left sidebar. You can now place down a switch, for
example, and navigate to the other sub/child sheet. You will notice that
the switch that you placed down in the other sub-sheet is also in this
sub-sheet.

![Left child sheet](https://cdn.hackclub.com/01a2b48f-d60f-7599-9c0d-8be550e747b4/af42ed0710e41f69f9a204e6d65187a265a18988_image.webp)
![Right child sheet](https://cdn.hackclub.com/01a2b491-d1e0-7fe1-9f26-7aa02e508476/063c21ddabb9d0133596868089eef84a38a7c34a_image.webp)

## Circuitry

Now finally we can start to design our keyboard!!!

### Add the XIAO

- Add the `XIAO-nRF52840-SMD` symbol:

  ![XIAO symbol](https://cdn.hackclub.com/01a2b491-e1dd-7d89-8d1a-5d35725c2489/9f32be16de764ec09f8353341732586cadcf3e31_image.webp)

### Add a switch and diode

- Add a switch `SW_Push`:

  ![Switch symbol](https://cdn.hackclub.com/01a2b492-ab7b-7361-99ce-4bbab44b0959/508824b27185819cc122c0095860bb55e2b5bc6a_image.webp)

- And a diode `D` (you will see later why we need this):

  ![Diode symbol](https://cdn.hackclub.com/01a2b492-b621-7391-be74-f9c610afc3df/bfb718542115ac52a37f3bf214ca7d14b19877ea_image.webp)

## Keyboard matrix

You may be wondering, why did we need to place down a diode???? You may
also notice that the Xiao doesn't have enough pins for a full half of a
split keyboard. In comes the humble keyboard matrix; with it we only
have to connect one pin per column and one pin per row, drastically
reducing the number of pins needed for a keyboard.

The matrix works by giving power to each column one at a time and
checking which keys are pressed down in that row. The matrix will
represent our final keyboard layout on our PCB, in this example if we
have 4 rows and 5 columns, and one lonely thumb button in the 5th column
and the 5th row, in our matrix in the schematic. We will have the same
layout of switches on our PCB. We need diodes to prevent *ghosting*,
whereby pressing down one key, the keyboard detects more than one
keypress. If you want you can read into
[keyboard matrixes here](https://docs.qmk.fm/how_a_matrix_works).

For now all you need to know is that every key has its own diode; this
is like one unit:

![Diode + button unit](https://cdn.hackclub.com/01a2b494-ac56-71f0-9591-4bd27538217a/33681c7410a242de5ab273f34b54981f62390f1e_image.webp)

### Build the matrix

- You can now make a matrix out of these *units*; you have to connect
  the switches to the columns and the diodes to the rows. In this
  example, in one row I only have one button, which is for my thumb:

  ![Complete matrix](https://cdn.hackclub.com/01a2b494-bde3-702c-b8df-e963f62d14c7/8c6b3592f3e6753ceb8ae607c27ebd0e00642e0b_image.webp)

### Add labels for rows and columns

- You may notice that there are *labels*, like `COL0`, `COL1`, etc.,
  and `ROW0` and `ROW1`. These are labels. You can place these using
  the <kbd>L</kbd> shortcut or from the right sidebar. We can use
  labels to clean up our schematic. Instead of routing from our Xiao to
  the column, we just place a label with the same name at the column
  and one at the Xiao's pin:

  ![Label underlined](https://cdn.hackclub.com/01a2b494-c99b-7f33-8a94-31af6ce5fc83/a90b3c58bd5df7542c97ac9a3628a8a4d1532f31_screenshot_from_2025-09-19_19-02-35.webp)

## Battery

Adding a battery is really easy because the Xiao already has battery
management built in. We need to add two pads where the battery can be
connected to the PCB.

### Add test points and VBAT

- In this case I used two test points, one for the negative side of the
  battery (aka ground) and one for the live side (aka vbat):

  ![Battery test points](https://cdn.hackclub.com/01a2b494-d392-7a3e-bfcf-421fa360b2a8/8e1525612dd7caaf1f778b6a265cf52f8bf205cf_image.webp)

- And then connect the pin `VBAT` to the `BAT` pin of the Xiao:

  ![VBAT connected](https://cdn.hackclub.com/01a2b494-df7a-7ef1-a2e3-fb5e2b5b56a5/036a2fd978cb7d53da835fcdc22340f0d6523826_image.webp)

### Sensing the battery voltage

This is an optional feature that lets you see from your computer how
much juice is left in your keyboards.

### Add a voltage divider

- We can achieve this by using a
  voltage divider, basically
  two resistors that divide the battery voltage by an amount, so we can
  measure it with our Xiao. It looks like this. Make sure to use these
  values for the resistors:

  ![Voltage divider](https://cdn.hackclub.com/01a2b494-ea94-7632-9dda-8e9d74f13829/87baf956562da1c00fbacef4ac0aca21ecf18782_image.webp)

- And then add the corresponding label (`BT_PIN` in our case) to the
  Xiao; make sure that it is an analog pin (has A* at the end):

  ![Battery sense on XIAO](https://cdn.hackclub.com/01a2b494-f49c-717f-a7a2-0c63e9ddaccc/68369d14d01bcd017b65245544f49e787819f39e_image.webp)

## Mounting points

### Add mounting holes

- In one of the hierarchical sheets, add 4-6 mounting points. I
  recommend you use M2-M3 screws.

## Mousebites

### Add three mousebite mounts to the root sheet

- You should add three mounting points to the root sheet; we will
  assign mousebite footprints to these later on

  ![Mounting symbols](https://cdn.hackclub.com/01a2b494-ff84-7079-af67-3bc61f7c27ab/5b231b23c9059899a5ae47f747ec0d6b5d030035_image.webp)

:::tip[Checkpoint]
You're done with your schematic!!!

Here is how mine looks:

![Author's schematic](https://cdn.hackclub.com/01a2b495-0c66-7a29-ad09-de1e9f7121e3/ee8f02e3d22dab1d87f76df884054d016a0411cf_image.webp)
:::
