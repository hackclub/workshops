---
title: "Wire a 555 timer"
description: "Learn the pins of the 555 timer and change how fast it oscillates."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/OnBoard/blob/main/examples/ingredients/555_timer.md"
license: none
ysws: onboard
topics: ["Hardware"]
languages: []
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
---

Timers are common in electronics. Here are a couple examples of how to use them:

## Example

Here's a simple timer circuit in action:

![A 555 timer circuit with two 4k resistors and a 100n capacitor](https://cdn.hackclub.com/01a2b495-cf68-769b-b832-8d37394035ce/0image.png)

The diagram labels the output 1800Hz, but with the values shown (R1 = R2 = 4kΩ, C1 = 100nF) the standard formula, f = 1.44 / ((R1 + 2 × R2) × C1), gives about 1200Hz.

<!-- ![A 555 timer circuit that makes an LED blink](https://cdn.hackclub.com/01a2b495-e369-712f-a1fd-39a13b60c133/0screenshot_2024-03-02_at_10.25.05.png) -->

## How fast do you run it?

You can change the speed it oscillates at by changing the resistors and capacitors connected to it. There's physics behind this, or you can just use an [online 555 calculator](https://ohmslawcalculator.com/555-astable-calculator).

## Pinout

The 555 timer has 8 pins.

1. GND
2. Trigger (this is for starting your timer. In most cases you want your timers to start when power comes in, so we'll wire this to pin 6)
3. Output (this is the thing that turns on and off at a timed interval! It's like, the most important pin. When it's low, pin 7 is connected to ground; when it's high, pin 7 is disconnected)
4. Reset (this is for pausing your timer. In most cases you'll just reset by powering off and on, so this can be wired to pin 8 to disable resetting)
5. Control Voltage
6. Threshold (this gets wired to pin 7)
7. Discharge (this takes in the discharge from the capacitor. It pulls to ground while pin 3 is low. You can use it for a timer output but you have to add a pull-up resistor, since it can only pull low)
8. VCC (Power! Unlimiited power!)

Usually you only need to configure a couple of them, so here's a simplified layout:

1. Wire this to GND and also to a capacitor (C1)
2. Wire this to pin 6 and the other side of capacitor (C1)
3. This is the output! Wire it to an LED (with a resistor) or something
4. Wire this to pin 8
5. You don't need to wire this up!
6. Wire this to pin 7 through resistor R2
7. Wire this to pin 8 through resistor R1
8. VCC (Power!)

<!-- ## Technical limitations -->

<!-- - Rated voltage -->

## Changing Frequencies

Now that you have a timer, is it locked into just one timing? No! You can change the timing by changing the resistors and capacitors connected to it.

This is nice for projects like a musical keyboard where you need a different frequency for each key. Instead of having 1 555 for each key, you can run your frequencies through one.

<!-- A single 555 can be used to create different frequencies by quickly swapping out the resistors and capacitors connected to it. -->
Here's an example using a potentiometer to change the frequency of the timer.
<!-- If you want multiple switches varying the oscillation frequency of your 555 timer. We use potentiometers here to act as variable resistors and allow tuning the board to account for tolerance issues. -->

<!-- This differs slightly from a standard 555 timer layout.  -->

When `Switch 1` is pressed, the timer will oscillate at one frequency, but when `SW2` is pressed, it'll operate at a higher frequency. 

<!-- ![A 555 timer circuit with three switches and variable resistors](https://cdn.hackclub.com/01a2b495-e367-7992-aa7d-98b4eea25b9a/0image.png) -->

![A 555 timer circuit with two switches and variable resistors](https://cdn.hackclub.com/01a2b495-eeea-7ba9-97b8-05069364086f/0image.png)

If you ever want a handy tool to calculate the frequency of your 555 timer, check out this calculator:
https://ohmslawcalculator.com/555-astable-calculator

<!-- All a 555 timer circuit does, is charge and discharge the capacitor (C5 in this case) at varying rates to generate the oscillation frequency.

If we want a low frequency, we want the capacitor to charge slowly. Key1 is the lowest key of the piano, so it has the most resistors in the chain. When power is applied to Key1, it has to go through a lot of different resistors to get to the Timer. When power is applied to Key2, it has slightly less resistance, and therefore charges C5 faster, resulting in a higher frequency. Key12 has the least resistance, resulting in the least frequency.

The lower half of resistors, R11 - R14 allow us to change the *discharge* resistance between 0 and 13.2kOhm, providing even more adjustment (to limit the maximum frequency) of the timer between different keyboards. -->

<!-- Helpful links: -->
<!-- https://www.youtube.com/watch?v=TTQnhIkw4Bk -->
