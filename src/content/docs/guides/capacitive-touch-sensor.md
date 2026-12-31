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
changed: rewritten
---

A capacitive touch sensor allows you to sense the presence of fingers near a large copper area in the PCB.

![A capacitive touch sensor in use](https://cdn.hackclub.com/01a2b487-b86a-7140-9795-23b0bd5953e8/01375.gif)

Some microcontrollers (like the original ESP32) have capacitive touch sensors built in, or you can add a capacitive touch integrated circuit.

> Recommended part: TTP233H-HA6
>
> In EasyEDA, look in **User Contributed** for **TOUCHPAD 12mm circle nopaste nomask**. You can also make a single 12 mm round copper pad and omit the paste opening.

## Example Circuit

![Circuit for the TTP233H-HA6 touch chip with a touchpad, two capacitors, VCC, GND and a signal output](https://cdn.hackclub.com/01a2b487-b87b-74a3-8631-18fa330b76b5/0screenshot_2024-03-04_at_17.09.03.png)

_Note: This circuit connects the TOG pin to GND, so it's only on while you're touching it. If you want it to toggle between on and off when you touch it, connect the TOG pin to VCC. AHLB is connected to VCC here, so Q goes low when you touch the pad._

## Pinout

- Q: The signal output. Connect it to a compatible logic input.
- TOG: This is the toggle pin. If you connect this to VCC, the IC will toggle between on and off. If you connect this to GND, the IC is only on when you're actively touching it.
- VSS: Ground
- VDD: Power
- I: Input from the touchpad. This can be any type of conductive material.
- AHLB: Active high/low setting. If connected to GND, Q goes high when you're touching the pad. If connected to VCC, Q will do the opposite and go low.

## Lay out the pad

1. Put the round pad on the side of the PCB your finger will reach. Use a silkscreen circle to show where to touch. Check the solder mask and paste layers in the footprint preview. You don't want solder paste on your button.
2. Place the chip close to the pad and run a short trace from the pad to **I** (pin 3). Keep it away from switching signals and avoid routing other signals under the pad.
3. Put C1 (0.1 µF) right beside the chip, with short connections to VDD and VSS. C2 runs from **I** to ground. The 30 pF in the example is a starting point. A smaller C2 makes the pad more sensitive. [Tontek's datasheet](https://www.tontek.com.tw/uploads/product/229/TTP233H-HA6_V1.0_SC.pdf) shows the application circuit on page 6.

## Try it out

Power the chip at 3.3 V with your finger off the pad and give it a second to settle. Measure Q relative to VSS. With TOG grounded and AHLB high as drawn, Q should sit near 3.3 V, drop close to 0 V when you touch the pad, then go high again when you let go. Test through your actual cover before settling on C2.
