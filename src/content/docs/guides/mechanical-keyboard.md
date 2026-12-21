---
title: "Design a mechanical keyboard"
description: "Plan and build a mechanical keyboard, from layout and schematic through PCB and case design."
type: guide
source: "https://github.com/hackclub/jolts/blob/main/content/guides/keeb/index.mdx"
license: none
topics: [Hardware, CAD]
tags: ["raspberry pi pico", "qmk"]
category: "Keyboards and macropads"
order: 0
difficulty: advanced
time: "12-16 hours"
build_next: [jolts-guides-keeb-01-planning]
---

A fully functional mechanical keyboard - custom PCB, custom case, custom firmware - from scratch. If you can hold a soldering iron, you can do this. The guide covers everything from schematic to typing.

This build uses a Raspberry Pi Pico (RP2040). The verified Jolts tutorial is available as six ordered build steps:

1. [Plan the keyboard layout and parts](/guides/jolts-guides-keeb-01-planning/)
2. [Set up KiCad](/guides/jolts-guides-keeb-02-kicad-setup/)
3. [Draw the schematic](/guides/jolts-guides-keeb-03-schematic/)
4. [Assign footprints](/guides/jolts-guides-keeb-04-footprints/)
5. [Lay out and route the PCB](/guides/jolts-guides-keeb-05-pcb/)
6. [Design the case](/guides/jolts-guides-keeb-06-case/)

For firmware, continue with [QMK on a keyboard](/guides/qmk-on-a-keyboard/).

We suggest a **60% or 65% layout** if this is your first time.

## Parts

| Part | Qty | Cost | Notes |
| --- | --- | --- | --- |
| Raspberry Pi Pico | 1 | $4 | The MCU. Reads the matrix and speaks USB. |
| MX-style mechanical switches | 61 | $20 | Linear, tactile, or clicky. Pick a feel you like. |
| Keycaps (DSA profile) | 61 | $15 | Every row is the same height, so one set fits any layout. |
| [1N4148 diodes](https://www.lcsc.com/product-detail/C14516.html) | 61 | $2 | One per switch. Prevents ghosting. |
| PCB stabilizers | 4 | $3 | MX-style, for 2u+ keys (space, backspace, shift, enter). |
| USB-C cable | 1 | $3 | One that carries data, not charge-only. |
| Your PCB, fabbed | 1 | ~$10 | JLCPCB, shipping included. |
| 3D-printed case | 1 | $5 | Printed at home or via a service. |

> **Hot iron, real fumes.** Solder in a ventilated space and put the iron in its stand every time it leaves your hand. If you've never soldered before, spend fifteen minutes with a soldering iron first. This guide assumes the basics.

## What you'll build

- **Custom PCB** designed for this project
- **Case & plate** - everything to house your board
- **Your choice of switches** - linear, tactile, or clicky
- **A clean, no-nonsense keycap set**
- **A USB-C cable** to connect to your machine

Then add your own twist if you want! The crazier, the better. Make it a weird shape, or add a cool feature, or silkscreen! The point is that you know what you want to make, and you can change this along the way.

Original: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/index.mdx
