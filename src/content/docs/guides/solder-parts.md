---
title: "Electronic parts for your first PCB"
description: "What common parts such as resistors, capacitors and LEDs do."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://solder.hackclub.com/parts"
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
order: 12
languages: []
ysws: solder
difficulty: beginner
time: "10 minutes"
finish: false
changed: improved
---

In electronics, we deal with two main values: voltage (V), which is the difference of potential between two points (think of the force pushing electrons to go from one point to another), and current (I), which is the amount of electrons passing through a given point.

In the beginner world, there is always a common ground, called VSS, GND or 0V. It’s the point that all other voltages are measured from. If you connect a point that has 5V to GND, current flows from 5V to GND.

Now onto the components!

### Resistors

-   [SparkFun explainer](https://learn.sparkfun.com/tutorials/resistors/all)

One of the fundamental parts of electrical design is resistors, which are used to limit the current flow. They are used in places where we want to stop a component from taking too much electricity, getting hot and burning out. Each resistor has a certain resistance value, measured by ohms (Ω).

How much current they let through follows the formula R = V / I, which is also known as Ohm’s law.

If you put two resistors in series, their resistance adds up: it is equivalent to one resistor that has the resistance of the sum of the two original resistors. When two or more resistors are parallel, their total resistance is given by the formula 1/Rtotal = 1/R1 + 1/R2 + 1/R3 + …

![A resistor](https://cdn.hackclub.com/01a29d45-a835-74f6-803a-c93c7ab81eaa/resistor.png)

### Photoresistor

Photoresistors are basically the same as resistors, but their resistance decreases when they are subject to light, and increases when they are in the dark.

![A photoresistor](https://cdn.hackclub.com/01a29d45-a8bf-79bc-9367-64ad76bdd917/photoresistor.png)

### Capacitors

Capacitors are like tiny batteries, they charge up when you apply a voltage across them, and give the energy back when the voltage outside drops below their own. That’s why you often see one next to a chip: it smooths out short dips in the power.

![Two capacitors](https://cdn.hackclub.com/01a29d45-a94a-74b5-ad64-b48858ebb872/capacitor.png)

### Buttons

Buttons! Press ‘em and they will conduct a current. Many of them have 4 pins, but these are connected in pairs, so it’s really only 2.

![A push button](https://cdn.hackclub.com/01a29d45-a9ca-705a-990c-5cbf17f5926b/button.png)

### Vibration motors

Vibrates when current is passed through! A motor needs more current than a chip pin can give, so switch it with a transistor.

![A vibration motor](https://cdn.hackclub.com/01a29d45-ab35-7fd4-8980-a1a3b0e666fc/motor.png)

### Potentiometer

Potentiometers have 3 terminals, and act as a variable resistor. Between the two outer pins, the resistance always stays the same. The pin in the middle is special: when you turn the knob, the resistance between it and each end changes. If you want adjustable resistance, just wire up one end of the potentiometer, and use the middle pin as output.

![A potentiometer](https://cdn.hackclub.com/01a29d45-abdf-7b3f-b637-6201e8781a11/potentiometer.png)

### Transistors

A transistor lets a small current switch a bigger one on and off. It’s kind of like a valve, but instead of controlling water it controls electricity. This guide is about the common kind, called a bipolar transistor. It has three pins: the base, the collector and the emitter. (Another kind, the MOSFET, calls its pins gate, drain and source.)

There are two types:

- **NPN:** current flows from the collector to the emitter when the base is about 0.7V higher than the emitter. When the base is at the same voltage as the emitter, the transistor is off. You usually put it between your part and GND.
- **PNP:** the other way round. Current flows from the emitter to the collector when the base is about 0.7V lower than the emitter. You usually put it between the power and your part.

Always put a resistor in front of the base, for example 1kΩ. Between the base and the emitter, a transistor works like a diode, so without a resistor far too much current flows there and it burns out.

A small current into the base allows a current that is around 100 times bigger from the collector to the emitter. So 1mA at the base can switch about 100mA. Don’t let your circuit depend on the exact number, because it changes from part to part and with the temperature.

![A transistor](https://cdn.hackclub.com/01a29d45-ace5-7faf-bd68-542ba0b9552b/transistor.png)

### Diodes

Diodes are simple components that only allow electricity to flow in one direction. When you see a diode on the schematic, it is often represented with a small triangle with a bar, and electricity can only flow in the direction the triangle points. On the part itself, a line marks the end with the bar, called the cathode.

![A diode](https://cdn.hackclub.com/01a29d45-ad87-7b7e-a71c-61544ed1eab6/diode.png)

### LEDs

LEDs are diodes that light up when electricity flows through them. That’s where the name comes from: Light Emitting **Diode**. Always add a resistor on one side, so the LED doesn’t burn out. 220Ω to 330Ω is a good start at 5V.

Since it’s a diode, it does matter which way round you wire it. The triangle in the symbol points _towards_ ground:

- **Anode (+):** the longer leg. It goes to the power, through the resistor.
- **Cathode (−):** the shorter leg, next to the flat side of the LED. It goes to ground. In KiCad, it’s pin 1 and has the letter K.

If you put it in backwards, nothing breaks. It just stays dark.

![An LED](https://cdn.hackclub.com/01a29d45-ae74-7c52-bd53-7946bb9e72d1/led.png)

### 555 Timer

The 555 timer is an integrated circuit (IC), used to generate oscillations and pulses within circuits.

It has multiple operating modes, but the most common is the astable mode, where it switches its output on and off at a steady pace, like a clock.

You can make a lot of cool things with this, and [Blinky Board](/guides/blinky-board-kicad/) shows you how to build a board with one. [Here](https://www.build-electronic-circuits.com/555-timer/) is an article with a few examples.

![A 555 timer chip](https://cdn.hackclub.com/01a29d45-af15-7248-aadf-2ed74555e58d/555timer.png)
