---
title: "Two-sided boards and copper pours"
description: "Route on both sides of a PCB and fill the empty copper."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://solder.hackclub.com/advanced-tutorial"
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
order: 13
languages: []
difficulty: intermediate
time: "30 minutes"
finish: false
imported: true
---

[← back to home](https://solder.hackclub.com/) 

# Advanced Tutorial

* * *

## Front and Back Layers

The PCBs we are making has 2 layers. You can tell if a pad or trace is on the front or back by it’s color: Red means front and blue means back.

![drawing](https://cdn.hackclub.com/01a29d45-a232-70fc-b35a-c2e225d3a00c/frontback.png)

You can also place components on both sides. To change the side which a component is on, click F. If you want to start drawing from the other side, click V and draw your traces normally. At last, traces can also switch sides in the middle of routing: press V to add a via, which will take your trace to the other side of the board.

![A board with a battery holder, two LEDs and two resistors, all routed](https://cdn.hackclub.com/01a29d45-a33d-78bb-8703-f566238217ca/multiside.png)

In the PCB above, we can see that the battery holder is blue, so it’s on the backside. The text of the resistors are of a darker yellow, so they are also on the back side.

## Ground Pours

Routing all that GND traces is getting booring. How about we fill all the empty space with copper and get done with it?

Select _Draw Filled Zones_ on the right, and press on one end of your board to start drawing. You will be prompted a menu, where you should check both “F.Cu” and “B.Cu”. On the Net menu, select GND and press ok. Now you can continue drawing a area around your PCB!

![A copper zone around the board, with the Copper Zone Properties window open](https://cdn.hackclub.com/01a29d45-a40b-70be-8d2b-e4986c3dc6b4/pour.png)

After that’s done, press B to fill your zone, and voila! Your ground pour is done, and you won’t need to route your ground.

Just one last thing: Press Control+Shift+X and place some vias all around your ground pour to conntect both sides of your board.

## Keychain Hole

If you want to add a keychain hole to the PCB, press control+shift+x to place a via, then press E and enter 5 for via hole, and 5.5 for via diameter! Now you have a plated hole :D

On this page
