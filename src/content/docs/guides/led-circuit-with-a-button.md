---
title: "Build an LED circuit with a button"
description: "Learn breadboards, voltage, current and resistors by building a button-controlled LED in Tinkercad."
type: guide
authors:
  - { name: "Tanishq Goyal", github: "TaniWanKenobi" }
source: "https://github.com/hackclub/fallout/blob/main/docs/guided-projects/led-workshop.mdx"
ysws: fallout
topics: [Hardware]
languages: []
difficulty: beginner
time: "1 hour"
finish: false
imported: true
changed: improved
---

By the end of this tutorial, you'll have a button that lights an LED only while you press it. Then we'll make the same button control several LEDs. We're building this in [Tinkercad Circuits](https://www.tinkercad.com/circuits), so you can try it without any hardware.

## Meet the breadboard

A breadboard lets you build circuits **without soldering**. In the middle, each group of five holes on one side of the center gap is connected. The group across the gap is separate, even if it has the same row number. The long rails along the edges carry power and ground. Hover over a hole in Tinkercad to see which other holes connect to it.

![Breadboard Annotated](https://cdn.hackclub.com/019d1727-d909-7ddc-8dc8-01e7eed06d3f/image.png)

---

## Power your first LED

1. Sign in to Tinkercad and create a new circuit under **Circuits**.
2. Drag a **Breadboard Small** into the workspace.

   ![Breadboard component](https://cdn.hackclub.com/019d1727-e045-76dc-a18c-8a6c50b83c34/image.png)
3. Add a **Power Supply**. Leave the simulation stopped and set the voltage to **5 V**.

   ![Power Supply component](https://cdn.hackclub.com/019d1727-e2a1-73bc-93a3-998226c4e601/image.png)
4. Wire the positive output to the red rail and the negative output to the blue or black rail on the same side of the breadboard. We'll call that negative rail ground.

   ![Wired breadboard](https://cdn.hackclub.com/019d1727-e4f0-7d0d-ac19-417ce88aa4b9/image.png)
5. Place a red LED with its two legs in different groups of five. Connect the short leg (cathode) to the ground rail. Place a **220 Ω** resistor between the red rail and the group containing the long leg (anode). Check that the resistor's unit is Ω.

   ![LED and resistor wired](https://cdn.hackclub.com/019d1727-e754-728d-95bb-c0bc81c5638c/image.png)

Trace the circuit from the red rail through the resistor and LED to the ground rail. There shouldn't be a wire directly from the positive rail to the LED.

**Here's what's happening here:**

### 1. Power to the power rail

You're taking the **positive output** of your power supply and connecting it to the **red power rail** on the breadboard. This rail becomes the source of **voltage** for the entire circuit.

### 2. Ground to the ground rail

You're connecting the **ground (GND)** of your power supply to the **blue/black rail** on the breadboard. This rail becomes the **return path** for the circuit.

### 3. Resistor from power rail to LED

You place a **resistor** between the power rail and the LED's positive leg. The resistor's job is to **limit current** so the LED doesn't burn out.

### 4. LED gets voltage

The LED's **anode (long leg)** connects to the resistor, which connects to the power rail. This means the LED receives **voltage**, the electrical "push" that makes current flow.

### 5. LED ground

The LED's **cathode (short leg)** goes to the **ground rail**, completing the circuit.

---

## Electricity Basics

### What "ground" actually means here

Ground is the **reference point** for the entire circuit. Think of it as the **zero level** that everything else is measured against.

- Voltage is a difference between two points. We often use ground as one of them.
- Conventional current flows from the positive terminal, through the resistor and LED, back to the negative terminal.
- Break that path and the LED goes out.

### What voltage is, and why it matters

Voltage is the **electrical pressure** that pushes electrons through the circuit.

- Higher voltage = stronger push
- Lower voltage = weaker push

For an LED:

- Too **low** voltage → LED won't turn on
- Too **high** voltage → LED tries to pull too much current and burns out

Voltage matters because every component is designed to operate within a certain range.

[Check this for more information!](https://battlebornbatteries.com/what-are-volts/)

![Low voltage](https://cdn.hackclub.com/019d1727-ec23-73ad-9ac5-0373f6347d5d/image.png)

### What current is, and why it matters

Current is the **amount of electrical flow** through the circuit.

- Voltage is the push
- Current is the flow caused by that push

A small increase in voltage across a lit LED can cause a large increase in current. Too much current can damage it. A series resistor takes up some of the supply voltage and limits the current.

## How can I calculate the value I need on my resistor?

Great question!

You only need **three numbers**:

1. **Supply voltage** (what your power source provides)
2. **LED forward voltage** (how much voltage the LED "drops")
3. **Target LED current** (we'll use 20 mA as an example in this simulation)

![Resistor formula](https://cdn.hackclub.com/019d172b-7dbf-735d-8073-1cbba9bfae6c/image.png)
![LED resistor calculator](https://cdn.hackclub.com/019d172b-804e-713d-a111-8e0e22c9f958/image.png)

For a red LED, let's assume a forward voltage of 2 V. That's an example value. If you change the LED, check its forward voltage and rated current before doing the calculation again.

```
R = (V_supply − V_f) / I

Plug in the values:

R = (5V − 2.0V) / 20mA
R = 3V / 0.02A
R = 150Ω
```

That gives us 150 Ω for 20 mA in this example. A larger resistance means less current. With our **220 Ω** resistor, the estimate is 3 V ÷ 220 Ω, or about **14 mA**. Click the resistor to check its value.

![Resistor value setting](https://cdn.hackclub.com/019d172b-8501-7377-bf05-1fa462d5c6aa/image.png)

Now click "start simulation," and watch it work!

![Simulation running](https://cdn.hackclub.com/019d172b-8794-7b0b-863d-ecf07bfbce57/image.png)

---

## Part 1: Single LED Controlled by a Button

### Goal

- The LED is **off** when the button is not pressed
- The LED turns **on** only while the button is pressed

---

### Put the button in series

1. Stop the simulation. Add a **Pushbutton** so it straddles the breadboard's center gap.
2. Remove the direct connection from the red rail to the resistor. If the resistor leg itself is in the rail, move that leg to an unused group of holes.
3. Connect the red rail to one button terminal. Wire the diagonally opposite leg to the now-free end of the resistor. Leave the LED and ground connection alone.

```text
+5 V → button → 220 Ω resistor → LED anode → LED cathode → ground
```

![Button added](https://cdn.hackclub.com/019d172b-8a2b-723f-90e5-581fd86a4d5c/image.png)

The [four legs come in two connected pairs](https://learn.adafruit.com/adafruit-arduino-lesson-6-digital-inputs/push-switches). Pressing the button connects the two pairs together. Choosing opposite corners gives us one leg from each pair.

![Push button pinout](https://cdn.hackclub.com/019d172c-f758-73ba-b938-688cd157466c/push-button-pinout.gif)

*Note: this diagram is flipped 90 degrees!*

![Button circuit](https://cdn.hackclub.com/019d172d-c146-76e2-9d66-7e31f4251c04/image.png)

Start the simulation. Press and hold the button, then let go. If the LED stays on, look for a wire bypassing the button or both wires attached to the same connected pair.

---

### What's Happening in the Circuit

- When the button is not pressed, the circuit is open and no current flows
- When the button is pressed, the circuit closes and current flows through the resistor and LED
- The LED lights because current is allowed to flow

You are controlling current flow, not the LED directly.

---

### If the Circuit Does Not Behave as Expected

Try checking:

- Are the LED's two pins connected to different nodes?
- Is the resistor in series with the LED?
- Is the button actually between the power source and the LED?
- Is ground connected?

Use **Start Simulation** to observe changes as you adjust connections.

Here's how my breadboard looked in real life!

![Real breadboard assembly](https://cdn.hackclub.com/019d172e-5d47-701f-9471-5a9233d0a2b9/img_0464_360.gif)

---

## Part 2: Expanding to Multiple LEDs

Now you will **build on the same circuit**.

### New Goal

- Pressing the button turns **multiple LEDs on**
- Releasing the button turns **all of them off**

---

### Important Rule

Each LED must have **its own resistor**.


![Don't share resistors](https://cdn.hackclub.com/019d172e-e12a-7d91-a64d-02bafdc2f0a0/image.webp)

> **Don't do this!** Sharing a single resistor across multiple LEDs causes uneven current distribution. LEDs have slightly different forward voltages, so one will hog more current than the others, burn brighter, and burn out faster. In the worst case, it can damage all the LEDs in the group.

---

### How to Expand the Circuit

- Keep the button exactly as it is
- From the button's output, create **multiple parallel paths**, each containing:
  - One resistor
  - One LED
  - A return to ground

For the second branch, connect another 220 Ω resistor to the **switched** end of the button. Its other end goes to the anode of a second red LED in a fresh group of holes. Connect that LED’s cathode to ground. Start the simulation and press the button. Both LEDs should light and go out together.

---

## Want light to shine through a board?

On your own circuit board, an LED can sit on the back and shine through to the front. That kind is called a **reverse-mount LED**. Leave a window free of copper on every layer where the light should come through, and try it on a small sample first, because some boards let more light through than others. [PCB art](/guides/pcb-art/) shows how to draw shapes that light up like this.

These are the basics of a breadboard!
