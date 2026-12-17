---
title: Design a macropad PCB
description: Draw the schematic and board for a small keyboard in KiCad, ready to order.
author: Hack Club
ysws: hackpad
topics: [Hardware]
languages: [KiCad, QMK]
difficulty: intermediate
time: 4-6 hours
thumbnail: /samples/macropad-pcb.jpg
last_checked: 2026-10-12
banner:
  content: Sample guide for the design preview. Real guides replace it during the move.
---

You'll design a 3x3 macropad from scratch, from the schematic to a board you can send to a factory.

## Draw the schematic

Place the microcontroller, nine switches and a diode for each switch, then wire them into a matrix.

## Lay out the board

Arrange the switches on a 19.05 mm grid, the standard keyboard spacing.

:::caution
Run the design rules check before you export. A single short can make the whole board useless.
:::

## Export and order

Export Gerber files and upload them to a board maker.
