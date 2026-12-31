---
title: "Wire a USB connector on your PCB"
description: "What the USB pins do, and how to get power from a USB-C port."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/OnBoard/blob/main/examples/ingredients/usb.md"
license: none
ysws: onboard
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
languages: []
difficulty: beginner
time: "10 minutes"
finish: false
imported: true
changed: rewritten
---

This example powers a small 5 V circuit from a USB-C receptacle. It assumes USB is your only power source. If you have a battery or another supply, you'll need a power circuit that prevents current from flowing back into the USB port.

A USB 2.0 connection has four main signals. **VBUS** supplies power, **GND** is the return path, and **D+** and **D−** carry data. The metal shell is the shield. Check the connector drawing for its separate mounting tabs.

## USB-C

USB-C is a much more convenient connector that lets you plug in your cable upside down. Fortunately it's backwards compatible with USB 2.0 mentioned in the rest of this document.

Choose a receptacle with both **CC1** and **CC2** broken out, such as the TYPE-C-31-M-12. Match the symbol and footprint to the exact connector drawing.

### Power only

Connect all VBUS pins to your 5 V input and all ground pins to ground. Leave the USB data and sideband pins unconnected for this power-only example. Use a separate 5.1 kΩ resistor from **each** CC pin to ground. Keep the two CC pins separate so the source can detect the cable orientation.

```text
VBUS pins ────┬──── 5 V input
              │
            4.7 µF
              │
GND pins ─────┴──── GND

CC1 ── 5.1 kΩ ── GND
CC2 ── 5.1 kΩ ── GND
```

The 4.7 µF capacitor goes across VBUS and ground near the connector. Count **all** capacitance connected directly across that input, including the input capacitor of any regulator. Keep the total at or below 10 µF for this simple circuit. Larger loads need inrush current control.

The [CC resistors](https://onlinedocs.microchip.com/oxy/GUID-DAF68E19-EB64-4E93-83DB-9E883647B776-en-US-1/GUID-02E3AD6F-2676-4B83-9D2E-31D93E162FA3.html) identify the board as a power sink. They don't tell your circuit what current the source offers. Stay within default USB power limits unless your design detects and respects the advertised current.

With power disconnected, check for shorts between VBUS and GND and measure about 5.1 kΩ from each CC pin to ground. Once those checks pass, try a USB-C to USB-C cable both ways. You should measure about 5 V at the input in either orientation. If only one way works, check the connections to each CC resistor.
