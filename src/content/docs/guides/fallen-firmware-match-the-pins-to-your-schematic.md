---
title: "Tamagotchi firmware: Match the pins to your schematic"
description: "Read the pin numbers from your schematic, so the code talks to the right parts."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/fallen/blob/main/platform/app/frontend/guides/tamagotchi-firmware/match-the-pins-to-your-schematic.mdx"
license: none
ysws: fallen
topics: ["Hardware"]
tags: ["xiao esp32-c3", "arduino"]
category: "Tamagotchi"
order: 7
languages: ["C++"]
difficulty: beginner
time: "15 minutes"
build_next: [fallen-firmware-set-up-the-pet]
imported: true
changed: rewritten
---

After [setting up the Arduino IDE](/guides/fallen-firmware-set-up-the-arduino-ide/), open your `.kicad_sch` and confirm each component's connections to the MCU. Your pin mappings in firmware must match the schematic.

This step targets the Seeed XIAO ESP32-C3 and uses C++ firmware.

Trace each component to the MCU and look up its GPIO number in [Seeed’s XIAO ESP32-C3 pinout](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/). KiCad shortcut: hover over a wire and press the backtick key (`` ` ``) to highlight the net.

## My Results

Example pin mapping from my schematic (yours will differ):

**Buttons** (active-low: one side to GND, other side to MCU → reads `LOW` when pressed):

| Button | MCU Pin | XIAO label | GPIO  |
| ------ | ------- | ---------- | ----- |
| SW1    | Pin 2   | D1         | GPIO3 |
| SW2    | Pin 3   | D2         | GPIO4 |
| SW3    | Pin 4   | D3         | GPIO5 |

**OLED Display** (I2C address is usually `0x3C`; check your datasheet):

| OLED Pin | MCU Pin | XIAO label | GPIO  |
| -------- | ------- | ---------- | ----- |
| SDA      | Pin 5   | D4         | GPIO6 |
| SCL      | Pin 6   | D5         | GPIO7 |

## Turn Your Results into Code

The code on the next pages names the three buttons `BTN_LEFT`, `BTN_MIDDLE` and `BTN_RIGHT`. In Arduino code you can write the label printed for the pin (`D1`) instead of the GPIO number (`3`), and the board package translates it for you. For the mapping above, the lines are:

```cpp
#define BTN_LEFT   D1   // SW1 → MCU pin 2 → D1 (GPIO3)
#define BTN_MIDDLE D2   // SW2 → MCU pin 3 → D2 (GPIO4)
#define BTN_RIGHT  D3   // SW3 → MCU pin 4 → D3 (GPIO5)
```

You will paste these lines into your sketch when you [set up the pet](/guides/fallen-firmware-set-up-the-pet/), so for now just write down your own three pin labels.

The screen needs no `#define` if SDA is on D4 and SCL is on D5. Those are the XIAO ESP32-C3's default I2C pins, and the display library uses them automatically. If your schematic puts the screen somewhere else, add `Wire.begin(sdaPin, sclPin);` as the first line of `setup()` on the next page, with your two pin labels in place of `sdaPin` and `sclPin`.

If these pins don't match your wiring, the firmware will still compile and upload, but the buttons or the screen will not respond.
