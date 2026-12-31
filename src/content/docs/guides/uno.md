---
title: "Arduino Uno Rev3 Reference"
description: "Read the Arduino Uno R3 pinout and test an input with a jumper wire and the built-in LED."
type: guide
authors:
  - { name: "Athulbless", github: "Athulbless" }
source: "https://workshops.hackclub.com/uno/"
license: "CC BY-SA 4.0"
topics: [Hardware]
category: "Arduino and microcontrollers"
tags: ["Arduino Uno Rev3", "Reference", "arduino uno"]
languages: ["C++"]
difficulty: beginner
time: "20 minutes"
imported: true
finish: false
last_checked: 2026-12-19
changed: rewritten
---

- Reference: [Arduino Uno Rev3](https://docs.arduino.cc/hardware/uno-rev3/)

This page covers the **Arduino Uno Rev3** with an ATmega328P. Check the name printed on your board. The [Uno R4 Minima](https://docs.arduino.cc/hardware/uno-r4-minima/) and [Uno R4 WiFi](https://docs.arduino.cc/hardware/uno-r4-wifi/) have their own pinouts.

![arduino uno](https://cdn.hackclub.com/01a28ff2-61ba-7264-b035-1d83bac1c0ba/0arduino-uno.jpg)

## Read the board

Open [Arduino’s Uno R3 pinout](https://docs.arduino.cc/resources/pinouts/A000066-full-pinout.pdf) beside your board. Turn the board so its USB socket is on the left, like the top view on page one. Follow the labels printed next to the headers. The numbers on the microcontroller chip use a different numbering system.

- **D0 to D13** are digital pins. In a sketch, use `2` for D2. Leave D0 and D1 free while using USB serial.
- **D3, D5, D6, D9, D10 and D11** carry a `~` mark. They support pulse-width modulation, useful for dimming an LED.
- **A0 to A5** are analogue inputs. A4 and A5 also carry the I²C data and clock signals.
- **GND** is ground. The **5V** and **3.3V** pins supply power. Check a component’s datasheet before deciding which one it needs.

The pinout lists a limit of 20 mA per I/O pin and 50 mA from the 3.3 V pin. Use a motor driver for motors. For the test below all you need is a USB data cable and a jumper wire.

## Try a digital input

1. Connect the Uno R3 over USB. In the [Arduino IDE](https://www.arduino.cc/en/software/), select **Arduino Uno** and the port that appeared when you connected it.
2. Start a new sketch, replace its contents with the code below and upload it. Leave the headers empty until the upload succeeds.

```cpp
void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, digitalRead(2) == LOW ? HIGH : LOW);
}
```

3. With nothing connected to D2, the built-in LED marked **L** should stay off. `INPUT_PULLUP` enables an internal resistor that holds D2 high when the pin is open.
4. Disconnect USB, connect **D2** to **GND** with the jumper, check both pin labels, then reconnect USB. D2 now reads `LOW`, so the sketch turns on the LED. Disconnect USB before removing the jumper.

If the LED stays off, check you used digital **2** rather than analogue **A2**. For another experiment, try [blinking an external LED](/guides/blink/).
