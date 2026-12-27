---
title: "Adding in other components"
description: "Wire a switch matrix, rotary encoder, addressable LEDs, and an OLED display into a macropad."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/hackpad/blob/main/website/src/pages/hackpad/OtherParts.mdx"
license: MIT
ysws: hackpad
topics: ["Hardware"]
tags: ["xiao rp2040"]
category: "Keyboards and macropads"
order: 11
languages: []
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
---

## 4+ keys / Matrix wiring

If you're using 4+ keys, you should use [matrix wiring](https://docs.qmk.fm/how_a_matrix_works).

The tl;dr is that instead of wiring each switch to a unique pin, you can set them up in a 2D grid and pinpoint the specific switch being pressed based on which 2 pins activated!

For example, if you wanted to wire 16 switches, you can wire them as a 4x4 matrix and only use 8 pins instead of having 1 pin for every single switch.

You'll need diodes to do this. The specific diode is a 1N4148 diode from onsemi. Datasheet [here](https://www.onsemi.com/download/data-sheet/pdf/1n914-d.pdf)

For the footprint, I would recommend using `Diode_THT:D_DO-35_SOD27_P7.62mm_Horizontal`. You can use longer ones if you'd like for the aesthetic, but I find this one tends to work the best when assembling - do not use anything shorter, you'll have a pretty hard time if you do.

## Rotary encoders

Rotary encoders are knobs like [these](https://www.adafruit.com/product/377) - they turn both ways, and have a button you can press!

The specific one we're using is the EC11E with a D-shaft that's 20mm long.

I would recommend using the symbol `RotaryEncoder_Switch` and the footprint `RotaryEncoder_Alps_EC11E-Switch_Vertical_H20mm` - you'll have to install this as a separate library!

You _may_ see some implementations include pull-up resistors. This is not necessary for us since our microcontroller (the rp2040) has built-in pull up resistors.

Firmware implementation info can be found here:

[QMK](https://docs.qmk.fm/features/encoders) [KMK](https://github.com/KMKfw/kmk_firmware/blob/main/docs/en/encoder.md) [ZMK](https://zmk.dev/docs/development/hardware-integration/encoders)

## SK6812MINI-E RGB LEDs

Each one has a super tiny microcontroller inside, so you can chain them together control all of them with only 1 pin of your microcontroller!

They have 4 pins - 1 5v power (VCC), 1 ground (GND), 1 for data coming in (DIN), and 1 for data going out of the LED (DOUT).

It's called SK6812MINI-**E**, _NOT_ SK6812MINI (make sure your symbol and both footprint both say SK6812MINI-E)

**IMPORTANT**: Make sure your pinout matches the following screenshot _exactly:_

![The SK6812 MINI-E footprint with VCC, DOUT, DIN and GND pads](https://cdn.hackclub.com/01a2b49a-1cc7-776d-bef9-b86251f1b7bc/sk6812minie.png)

Notice the small notch/cut on the bottom right corner - your LEDs _will_ not work if it's in a different orientation!

## OLED Display

OLED Displays are small screens that can display various pieces of info! Here's a cat animation I had earlier

![A finished hackpad with an OLED screen, a knob and white keycaps](https://cdn.hackclub.com/019faf6a-022d-7909-9c6d-6f1912a29d63/hackpad_fix.gif)

For footprint, you can actually just use a 4 pin header! This is because the module uses a standard 2.54mm 4 pin header, there's no fancy external footprint needed

The most important thing to note is to make sure that you make sure the pin order is correct. Some pictures you'll see online will feature the 4 pins in different orientations, make sure it is GND-VCC-SCL-SDA.

![picture of oled](https://cdn.hackclub.com/01a2b49a-23d1-749d-b8fb-98ac57e8a222/oled.png)

Additionally, pull-up resistors are _not_ necessary! The microcontroller we're using is based on the [Raspberry Pi RP2040](https://www.raspberrypi.com/products/rp2040/), which has built-in pullup resistors on every pin - this means you don't need to manually add resistors.

