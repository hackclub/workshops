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
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
---

[← back to home](https://solder.hackclub.com/) 

# Learn about Parts

* * *

In electronics, we deal with two main units: voltage (V), which is the difference of potential between two points (think of the force pushing electrons to go from one point to another), while current (I) is the amount of electrons passing through a given point.

In the beginner world, there is always a common ground, called VSS, GND or 0V. It’s a point where there is no potential, so all the electrons want to go there. Thus if you connect a point that has 5V to GND, electrons will naturally flow from 5V to GND.

Now onto the components! All these come in the kit.

### Resistors

-   [SparkFun explainer](https://learn.sparkfun.com/tutorials/resistors/all)

One of the fundamental parts of electrical design is resistors, which are used to limit the current flow. They are used in places where we want to stop components from using up too much electricity, and getting hot then burning itself. Each resistor has a certain resistance value, measured by ohms (Ω).

They are characterized by it’s resistance, given by the formula R = V / I, which is also known as Ohm’s law.

If you put two resistors in series, their resistance combine: It is equivalent to one resistor that has the resistance of the sum of the two original resistors. When two or more resistors are parallel, their total resistance is given by the formula 1/Rtotal = 1/R1 + 1/R2 + 1/R3 + …

![part](https://cdn.hackclub.com/01a29d45-a835-74f6-803a-c93c7ab81eaa/resistor.png)

### Photoresistor

Photoresistors are basically the same as resistors, but their resistance decreases when they are subject to light, and increases when they are in the dark.

![part](https://cdn.hackclub.com/01a29d45-a8bf-79bc-9367-64ad76bdd917/photoresistor.png)

### Capacitors

Capacitors are like tiny batteries, they charge up when you apply a voltage across them, and their internal voltage increase. And discharge when the outside voltage is lower then their internal voltage.

![part](https://cdn.hackclub.com/01a29d45-a94a-74b5-ad64-b48858ebb872/capacitor.png)

### Buttons

Buttons! Press ‘em and they will conduct a current. They have 4 pins, but each pair is actually connected together so it’s actually 2 pins.

![part](https://cdn.hackclub.com/01a29d45-a9ca-705a-990c-5cbf17f5926b/button.png)

### Vibration motors

Vibrates when current is passed through! Use potentiometers or resistors to limit their speed.

![part](https://cdn.hackclub.com/01a29d45-ab35-7fd4-8980-a1a3b0e666fc/motor.png)

### Potentiometer

Potentiometers have 3 terminals, and act as a variable resistor. By connecting the two ends, they act as a constant resistor, but the pin in the middle is special, it has variable resistance from one end of the potentiometers to the middle pin. If you want adjustable resistance, just wire up one end of the potentiometer, and use the middle pin as output.

![part](https://cdn.hackclub.com/01a29d45-abdf-7b3f-b637-6201e8781a11/potentiometer.png)

### Transistors

A transistor is a device that allows you to use change in voltage to switch things on and off. They are kind of like a valve, but instead of controlling water they control electricity. They are divided into NPN and PNP types, and they have three pins, called emmiter, collector and base (also called gate).

In the case of a NPN transistor, the emmiter is where the electrons exits, the collector where the electrons enters. The gate is basically the switch. If the voltage on the gate is higher then on the emitter, the transister will allow electricity to pass. Inversly, if the the voltage gate is lower or equal to the emitter, the transistor will not allow electrons to pass.

But the switches are not perfect, electricity will also conduct from the gate to the emitter, so if you don’t put a resistor on the gate, you might cause a short circuit. The current allowed to pass through the gate is also important. Each amp of current that can pass through the gate will generally allow ~100 amps of electricity to pass from the collector to the emitter. Calculate the current on the gate with ohms law! Also don’t make your circuit depend too much on this, the 100 will change to 60 or 140 depending on temperature!

The PNP transistor is the inverse of a NPN transistor: The base needs to be at a lower voltage than the emitter for electricity to flow. When the base is at the same voltage as the emitter, it doesn’t allow any electricity to pass through.

![part](https://cdn.hackclub.com/01a29d45-ace5-7faf-bd68-542ba0b9552b/transistor.png)

### Diodes

Diodes are simple electrical components that only allows electricity to flow in one direction. When you see a diode on the schematic, it is often represented with a small triangle with a bar, which represents that electricity can only flow in the direction the triangle is pointing to.

![part](https://cdn.hackclub.com/01a29d45-ad87-7b7e-a71c-61544ed1eab6/diode.png)

### LEDs

LEDs are the same as diodes (They are called Light Emitting **Diodes** after all), but they emit light when electricity flows through it! Remeber to add a 220 ohm resistor on one end, so the LED doesn’t burn itself.

Since it is a diode, it does matter which way you wire it. The triangle part should be pointing _towards_ ground, so here, the first pin should be connected to ground and the second pin should be connected to the power source.

![part](https://cdn.hackclub.com/01a29d45-ae74-7c52-bd53-7946bb9e72d1/led.png)

### 555 Timer

The 555 timer is an integrated circuit (IC), used to generate oscillations and pulses within circuits.

It has multiple operating modes, but the most common is the astable mode, where it basically acts as an oscillator/clock, where it generates steady signals.

You can make a lot of cool things with this! [Here](https://www.build-electronic-circuits.com/555-timer/) is an article with a few examples.

![part](https://cdn.hackclub.com/01a29d45-af15-7248-aadf-2ed74555e58d/555timer.png)

On this page
