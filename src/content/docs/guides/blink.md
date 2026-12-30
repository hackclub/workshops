---
title: "Blink"
description: "Blink an LED with an Arduino, the first step in hardware."
type: workshop
authors:
  - { name: "Athulbless", github: "Athulbless" }
source: "https://workshops.hackclub.com/blink/"
license: "CC BY-SA 4.0"
topics: [Hardware]
languages: ["C++"]
tags: ["arduino uno"]
category: "Arduino and microcontrollers"
difficulty: beginner
time: "45 minutes"
last_checked: 2026-12-19
imported: true
changed: improved
---

- Reference: [Arduino language reference](https://docs.arduino.cc/language-reference/)

## Required Materials

- Arduino Uno R3
- USB A to USB B Cable
- Breadboard
- Jumper Wires
- An LED
- A 330 Ω resistor

![Arduino Uno, USB cable, breadboard, jumper wires, LED and resistor](https://cdn.hackclub.com/01a28fe8-295e-777e-8fa6-a2005ef9c044/0kit.jpg)

# Let’s Get Started

## Step 1

> Installing The IDE

Download the current Arduino IDE for your platform from the [Arduino software page](https://www.arduino.cc/en/software/).

Install and open the IDE. If your computer needs a USB-to-serial driver for your board, install the driver recommended by the board manufacturer.

## Step 2

> Loading the Blink example

The code we need comes with the Arduino IDE.

Open **File → Examples → 01.Basics → Blink**. The [Blink sketch](https://docs.arduino.cc/built-in-examples/basics/Blink/) has two functions.

- `setup()` runs once when the board starts. `pinMode(LED_BUILTIN, OUTPUT)` tells the board to drive the LED pin. On the Uno R3 that’s digital pin 13.
- `loop()` runs over and over. `digitalWrite(LED_BUILTIN, HIGH)` lights the LED, and `LOW` turns it off. Each `delay(1000)` pauses the sketch for 1,000 milliseconds, so the LED spends one second on and one second off.

![Opening the Blink example in the Arduino IDE](https://cdn.hackclub.com/01a28fe8-2bd2-73ba-a620-01a9a87912d7/3uno_load_blink.jpg)

## Step 3

> Select your board type and port

Plug in the board with the USB cable. Select **Arduino Uno** from the board selector or from **Tools → Board**.

![Selecting Arduino Uno as the board](https://cdn.hackclub.com/01a28fe8-2e3e-7a2b-bbc3-bba83fc7db62/2uno_boardtype.jpg)

Select the serial port that appears when you connect the board from **Tools → Port**. If several ports are listed, disconnect the board and check which port disappears, then reconnect it and select that port.

![Selecting the port for the connected Arduino](https://cdn.hackclub.com/01a28fe8-3095-7c44-b5e5-3cd1cee16b1b/4uno_port.jpg)

## Step 4

> Upload the program

Now, simply click the "Upload" button in the environment. Wait a few seconds - you should see the RX and TX LEDs on the board flashing. If the upload is successful, the message "Done uploading." will appear in the status bar.

![The IDE's Upload button](https://cdn.hackclub.com/01a28fe8-32d7-7436-8168-fb31fbc07641/5uno_upload.png)

A few seconds after the upload finishes, the built-in **L** LED should blink. If it does, the board and IDE are working. If not, see Arduino's [troubleshooting guide](https://support.arduino.cc/hc/en-us).

## Blink!

Disconnect the USB cable before wiring. On a typical breadboard the five holes A to E in each numbered row are connected to each other. The next row is separate.

1. Put the LED’s longer leg in A5 and its shorter leg in A6.
2. Place one end of the 330 Ω resistor in B5 and the other in B10. This puts the resistor in series with the LED to limit the current.
3. Connect pin 13 to C10 with a jumper. Connect a GND pin to C6 with another jumper.
4. Check that the LED legs are in different rows, then reconnect USB. The LED should blink in time with the built-in **L** LED.

Change just the first `delay(1000)` to `delay(250)` and upload again. Can you see which part of the blink got shorter?

![External LED wired in series with a resistor between pin 13 and ground](https://cdn.hackclub.com/01a28fe8-3521-7f3f-899c-caa714103f3f/1title.gif)
