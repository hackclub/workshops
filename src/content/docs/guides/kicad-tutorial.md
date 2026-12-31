---
title: "KiCad Tutorial"
description: "Design a battery-powered board with two LEDs."
type: guide
authors:
  - { name: "cheyao", github: "cheyao" }
  - { name: "acon", github: "acornitum" }
  - { name: "Muhammad Irtaza", github: "Irtaza2009" }
  - { name: "Kieran Klukas", github: "taciturnaxolotl" }
  - { name: "Leo Wilkin", github: "leowilkin" }
  - { name: "krunchiekrunch", github: "krunchiekrunch" }
credits:
  - { name: "Solder", for: "Hack Club's PCB program, the source of this guide", url: "https://github.com/hackclub/solder" }
source: "https://github.com/hackclub/solder/blob/main/src/pages/tutorial.md"
license: MIT
ysws: solder
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
order: 1
difficulty: beginner
time: "1 hour"
imported: true
---

Design a battery-powered board with two LEDs. There are two parts of making this: first the schematic, then the PCB!

[Download and install KiCad](https://www.kicad.org/). Create a project in a new folder, give it a name and save it.

### Keyboard shortcuts

KiCad has a lot of keyboard shortcuts that are useful to know! Here's a list:

- a: add a component
- p: place an item (electric and ground)
- r: rotate item
- m: pick up item and move it
- g: grab the item and move it, including attached wires
- w: begin drawing a wire connection
- delete: delete item

### Making the Schematic

A schematic is basically a diagram of the electrical circuit that expresses what parts you use and how they are connected via wires.

Note _where_ you place your parts in the schematic doesn't convey IRL positioning - place it where it's convenient!

Click here to open the schematic editor:

![The KiCad start window with Schematic Editor outlined](https://cdn.hackclub.com/01a2b489-55de-7405-b46e-a5c3b396cc92/sch1.png)

Start by placing the first LED. In KiCad, press A to _add_ a part. A pop-up should appear; first, search for LED, then press _ok_ to add! Place it anywhere.

![The Choose Symbol window with an LED selected](https://cdn.hackclub.com/01a2b489-6097-79cd-b367-16153d7fca87/sch2.png)

Add a second LED, one battery cell (`Battery_Cell`) and two resistors (`R`). Press R to rotate items. It should look something like this when you're done!

![A battery cell, two LEDs and two resistors on the schematic](https://cdn.hackclub.com/01a2b489-7365-7282-a913-1aacfa3c41c9/sch3.png)

We're using CR2032s as batteries, which are 3V! So, on the + side of the terminal, it will be 3V, and on the opposite side, it will be ground.

Each LED needs its own resistor to limit the current. Set both resistor values to 220 Ω. Use two branches in parallel so each LED has a path back to the battery.

In each branch, connect the battery’s positive terminal to the LED’s anode. The bar on the LED symbol marks its cathode. Connect that end to a resistor, then connect the other end of the resistor to the negative battery terminal.

To do this, hover your mouse over one end of a symbol, and press W to start wiring. Drag the wire around and wire your parts together. You should have something like this:

![The battery, LEDs and resistors wired together](https://cdn.hackclub.com/01a2b48f-7868-7b40-9f82-ad5e63af41d5/sch4.png)

Great job! Now it's the time to associate footprints to the symbols. Footprints define what the copper connections on the physical PCB look like. There are two big types of component footprints: THT and SMD.

![A surface-mount footprint next to a through-hole footprint](https://cdn.hackclub.com/01a2b48f-c791-7fb8-b617-d598c9776b9a/tht-vs-smd.png)

Through-hole (THT) parts have leads that pass through the board. Surface-mount (SMD) parts attach to pads on its surface. Check the dimensions of the actual parts you plan to use before choosing their footprints.

We will be using THT footprints for the LEDs and resistors. The battery holder is an SMD part. Press the following button on the top bar of KiCad:

![The Assign Footprints button above the finished schematic](https://cdn.hackclub.com/01a2b48f-d71b-72a3-8ff3-90e1a89325ad/sch5.png)

You should be presented with a table of all the components you have placed. Press a symbol's row, find the corresponding footprint using the following table, search it up in the top bar and double click the right entry on the right hand side. Repeat this for each component.

| Symbol          | Footprint                                        |
| --------------- | ------------------------------------------------ |
| R               | R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal |
| LED             | LED_D5.0mm                                       |
| Battery_Cell    | BatteryHolder_Keystone_3034_1x20mm               |

![The Assign Footprints window with a footprint for each part](https://cdn.hackclub.com/01a2b491-d924-7386-a5be-d280c0211471/sch6.png)

After that, click _Ok_! Your schematic should look the same, but now the footprints are connected.

Save the schematic - you're done with it! Now, onto the PCB!

### Making the PCB

Now go back to the starting KiCad window, and press this button to open the PCB editor:

![The KiCad start window with the PCB Editor outlined](https://cdn.hackclub.com/01a2b491-e764-7998-8f08-05327ef3ab95/pcb1.png)

After that, click Update PCB from schematic at the top of the screen - this gets what you made in the schematic into the PCB:

![The Update PCB from Schematic button and its window](https://cdn.hackclub.com/01a2b492-b04d-7ae2-a8f3-07e27882af09/pcb2.png)

You should now have parts under your mouse, click anywhere to place them.

![The battery holder, LEDs and resistors placed on the empty board](https://cdn.hackclub.com/01a2b494-ac6c-7094-9b14-dc50acab740e/pcb3.png)

If you don't see any parts, but there are blue lines, expand the "Layer Display Options" menu on the right side and check "Normal".

![The Layer Display Options in the PCB Editor with Normal selected](https://cdn.hackclub.com/01a2b494-bdb8-7570-aa80-7f700dcba288/invisible.png)

This PCB is a design of your IRL circuit board, so this time the placement of components will matter - where you place them is where they turn out on the final product, so think carefully where they should go!

Click on a component and press M to drag them around, and press R to rotate. If you want to place a component on the back side, press F to flip. Here is the placement I'm going with:

![The parts arranged around the battery holder](https://cdn.hackclub.com/01a2b494-c793-79f2-a3fd-a04175e492f6/pcb4.png)

Remember to not block where the battery slides in with parts!

Now, go on the right menu bar, and select "Edge.Cuts". This is the outline of your board! Using the polygon tool, you can draw an outline for your board. I'm going for a cat-like shape!

I highly recommend drawing a more detailed SVG (ie: Figma), then import it in by File > Import > Graphics.

![A cat-shaped outline around the parts](https://cdn.hackclub.com/01a2b494-d0cc-7b72-b76a-40fffbfe8148/pcb5.png)

Great job! The only thing left is wiring the board. Click the wire symbol on the right sidebar, then click on any component pad. It should dim the entire screen, and show you which direction you need to go with a thin blue line and highlight the destination:

![Routing a trace from a pad, with everything else dimmed](https://cdn.hackclub.com/01a2b494-dae1-7521-b072-80ab8ba5f5c2/pcb6.png)

**Attention**! Wires and pads of different colors (except golden) can't be connected together directly! You must via to the other side.

If you want to start routing from the back side, select "B.Cu" on the right menu bar.

Continue until there are no thin blue lines (called ratlines) on the screen! Because my design is simple, I only need to wire on one side. The final product should look something like this:
![The cat-shaped board with all its traces routed](https://cdn.hackclub.com/01a2b494-e41b-71b5-bf1d-ea723398abc4/pcb7.png)

Open **Inspect → Design Rules Checker** and run the checks. Look for unconnected pads and clearance errors. Double-click each issue to locate it, correct it and rerun the check.

![The Design Rules Checker with no violations](https://cdn.hackclub.com/01a2b494-ebbe-7868-abf8-cff93903007d/pcb8.png)

If there are, please resolve them! Otherwise, it's time to pretty up the PCB! With the _Draw Text_ button on the right of the screen you can add some text to the PCB:

![The Draw Text button on the right of the PCB Editor](https://cdn.hackclub.com/01a2b494-f760-7cbf-9246-ac31fc1260ca/add-text.png)

Be sure to set the layer as "F.Silkscreen"! After that, it's time for some graphics. Choose a drawing you own or make one yourself, then open up Image Converter in KiCad. Load a source image, and drag the black white threshold slider on the right to tweak the output.

![The Image Converter with a drawing of a cat's face and the export settings outlined](https://cdn.hackclub.com/01a2b495-01cb-7258-b38c-b11a0780dbda/art.png)

When you’re satisfied, check _Footprint_ as the output format, then click _Export to Clipboard_ and paste in the PCB window. If you see "G\*\*\*" written on your drawing, just click on it and press delete. Now look at the beautiful drawing you have on your PCB!

![The board with the cat drawing on its silkscreen](https://cdn.hackclub.com/01a2b495-0b51-768d-b440-cba232b36d1b/silkscreen.png)

If it's too big or too little, press M and use the ruler tool to measure the desired size. Now go back to the converter window, then change the output size to the measured size and copy then paste again.

Lastly, we only need to generate the final fabrication file! Go back to the main KiCad window, and click "Plugin and Content Manager".

![The KiCad start window with Plugin and Content Manager outlined](https://cdn.hackclub.com/01a2b495-135d-7ae1-8dc0-81167e79d348/pcb9.png)

Search up "Fabrication Toolkit" and install it. Now go back to the PCB editor, you should see a new button appear, click it and click generate

![The Fabrication Toolkit button in the PCB Editor's toolbar](https://cdn.hackclub.com/01a2b495-198e-7cbf-8313-098e6ad0d88f/fabrication-toolkit.png)

Look for the ZIP file in the `production` folder inside your project. Before ordering, open the Gerber and drill files in KiCad’s Gerber Viewer and check the outline, pads and holes. The [ordering guide](/guides/jlcpcb-order-settings/) shows how to preview the board at the manufacturer.
