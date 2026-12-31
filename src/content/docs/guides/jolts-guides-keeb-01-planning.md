---
title: "Mechanical Keyboard: Plan your keyboard"
description: Choose your keyboard layout, switches and features before you start the PCB.
build_next: [jolts-guides-keeb-02-kicad-setup]
topics: ["Hardware"]
category: "Keyboards and macropads"
order: 1
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/01-planning.mdx
license: none
changed: improved
---

This series uses the original [Raspberry Pi Pico](https://www.raspberrypi.com/products/raspberry-pi-pico/) (RP2040) as its controller.

The point of this step is for you to have a vision of what you want to
make, so you can easily execute on your idea. The series takes you from
this plan through the schematic and PCB design to the files a factory
needs to make your board.

### Sketch your layout

- Sketch up what the layout of the switches should be, where the
  Raspberry Pi Pico should go, etc. This could be on paper or in a 3D
  modeling software.
- Make it a weird shape, or add a cool feature, or silkscreen! The point
  is that you know what you want to make, and you can change this along
  the way.

## Know your parts

Before you start placing components in KiCad, it helps to know what
everything actually is and how it fits together physically.

### Switches

Switches are the mechanical components under each key, the part you
actually press. When you press a key, the switch closes an electrical
circuit that the Pico detects.

There are three main types:

- **Linear**: smooth and consistent from top to bottom, no bump or click.
  Popular for gaming.
- **Tactile**: a subtle bump partway through the press gives you feedback
  that the key registered. Quiet but noticeable.
- **Clicky**: has both a tactile bump and an audible click. Satisfying,
  but loud.

This project uses **MX-style switches**, which is the most common
standard. Check that your keycaps have MX stems and that your plate cutouts
match the switches you choose.

### Keycaps

Keycaps are the plastic caps that sit on top of each switch, the part
your fingers touch. They pull off and snap back on, so they're easy to
swap.

Keycaps come in many profiles (the shape and height), but for this
project **DSA keycaps** are a good choice because every key is the same
height. You can move them between rows. Check that your set includes
the widths your layout needs.

### Stabilizers

Wider keys (2u and above, like spacebar, backspace, left shift, and
enter) would wobble if held only by their switch. **Stabilizers** are
mechanical brackets that clip onto the PCB and keep both ends of the key
moving evenly.

You only need stabilizers for keys that are **2u or wider**. Anything
smaller uses just the switch.

### The Raspberry Pi Pico

The **Pico** is the microcontroller, the "brain" of the keyboard. It
reads the switch matrix, figures out which key was pressed, and sends
that keypress to your computer over USB.

For this build, mount the Pico using two rows of through-hole pin headers. Its **micro-USB**
port will hang off the edge of the board slightly so you can plug a cable
in. Get a micro-USB cable that carries data, not a charge-only one.

It has **26 GPIO pins** you can use, which is why we use a matrix: the
switches are wired in rows and columns, and each row and each column
takes one pin. A 60% keyboard has far more keys than available pins.

### Diodes (1N4148)

Each switch has a **1N4148 diode** wired in series with it. Diodes only
let current flow one way, which prevents "ghosting", a problem where
pressing multiple keys at once confuses the matrix and registers phantom
keypresses.

These are through-hole components (legs go through the PCB) and are
straightforward to solder.

### Shopping list

This is what a 60% keyboard with 61 keys needs. If your layout has more or fewer keys, change the number of switches, keycaps and diodes. The prices are rough, so check them before you order.

| Part | How many | About | Good to know |
|---|---|---|---|
| Raspberry Pi Pico | 1 | $4 | The brain of the keyboard. Get two 20-pin headers too, if yours comes without them |
| MX-style switches | 61 | $20 | Linear, tactile or clicky |
| DSA keycaps | 61 | $15 | Every row has the same height |
| [1N4148 diodes](https://www.lcsc.com/product-detail/C14516.html) | 61 | $2 | One per switch |
| PCB stabilizers | 5 | $3 | For keys that are 2u or wider. A standard 61-key layout has five: backspace, enter, both shifts and spacebar |
| Micro-USB cable | 1 | $3 | It has to carry data, not only power |
| Your PCB | 1 | $10 | From a PCB factory, with shipping |
| 3D printed case | 1 | $5 | Printed at home or by a service |

You also need a soldering iron and solder. Solder in a room with fresh air, and put the iron back in its stand every time you let go of it.

### Optional add-ons

If you want to go further, these parts can be added to your PCB:

| Part | What it does |
|---|---|
| **RGB LEDs** (SK6812 MINI-E) | Individually addressable color lighting under each key |
| **Rotary encoder** (EC11) | A dial you can turn, useful for volume, scrolling, etc. |
| **OLED screen** | A small display showing things like current layer or a logo |
| **Buzzer** | Audio feedback on keypresses |

These are all optional. You can keep it simple and just build a clean
typing keyboard.

## Before you move on

Write these down. You will need them in the later parts:

- How many keys you have.
- The width of each key that is not 1u (1u is the width of an ordinary
  letter key). Common examples are 1.5u Tab, 2.25u left Shift and 6.25u
  spacebar. These decide which footprints you pick in part 4.
- A rough grid of rows and columns. The number of rows plus the number of
  columns must be 26 or fewer. Subtract any GPIOs you need for extras
  from that budget.

[Keyboard Layout Editor](https://www.keyboard-layout-editor.com/) is a
handy free tool for drawing a layout and seeing the key widths.
