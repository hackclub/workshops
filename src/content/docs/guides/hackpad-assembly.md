---
title: Assemble Your Macropad
description: Solder, test and assemble a finished macropad.
type: guide
authors:
  - { name: Hack Club, github: hackclub }
source: https://github.com/hackclub/hackpad/blob/main/website/src/pages/hackpad/Assembly.md
license: MIT
ysws: hackpad
topics: [Hardware]
tags: ["xiao rp2040"]
category: "Keyboards and macropads"
order: 12
difficulty: beginner
time: 1 hour
last_checked: 2026-12-19
changed: rewritten
---

Here's a short guide on actually assembling your macropad in real life once you have designed it and your parts have arrived. It goes with [the hackpad design guide](/guides/hackpad/).

Before anything, congratulate yourself for getting your parts! Good luck with the rest of your build.

## Before you start

You need your PCB, the parts for your design, your printed case and plate, a soldering iron with a stand, solder, safety glasses, flush cutters and a USB cable that carries data.

Wear safety glasses and work with good ventilation and fume extraction. Keep the iron in its stand whenever you set it down. Disconnect USB and any other power before soldering or clipping leads. Wash your hands afterwards.

### How to make a good solder joint

1. Heat the iron to the temperature recommended for your solder. Clean the tip and coat it with a thin film of fresh solder.
2. Touch the tip to the **pad and the leg at the same time** for a second or two, so both get hot.
3. Feed solder into the heated pad and leg, not onto the tip of the iron. A little is enough.
4. Take the solder away, then the iron, and don't move the part while the joint sets.

A good joint covers the pad and climbs the leg like a small cone. A round ball sitting on top means the pad was not hot enough: hold the iron on it again. A blob joining two pads that should be separate is a **solder bridge**: reheat it and drag the tip away between the pads, or soak it up with desoldering braid.

For parts with several pins, such as the microcontroller, solder one pin first, check that the part sits flat and the right way round, and only then solder the rest. Fixing one pin is easy. Fixing fourteen is not.

For more, with pictures, see [Adafruit's guide to excellent soldering](https://learn.adafruit.com/adafruit-guide-excellent-soldering).

## 1. Solder your diodes and LEDs

Skip the diodes if your design has none (the example board in the design guide connects each switch straight to its own pin, so it doesn't need them).

Note the direction of the diodes - they have a little black bar on one side so you can know the polarity! The bar goes on the end that your PCB's silkscreen marks with a bar. Check the orientation before soldering.

![A diode with the black bar at one end circled](https://cdn.hackclub.com/019ecd27-c342-7cdc-a38c-efdf551b5cbf/paste-1781558395350.png)

Once the joint cools, hold the loose end of each lead so it won’t fly off and trim it just above the joint with flush cutters.

RGB LEDs also only work one way round. Match the marked corner to the footprint using the LED's datasheet, and keep each touch of the iron short, because heat damages them easily.

## 2. Solder your other components

These are components like rotary encoders, your MCU, etc. You'll want to solder them before the switches, since they become really hard to access after.

Constantly check against your CAD to make sure everything lines up, since unsoldering can be pretty difficult!

## 3. Run an electrical test

Inspect both sides of the unpowered board for solder bridges. Once you're happy with the joints, follow the [firmware section of the design guide](/guides/hackpad/#firmware) to load your keymap. For a simple test, map each switch to a different letter. The example’s macros include Delete and Save, which can be tricky to spot in a blank document.

With the board plugged in, open a blank text document. Briefly touch **only the two switch contacts of one key** with the tips of a pair of metal tweezers to simulate a press. You should see the letter you assigned. Repeat for each key.

If a key does nothing, look for a dry joint on the microcontroller pin it goes to, and check that the pin in your firmware matches your schematic. If two keys act as one, look for a solder bridge. If nothing works at all, check that your cable carries data.

You'll want to do this _before_ soldering your switches, otherwise it'll be really difficult to make edits after! **Unplug the board** before you pick up the iron again.

## 4. Clip your switches into your plate

Next, you'll want to clip your switches into your plate! You'll need to do this **before** soldering.

DO NOT FORGET THIS. YOU WILL NOT BE ABLE TO ASSEMBLE EVERYTHING OTHERWISE.

## 5. Solder your switches

With the switches clipped into the plate, lower the plate onto the PCB so that every switch pin comes through its hole. Look at any that don't: the pin is probably bent. Straighten it gently and try again. Check that each switch sits flush, then flip the board and solder both pins of every switch.

Plug the board in and press every key once to check it.

## 6. Assemble your case

Unplug the board again. This step will change depending on your design, but it should be relatively simple! Set the board into the case with the USB port in its opening and screw everything together. Don't overtighten: screws can crack printed plastic.

## Finished

Plug it in and give it a proper try in a text editor. You built a macropad! Take a photo and show it to your club.

Adapted from [Hackpad's assembly guide](https://github.com/hackclub/hackpad/blob/main/website/src/pages/hackpad/Assembly.md), copyright (c) 2024-2025 Hack Club. The source [MIT License](/licenses/hackpad-MIT.txt) is included here.
