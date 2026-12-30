---
title: "Mechanical Keyboard: Schematic"
description: Draw the key matrix and microcontroller connections in your keyboard schematic.
build_next: [jolts-guides-keeb-04-footprints]
topics: ["Hardware"]
category: "Keyboards and macropads"
order: 3
difficulty: intermediate
time: "2 hours"
source: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/03-schematic.mdx
license: none
changed: improved
---

This series uses a Raspberry Pi Pico (RP2040) as its controller.

The schematic is where you define all the electrical connections. Think
of it as the wiring diagram before you worry about physical placement.

### Open the schematic editor

- From the KiCad project window, click the **Schematic Editor** button
  (the icon that looks like a circuit diagram), or double-click your
  `.kicad_sch` file.

## Adding symbols

### Bring in the core parts

- Press **A** (or go to **Place → Add Symbol**) to open the symbol
  chooser.
- In the search bar, type the part you want:
  - `RaspberryPi_Pico` for the Pico microcontroller
  - `SW_Push` for a key switch
  - `MX_stab` for a stabilizer (from marbastlib)
  - `1N4148` for a diode
- Select the symbol and click **OK**. It will attach to your cursor.
  Click to place it on the schematic.
- Press **Escape** when you're done placing.

  ![Core parts placed](https://cdn.hackclub.com/019d5a05-bb5a-78df-9991-555673b3b395/image.png)

## Understanding the keyboard matrix

A full 60% keyboard has around 61 keys, but the Pico only has 26 GPIO
pins you can use, which is not enough for one wire per switch. The solution is a
**keyboard matrix**.

In a matrix, switches are arranged in rows and columns. You only need
one pin per row and one pin per column. A 6-row × 11-column matrix can
handle 66 keys using just 17 pins.

To make the matrix work correctly, each switch needs a **diode** wired
in series with it. Without diodes, pressing multiple keys at once causes
"ghosting", phantom keypresses that shouldn't be there.

For a deeper explanation of how matrices work, see
[this guide](https://www.dribin.org/dave/keyboard/one_html/).

## Wiring a switch-diode unit

### Wire one key

- Each key is a pair: one switch and one diode. Wire them like this:
- Place a `SW_Push` symbol and a `1N4148` diode next to each other.
- Turn the diode (press **R**) so the flat side of its triangle faces the
  switch and the **bar** faces away. The bar end is the cathode.
- Connect the diode's triangle end (the anode) to one pin of the switch
  using the **Wire** tool (press **W**).
- The diode's bar end (the cathode) connects to the row line. The other
  switch pin connects to the column line.

  ![Switch + diode unit](https://cdn.hackclub.com/01a2b49f-1c7b-739b-ac29-88455b2076c3/33681c7410a242de5ab273f34b54981f62390f1e_image.webp)

The direction matters, because a diode only lets current through one way.
This arrangement (column, then switch, then diode, then row, with the bar
towards the row) is what keyboard firmware calls **COL2ROW**. Every key
must face the same way. A backwards diode gives a key that does nothing.

### Replicate for every key

- Replicate the switch-diode unit for every key in your layout. Arrange
  them to match the physical layout of your keyboard from your sketch,
  with rows going left to right and columns going top to bottom.
- Press **W** to join the cathodes along each row. Join the free switch
  pins down each column. Keep the wire between each switch and its diode
  private to that key. A crossing between a row and a column must have
  **no junction dot**.

  ![Layout replicated](https://cdn.hackclub.com/019d5a20-1615-7758-a98a-e6e13774825d/image.png)

  ![Layout continued](https://cdn.hackclub.com/019d5a20-13c5-794d-891f-65e7dc9524c6/image.png)

## Using net labels

Instead of drawing a wire all the way from each row/column to the Pico
(which would make the schematic unreadable), use **Net Labels**:

### Label rows and columns

- Press **L** (or go to **Place → Net Label**) to add a label.
- Name your rows `ROW0`, `ROW1`, `ROW2`, etc. and your columns `COL0`,
  `COL1`, etc.
- Attach matching labels to the corresponding pins on the Pico.

You can use any of the pins `GPIO0` to `GPIO22` and `GPIO26` to `GPIO28`.
For example, on a 6 × 11 matrix connect `ROW0` through `ROW5` to `GPIO0`
through `GPIO5` and `COL0` through `COL10` to `GPIO6` through `GPIO16`
in order. Count GPIO labels, not the physical pin numbers. Use only as
many as your layout needs, and write the list down, because the firmware
has to be told which pin is which.

The Pico also needs ground. Press **P**, choose `GND` and connect it to
the Pico's `GND` pin, so your board has a `GND` net for the ground fill
in part 5. Press **Q** and click each pin you are not using to mark it
with a no-connect flag. (The picture flags the `GND` pin too. Use the
`GND` symbol there instead.)

KiCad treats any two wires with the same label as electrically
connected, even if they aren't physically drawn touching. The small
green dots you see are junctions that confirm two wires are connected.
If wires cross without a dot, they are not connected.

![Net labels attached](https://cdn.hackclub.com/019d5a2f-7776-72b7-b1be-2a70b4d8385e/image.png)

## Adding stabilizers

Stabilizers need to be placed in the schematic too so they get
footprints on the PCB.

Only add a stabilizer for each key that is **2u or wider** (spacebar,
backspace, left shift, enter). For a standard 60% layout, that's
usually 3-4 stabilizers.

### Place MX_stab symbols

- Press **A** and search for `MX_stab`.
- Place one for each wide key in your layout.

  ![Stabilizers placed](https://cdn.hackclub.com/019d5a37-3a12-7eb0-a1f1-432d97299137/image.png)

## Adding mounting holes

If you're building a tray-mount case, add mounting holes to your
schematic so they appear on the PCB.

### Add 4-6 mounting holes

- Press **A** and search for `MountingHole`.
- Place 4-6 holes around the edges and corners of where your board will
  be.
- There are several mount styles, and each one changes the typing feel
  of the finished keyboard:

  ![Mount styles](https://cdn.hackclub.com/019d5a3e-353c-7eb9-ad7a-745c287e6495/image.png)

## Annotate

Before you can move to the PCB layout, every component needs a unique
reference designator (like `SW1`, `D1`, `U1`). This is called
annotation.

### Auto-annotate

- Go to **Tools → Annotate Schematic**.
- Leave the default settings and click **Annotate**.
- KiCad will automatically number all your components.

  ![Annotation dialog](https://cdn.hackclub.com/019d5a64-00ca-7a8b-a6c2-54472a8aec7f/image.png)
  ![Annotated schematic](https://cdn.hackclub.com/019d5a64-0303-73ac-9eae-925b731c66ff/image.png)

## Check the schematic

- Go to **Inspect → Electrical Rules Checker** and click **Run ERC**.
- Fix anything about unconnected pins or labels. A label that is spelled
  differently at its two ends (`COL1` and `Col1`) connects nothing. If it
  reports an undriven power pin, trace its supply before going on. The
  Pico in this switch-only circuit gets power from its own USB connector.
- Count your switches and diodes. There should be one diode for every
  switch, all with the bar towards the row. Hover over `ROW0` and press
  the backtick key (`` ` ``) to highlight the net. Only the matching Pico
  pin and that row’s diode cathodes should light up. Check each row and
  column the same way.
- Save with **Ctrl+S**.
