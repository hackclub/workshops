---
title: "Mechanical Keyboard: PCB layout"
description: Lay out the keyboard switches and route the key matrix traces on your PCB.
topics: ["Hardware"]
category: "Keyboards and macropads"
order: 5
difficulty: intermediate
time: "3 hours"
source: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/05-pcb.mdx
license: none
changed: improved
---

This series uses a Raspberry Pi Pico (RP2040) as its controller.

Now you move from the logical schematic to the physical board. Go back
to the KiCad project window and open the **PCB Editor**.

### Import from the schematic

- In the PCB Editor, go to **Tools → Update PCB from Schematic** (or
  press **F8**).
- Click **Update PCB**. Close the dialog and click to place the
  group of footprints attached to your cursor.
- It will look messy at first. That's normal.

  ![Imported pile](https://cdn.hackclub.com/019d5a51-fc10-78d8-a0c8-679a562127c9/image.png)

## Board outline

### Draw the outline on Edge.Cuts

- Before placing components, draw the outer edge of your PCB on the
  `Edge.Cuts` layer.
- In the right panel, select the `Edge.Cuts` layer.
- Use the **Draw Rectangle** tool (or **Draw Line** for custom shapes)
  to draw the outline of your board.
- Allow room for the entire key layout, the Pico, the mounting holes
  and the USB plug. Check that the outline forms one closed loop.

## Placing components

### Set up a grid for the keys

MX keys are spaced on a **19.05 mm** unit: two 1u keys next to each other
have their centers 19.05 mm apart. For keys of other widths, the distance
between centers is half of the two widths added together, times 19.05.
For a 1.5u key next to a 1u key that is 1.25 × 19.05 = 23.81 mm.

All of those distances are multiples of **2.38125 mm** (an eighth of a
unit) for keys sized in quarter units, so make that your grid:

- Right-click the grid button on the left toolbar and choose
  **Edit Grids**.
- Add a grid of `2.38125` mm and select it.

Now one grid step is an eighth of a unit. Check the distance between
switch centers as you go. Snapping alone won’t prevent overlapping keys.

### Place the Pico first, then switches

- Start by placing the Pico, then build out from there.
- Click and drag components into position, or press **M** to move the one
  under the cursor. Use **R** to rotate.
- Place the **Pico** at one edge of the board so its micro-USB port hangs
  slightly off the PCB. This makes it easier to plug in a cable.
- Place **switches** according to your layout, one row at a time. Count
  grid steps: 1u to 1u is 8 steps.
- Place each **stabilizer** at exactly the same position as the switch of
  its wide key, so their centers coincide.
- Place **diodes** near their switches, typically just below or above
  each one. Put them all the same way round, which makes a backwards one
  easy to spot when soldering.
- Keep parts and mounting holes inside the board outline.

  ![Components placed](https://cdn.hackclub.com/019d5a57-81bc-7464-b614-c262c1343e1c/image.png)

### Renumber by position (optional)

- Happy with the numbers from your schematic? Skip this step.
- Otherwise, use **Tools → Geographical Reannotate** to renumber the
  footprints in board order. Check the proposed changes and apply them.
- Use **Tools → Update Schematic from PCB** and select **Reference
  designators** to bring the new numbers back to the schematic.
  Leave re-linking by reference turned off. Check that the same key has
  the same number in both editors, then save both files.

  ![Geographical reannotate](https://cdn.hackclub.com/019d5a64-04f1-7779-ac1d-7bf698897aff/image.png)

:::tip[Checkpoint]
Your PCB should look something like this after everything is laid out:

![Everything laid out](https://cdn.hackclub.com/019d5a6c-46d4-70c7-98e4-12d7ad983377/image.png)
:::

## Routing traces

Routing is the process of drawing the copper traces (wires) that connect
all the pads together. The thin "ratsnest" lines show you which pads
still need to be connected.

### Route the matrix

- Press **X** to activate the Route Track tool.
- Click a pad to start a trace, then click the destination pad to
  complete the connection.
- Use the `F.Cu` layer (front copper) for traces going in one direction
  and `B.Cu` (back copper) for the other direction. This keeps things
  organized and avoids most crossings.
- Press **V** while routing to add a via (a small plated hole that joins
  the two layers) and carry on along the other side.

A good order is:

1. Each switch to its own diode. These are short and all alike.
2. The columns: join the free switch pins from the top of each column to
   the bottom, all on one layer.
3. The rows: join the free diode pins (the bar end) along each row, all on
   the other layer.
4. One end of every row and column to its Pico pin.

A ratsnest line that is still showing is a connection you have not made.

:::caution[Routing tips]
- Leave space for the traces that run back to the Pico.
- Keep traces as short and direct as possible.
- Avoid sharp 90-degree corners. Use 45-degree angles instead.
:::

![Full wiring](https://cdn.hackclub.com/019e944d-5ec4-74ca-b0cd-c3b093f3af74/Full%20wiring.png)
![Pico routing](https://cdn.hackclub.com/019e944d-7bd5-7bfc-827b-b783aeb97c14/Pico%20Routing.png)
![General routing](https://cdn.hackclub.com/019e944d-6f14-7b74-a063-b46dbcdcb443/General%20Red%20Routing.png)

The micro-USB port of the Pico should hang off the PCB edge slightly so a
cable can plug in:

![USB overhang](https://cdn.hackclub.com/019d6389-830e-7423-b611-df54d0ae55e3/paste-1775491449889.png)

## Ground fill (optional)

A ground fill connects available copper to the `GND` net. It's optional but good practice.

### Add a filled zone on both layers

- Go to **Place → Draw Filled Zones** (**Ctrl+Shift+Z**) and click where
  the first corner should be.
- In the dialog, tick both `F.Cu` and `B.Cu`, set the net to `GND` and
  click **OK**.
- Draw a rectangle covering your entire board outline, and double-click to
  finish it.
- Press **B** to fill all zones.

Do not use **Add Rule Area** for this: a rule area keeps copper out
instead of filling it in.

:::tip[Checkpoint]
The finished board should look something like this:

![Finished board](https://cdn.hackclub.com/019d638a-2280-7df0-8a56-f0db0d094496/paste-1775491491043.png)
:::

## 3D preview

You can attach 3D models to footprints to visualize what your board will
look like. Many footprints already include a model. For others (like
the Pico), download a STEP file from GrabCAD and link it in the
footprint properties.

To view your board in 3D, press **Alt+3** or go to **View → 3D Viewer**.

![3D preview](https://cdn.hackclub.com/019d639b-9fe6-7c10-92d5-241a3d449c47/paste-1775492637208.png)

## DRC

### Run the design rule check

- Before exporting, run a DRC to catch any mistakes:
- Go to **Inspect → Design Rules Checker**.
- Click **Run DRC**.
- Review any errors. Common ones are unconnected pads (ratsnest lines
  you missed) or traces that are too close together.
- Fix all errors before exporting.

## Exporting gerbers

Now that the PCB is finished, it's time to get it fabricated. Gerber
files are the production files you send to a PCB manufacturer.

### Export fabrication outputs

- Save your PCB, then go to
  **File → Fabrication Outputs → Gerbers (.gbr)**. Choose an empty
  output folder so that you don’t mix different revisions.
- If you want a known-good starting point, here are the exact settings
  to use.

**Include these layers:**

`F.Cu`, `B.Cu`, `F.Silkscreen`, `B.Silkscreen`,
`F.Mask`, `B.Mask`, `Edge.Cuts`

**General options:**

| Option | Setting |
|---|---|
| Plot drawing sheet | off |
| Subtract soldermask from silkscreen | off |
| Indicate DNP on fabrication layers | on, set to **Cross-out** |
| Sketch pads on fabrication layers | off |
| Check zone fills before plotting | on |
| Drill marks | None |
| Scaling | 1:1 |
| Plot mode | Filled |

**Gerber options:**

| Option | Setting |
|---|---|
| Use Protel filename extensions | off |
| Generate Gerber job file | on |
| Use extended X2 format (recommended) | on |
| Include netlist attributes | on |
| Disable aperture macros | off |
| Coordinate format | 4.6, unit mm |

### Plot and zip

- Once your settings match, click **Plot** to generate the Gerbers.
- Then click **Generate Drill Files** and click **Generate Drill File**
  to export the Excellon `.drl` files into the same folder. Include
  both plated and non-plated holes.
- Finally, zip the entire output folder. That zip is what you send to
  the manufacturer. Keep it with your KiCad project files.

## Check the files

- Open **Gerber Viewer** from the KiCad project window and load the
  plotted files and all the drill files. Check that the outline is closed and
  every hole is there.
- Zoom in on the Pico, one switch and a mounting hole. The drills should
  line up with the footprints. Check the USB opening and key spacing
  against a [full-size print](/guides/hardware-codex-design-tips/#try-it-on-paper).
  Once those checks pass, your zip is ready for a board maker.

## Firmware

Your board needs firmware before the computer will see any key presses.
We'll use [KMK](https://github.com/KMKfw/kmk_firmware), which you write
in Python. You can do this part once your board has arrived and
everything is soldered.

### Put KMK on the Pico

1. Hold the **BOOTSEL** button on the Pico, plug it in, then let go. A
   drive called `RPI-RP2` appears.
2. Download [CircuitPython for the Pico](https://circuitpython.org/board/raspberry_pi_pico/)
   and drag the `.uf2` file onto that drive. It restarts as `CIRCUITPY`.
3. [Download KMK](https://github.com/KMKfw/kmk_firmware/archive/refs/heads/main.zip),
   unzip it, and copy the `kmk` folder and `boot.py` onto `CIRCUITPY`.

### Test every key

Save this as `code.py` on `CIRCUITPY`. Change the pins to the list you
wrote down in part 3. These are the ones from the 6 × 11 example:

```python
import board

from kmk.keys import KC
from kmk.kmk_keyboard import KMKKeyboard
from kmk.scanners import DiodeOrientation

keyboard = KMKKeyboard()

# ROW0 to ROW5
keyboard.row_pins = (
    board.GP0, board.GP1, board.GP2, board.GP3, board.GP4, board.GP5,
)
# COL0 to COL10
keyboard.col_pins = (
    board.GP6, board.GP7, board.GP8, board.GP9, board.GP10, board.GP11,
    board.GP12, board.GP13, board.GP14, board.GP15, board.GP16,
)
# the bar of every diode points towards its row
keyboard.diode_orientation = DiodeOrientation.COL2ROW

# for the test, every key types an x
keyboard.keymap = [
    [KC.X] * (len(keyboard.row_pins) * len(keyboard.col_pins)),
]

if __name__ == '__main__':
    keyboard.go()
```

Open a text editor and press every key once. Each one should type a
single `x`. If one key is dead, look at its solder joints and its diode.
If a whole row or column is dead, check that pin.

### Give the keys their letters

Now replace the `keyboard.keymap` part. It's one long list: first all
keys of `ROW0` from left to right, then `ROW1`, and so on. Where your
layout has no key, write `KC.NO`. The start could look like this:

```python
keyboard.keymap = [
    [
        # ROW0
        KC.ESC, KC.N1, KC.N2, KC.N3, KC.N4, KC.N5, KC.N6, KC.N7, KC.N8, KC.N9, KC.N0,
        # ROW1
        KC.TAB, KC.Q, KC.W, KC.E, KC.R, KC.T, KC.Y, KC.U, KC.I, KC.O, KC.P,
        # ...and the rest of your rows
    ],
]
```

The [list of keycodes](https://github.com/KMKfw/kmk_firmware/blob/main/docs/en/keycodes.md)
has every key, and [layers](https://github.com/KMKfw/kmk_firmware/blob/main/docs/en/layers.md)
let one key do two things.

## Next: the case

Your board is done. In the last part, you [design a case](/guides/jolts-guides-keeb-06-case/) that fits around it.
