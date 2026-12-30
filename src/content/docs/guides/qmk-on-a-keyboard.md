---
title: "QMK On a Keyboard"
description: "Set up QMK firmware for a custom keyboard, with an RP2040 and Raspberry Pi Pico example."
type: guide
authors:
  - { name: "nimit vijayvargee" }
  - { name: "Sam Liu", github: "samdev-7" }
credits:
  - { name: "Blueprint", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/blueprint" }
source: "https://github.com/hackclub/blueprint/blob/main/docs/resources/qmk.md"
license: none
ysws: blueprint
topics: [Hardware]
tags: ["rp2040", "qmk"]
category: "Keyboards and macropads"
order: 7
languages: [C]
difficulty: intermediate
time: "2 hours"
imported: true
changed: rewritten
---

We'll build firmware for a six-key example, then adapt it to your own keyboard or macropad. You can do the first compile without hardware. Before you flash, you'll need your schematic and the pinout of your actual board. This example uses the original RP2040 Raspberry Pi Pico.

## Step 1 - Setting up your environment

Follow [QMK's setup instructions](https://docs.qmk.fm/newbs_getting_started) for your operating system. On Windows, use [QMK MSYS](https://msys.qmk.fm/). Open its terminal, or your usual terminal on Linux or macOS, and run the following.

```sh
qmk setup
qmk doctor
```

`qmk setup` downloads the firmware repository. Resolve any errors from `qmk doctor` before continuing. If you get stuck, include the diagnostic output when you ask for help in the [QMK Discord](https://discord.gg/qmk).

## Step 2 - Creating a new keyboard

From your `qmk_firmware` directory, run this command and answer the attribution prompts.

```sh
qmk new-keyboard -kb keyboardv2_guide -l ortho_2x3 -t RP2040
```

`-kb` names the folder, `-l` chooses QMK's [two-row, three-column layout](https://github.com/qmk/qmk_firmware/tree/master/layouts/default/ortho_2x3) and `-t` selects the processor. Look in `keyboards/keyboardv2_guide`.

## Step 3 - Configuring the keyboard
Here are the files we'll use.

```text
keyboardv2_guide
    ├── keyboard.json
    ├── keymaps
    │   └── default
    │       └── keymap.c
    └── readme.md
```

### Match the matrix to the board

On your schematic, follow each row and column to a GPIO. Use [QMK's RP2040 pin names](https://docs.qmk.fm/platformdev_rp2040) like `GP7`. The number is the GPIO number, which can differ from the physical header pin number.

Let's use just two rows and three columns for our example. The letters are the keys we want each switch to send.

```text
              column 0   column 1   column 2
                 GP7        GP8        GP9
row 0  GP0        A          B          C
row 1  GP1        D          E          F
```

Here's a complete example of `keyboard.json`. Keep your own attribution and the USB settings from the generated template. The pins and diode direction here are examples. Match them to your wiring. A diode's striped end facing the column corresponds to `ROW2COL`, and facing the row to `COL2ROW`.

```json
{
  "keyboard_name": "keyboardv2_guide",
  "manufacturer": "Your Name",
  "maintainer": "yourusername",
  "processor": "RP2040",
  "bootloader": "rp2040",
  "usb": {
    "vid": "0xFEED",
    "pid": "0x0000",
    "device_version": "1.0.0"
  },
  "features": {
    "bootmagic": true,
    "extrakey": true
  },
  "diode_direction": "ROW2COL",
  "matrix_pins": {
    "rows": ["GP0", "GP1"],
    "cols": ["GP7", "GP8", "GP9"]
  },
  "layouts": {
    "LAYOUT_ortho_2x3": {
      "layout": [
        {"matrix": [0, 0], "x": 0, "y": 0},
        {"matrix": [0, 1], "x": 1, "y": 0},
        {"matrix": [0, 2], "x": 2, "y": 0},
        {"matrix": [1, 0], "x": 0, "y": 1},
        {"matrix": [1, 1], "x": 1, "y": 1},
        {"matrix": [1, 2], "x": 2, "y": 1}
      ]
    }
  }
}
```

Each `matrix` pair is an electrical address in **row, column** order, counting from zero. For example, E is at `[1, 1]`, the intersection of GP1 and GP8. The `x` and `y` fields describe physical placement in key units. The wiring and physical order can be different. If your keyboard has a different shape or uses one pin per switch, see [QMK's guide to adding a keyboard](https://docs.qmk.fm/porting_your_keyboard_to_qmk).

### Decide what the keys do

In `keymaps/default/keymap.c`, use the same layout name and give one keycode for each entry in the JSON list, in the **same order**. The `[0]` identifies the first layer.

```c
#include QMK_KEYBOARD_H

const uint16_t PROGMEM keymaps[][MATRIX_ROWS][MATRIX_COLS] = {
    [0] = LAYOUT_ortho_2x3(
        KC_A, KC_B, KC_C,
        KC_D, KC_E, KC_F
    )
};
```

## Step 4 - Compiling

Save both files and run this from the QMK terminal.

```sh
qmk compile -kb keyboardv2_guide -km default
```

The `-kb` value must match your folder name and `-km` selects the keymap. Look for a successful build and the generated `.uf2` file in the QMK root folder. If the compiler complains about the number of arguments, count the keys in both lists. Recompile after each change.

## Step 5 - Flashing (RP2040)
Only flash a configuration that matches your hardware. Save a copy of your current firmware or source first. On an original Raspberry Pi Pico, hold BOOTSEL while connecting the USB data cable, then release it. This will open up a drive labelled RPI-RP2. You can paste your .uf2 into this drive to complete the flashing process, and the microcontroller will reboot into QMK.

## Step 6 - Testing
Open a blank document and press each key left to right, top row first. With the example keymap and a US layout, you should get `abcdef`.  If any rows or columns are not detected, check your configuration pins. If any switches output the wrong key, check your keymap. If an individual switch is not functioning, check your matrix layout. If QMK is configured properly, you might have an issue with the hardware, in which case you should check your solder joints and make sure that the diodes face the expected direction.

## Bonus - Rotary encoders!
Rotary encoders are quite fun. Let's use one to change the volume!

In the **same** `keyboard.json`, add `"encoder": true` inside the existing `features` object. Keep `extrakey` enabled for media keys. Add this top-level `encoder` object alongside `matrix_pins`. Here are the two sections together. Merge them into the existing JSON so each key appears only once.

```json
{
  "features": {
    "bootmagic": true,
    "extrakey": true,
    "encoder": true
  },
  "encoder": {
    "rotary": [
      {"pin_a": "GP26", "pin_b": "GP27", "resolution": 4}
    ]
  }
}
```

Use the two signal pins from your schematic and the appropriate resolution for your encoder. A push switch on the encoder can be wired as another key in the matrix.

Create or edit `keymaps/default/rules.mk` and add this line to enable an [encoder map](https://docs.qmk.fm/features/encoders) for this keymap.

```makefile
ENCODER_MAP_ENABLE = yes
```

Append this to `keymaps/default/keymap.c`. Each layer needs one counterclockwise/clockwise pair per encoder.

```c
#if defined(ENCODER_MAP_ENABLE)
const uint16_t PROGMEM encoder_map[][NUM_ENCODERS][NUM_DIRECTIONS] = {
    [0] = { ENCODER_CCW_CW(KC_VOLD, KC_VOLU) }
};
#endif
```

Compile and flash again. Turn one click each way and watch the volume indicator. If the directions are reversed, swap the two keycodes, rebuild and test again.
