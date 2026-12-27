---
title: "Light an LED with the right resistor"
description: "Build a simple LED circuit and calculate the resistor that protects it."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/OnBoard/blob/main/examples/ingredients/led.md"
license: none
ysws: onboard
topics: ["Hardware"]
languages: []
difficulty: beginner
time: "10 minutes"
finish: false
imported: true
---

## A single LED

Here's a simple LED circuit with a battery and [resistor](#resistors):

![A circuit with a battery, a resistor and an LED in a loop](https://cdn.hackclub.com/01a2b489-634c-773b-97c8-0e4c74deac18/0screenshot_2024-03-02_at_09.55.48.png)

### Color

LEDs come in multiple colors, from red to blue to green to white. Some LEDs are even IR or UV, so if you want something visible to the human eye make sure you're getting the color you want.

Many LEDs are measured in nanometers (nm), which is the wavelength of the light. You can [look up the nm of the LED](https://en.wikipedia.org/wiki/Visible_spectrum#Spectral_colors) to see what color it is.

### Resistors

LEDs are unlike many components because they have such low resistance[^0]. 

[^0]: some LEDs like the neopixel smart-LEDs have a built-in resistor, but unless you specifically see that assume you need your own.

To prevent our power from damaging the LED we need a resistor to limit the current through the LED. The value of the resistor depends on the LED and the power supply. For a 5V power supply and a typical LED, a 220Ω resistor is a good choice. You can calculate it yourself using the formula below, or just use an online calculator.

<details>
<summary>How to calculate the resistor value</summary>

You can use the following formula to calculate the resistor value:

```
R = (V - Vf) / I
```

Where:

- R = resistance in ohms
- V = voltage of the power supply (usually 1.5, 3, or 5V)
- Vf = forward voltage of the LED (usually 2V)
- I = current through the LED (usually 20mA, which is 0.02 A in the formula)

</details>

### Shine-through LEDs

LEDs can be quite bright, and sometimes you'll want to diffuse the light. You can do this with a shinethrough LED, which points towards the board. The board's middle layer is semi-transparent, so the light shines through.

[Read more here & get part recommendations](https://github.com/witnessmenow/Brian-Lough-Hardware/tree/main/Hardware/Side%20Mounted%20LED%20Tester)

<!-- ## A strip of LEDs -->

<!-- ## Addressable LEDs -->
