---
title: "Tamagotchi firmware: Set up the Arduino IDE"
description: "Install the Arduino IDE and get it ready for the board in your Tamagotchi."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/fallen/blob/main/platform/app/frontend/guides/tamagotchi-firmware/set-up-the-arduino-ide.mdx"
license: none
ysws: fallen
topics: ["Hardware"]
tags: ["xiao esp32-c3", "arduino"]
category: "Tamagotchi"
order: 6
languages: ["C++"]
difficulty: beginner
time: "30 minutes"
build_next: [fallen-firmware-match-the-pins-to-your-schematic]
imported: true
changed: improved
---

First, install the [Arduino IDE](https://www.arduino.cc/en/software/).

The firmware in this sequence is C++ for the [Seeed XIAO ESP32-C3](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/). You can try the upload here with just the XIAO and a USB-C data cable. To play, you’ll also need a 128×64 I2C SSD1306 OLED and three buttons wired as in [the schematic](/guides/fallen-tamagotchi-draw-the-schematic/).

<details>
<summary>What is Arduino IDE?</summary>

Arduino IDE is used to edit sketches and upload them to boards like the [ESP32-C3](https://www.espressif.com/en/products/socs/esp32-c3) over USB.

</details>

## Install the ESP32 Board Package

ESP32 support isn't included by default, so you need to add Espressif's board package URL.

1. Open the Arduino IDE.
2. Go to **File > Preferences** (or **Arduino IDE > Settings** on macOS).
3. In the **"Additional Boards Manager URLs"** field, add the following URL: `https://espressif.github.io/arduino-esp32/package_esp32_index.json`

   > **Note:** If you already have URLs here, separate entries with commas.

4. Click **OK** to save the preferences.
5. Wait for the board index to download.

<details>
<summary>Why this step?</summary>

This URL provides Arduino with Espressif's board definitions and the tools needed to compile and upload.

</details>

## Install the Board in Boards Manager

1. Open the **Boards Manager** by navigating to **Tools > Board > Boards Manager**.
2. In the search bar, type `esp32`.
3. Locate the entry for **"esp32 by Espressif Systems"**.
4. Click the **Install** button.

   > **Important:** Ensure you are using version **3.0.0 or later**.

5. Wait for the installation to finish.

<details>
<summary>What gets installed?</summary>

It installs the [RISC-V](https://en.wikipedia.org/wiki/RISC-V) cross-compiler toolchain, ESP-IDF libraries, and upload tools.

</details>

## Select the Board and Port

1. After installation, go to **Tools > Board > esp32**.
2. Select your board model: `XIAO_ESP32C3`. The list is long, so you may need to scroll.
3. Plug the XIAO into your computer with a USB-C cable that carries data. Some cables only charge, and the computer will not see the board through one of those.
4. Go to **Tools > Port** and select the port that appeared when you plugged the board in. It usually looks like `COM3` (or a higher number) on Windows, `/dev/cu.usbmodem...` on macOS and `/dev/ttyACM0` on Linux. If you are not sure which one it is, unplug the board, open the menu again and see which entry disappeared. Plug it back in and select that port.

If no port appears, unplug the board, hold its **BOOT** button, plug it back in while still holding the button, then let go. This puts the XIAO into bootloader mode, where it waits for new code. Then choose the port again.

<details>
<summary>Why does the board selection matter?</summary>

The selected board controls default pin mappings and build settings (flash size, bootloader, clock speed). The port is separate: it tells the IDE which USB connection to send the program through.

</details>

## Install Required Libraries

In **Sketch > Include Library > Manage Libraries**, install:

1. **Adafruit SSD1306** (by Adafruit)
2. **Adafruit GFX Library** (by Adafruit), which will be prompted as a dependency.

<details>
<summary>What are these libraries for?</summary>

- **Adafruit SSD1306**: SSD1306 OLED driver (I2C).
- **Adafruit GFX**: drawing primitives used by the driver.

</details>

## Create the Project

Create a new Arduino sketch: **File > New Sketch**, then save it as `Tamagotchi`. The IDE makes a `Tamagotchi` folder with `Tamagotchi.ino` inside.

To check that the board and port are right before writing your own code, click **Upload** (the right arrow button) with the empty sketch. The first build takes a while. When the upload finishes without errors, you’re ready to [match the pins to your schematic](/guides/fallen-firmware-match-the-pins-to-your-schematic/).

<details>
<summary>What is a .ino file?</summary>

Arduino treats `.ino` as C++. The IDE adds `Arduino.h` and generates `main()`, so sketches only need to implement [`setup()`](https://docs.arduino.cc/language-reference/en/structure/sketch/setup/) and [`loop()`](https://docs.arduino.cc/language-reference/en/structure/sketch/loop/).

</details>
