---
title: "Add a capacitive touch button to your PCB"
description: "Use a copper pad and a touch chip to sense a finger."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/OnBoard/blob/main/examples/ingredients/capacitive_touch.md"
license: none
ysws: onboard
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
languages: []
difficulty: beginner
time: "10 minutes"
finish: false
imported: true
---

A capacitive touch sensor allows you to sense the presence of fingers near a large copper area in the PCB.

![A capacitive touch sensor in use](https://cdn.hackclub.com/01a2b487-b86a-7140-9795-23b0bd5953e8/01375.gif)

Some microcontrollers (like the ESP32 series) have capacitive touch sensors built in, or you can add a capacitive touch integrated circuit.

> Recommended part: TTP233H-HA6
>
> Recommended pad: "TOUCHPAD 12mm circle nopaste nomask"

## Example Circuit

![Circuit for the TTP233H-HA6 touch chip with a touchpad, two capacitors, VCC, GND and a signal output](https://cdn.hackclub.com/01a2b487-b87b-74a3-8631-18fa330b76b5/0screenshot_2024-03-04_at_17.09.03.png)

_Note: This circuit connects the TOG pin to GND, so it's only on while you're touching it. If you want it to toggle between on and off when you touch it, connect the TOG pin to VCC. AHLB is connected to VCC here, so Q goes low when you touch the pad._

## Pinout

- Q: The signal output. Whatever you're trying to control should connect to Q.
- TOG: This is the toggle pin. If you connect this to VCC, the IC will toggle between on and off. If you connect this to GND, the IC is only on when you're actively touching it.
- VSS: Ground
- VDD: Power
- I: Input from the touchpad. This can be any type of conductive material.
- AHLB: Active high/low setting. If connected to GND, Q goes high when you're touching the pad. If connected to VCC, Q will do the opposite and go low.

<!-- ## LED Example

For the sensing touchpad, we use the part "TOUCHPAD 12mm circle nopaste nomask" from the EasyEDA User Contributed library. It's essentially a 12mm diameter circle in the copper layer of your PCB, with a circular silkscreen to show where it is.

I found that a 30 picofarad capacitor in parallel to the pad provides the best sensitivity and relibility combo.

In addition, there's a decoupling capacitor next to each TTP233H, because this is a very sensitive IC.

The IC is driving a P-channel MOSFET, which allows you to drive high power loads from this IC. 

When AHLB is connected to VCC, Q is low when you are touching the pad, and Q is high when you are not touching the pad. Because this is a P-Channel MOSFET, in this configuration, it allows current to flow through the LED when Q (connected to the MOSFET's base) is ground (i.e. you are touching the pad). (see ./MOSFET.md). -->
