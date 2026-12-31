---
title: "EasyEDA Tutorial"
description: "Draw a cat-shaped PCB with two LEDs and a coin cell in EasyEDA Standard, then export the fabrication files."
type: guide
authors:
  - { name: "acon", github: "acornitum" }
credits:
  - { name: "Solder", for: "Hack Club's PCB program, the source of this guide", url: "https://github.com/hackclub/solder" }
source: "https://github.com/hackclub/solder/blob/main/src/pages/easyeda-tutorial.md"
license: MIT
ysws: solder
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
order: 2
difficulty: beginner
time: "1 hour"
imported: true
changed: improved
---


Open [EasyEDA](https://easyeda.com/) and choose the **Standard** online editor. We're making a cat-shaped board with two LED eyes! Both light up when you insert the coin cell.

### Making the Schematic

A schematic is basically a diagram of the electrical circuit that expresses what parts you use and how they are connected via wires.

Note _where_ you place your parts in the schematic doesn't convey IRL positioning - place it where it's convenient!

Click **New Project**, give it a name and open a new schematic.

![EasyEDA's start page with New Project outlined](https://cdn.hackclub.com/01a2b488-3f95-7fb1-86d5-3d506e6be6a7/easyeda-make-project.png)

Open the Common Library on the left. Find the resistor, click the triangle in its bottom right corner and select **R-Axial-0.6**. Place two and set both values to **1 kΩ**, as in the schematic below.

![EasyEDA's Common Library with the R_AXIAL-0.6 resistor selected](https://cdn.hackclub.com/01a2b488-4f97-79c3-a6b3-c20907b0656f/easyeda-add-resistor.png)

Add two red **LED-TH-5mm** LEDs the same way. Press R to rotate parts.

For the battery holder, open **Library**, select LCSC and search for **C964834**. Check that the part is **MY-2032-12-R**, then click **Place**.

![The EasyEDA library with C964834 found under LCSC and the Place button](https://cdn.hackclub.com/01a2b488-5dd1-7a2b-a32e-55882c82a872/easyeda-add-bat.png)

Your schematic should look something like this when you're done!

![A battery holder, two resistors and two LEDs on the schematic](https://cdn.hackclub.com/01a2b488-6d25-7343-9261-541bf396ed96/easyeda-sch.png)

We're using a 3 V CR2032 coin cell. In the symbol shown, pin 1 is positive and pin 2 is negative. Keep loose coin cells away from children. Swallowing one is a medical emergency.

Time to add wires! Each LED has its own resistor to limit the current. Make two parallel branches.

- Connect pin 1 to R1, then R1 to the anode of LED1. Connect the cathode (the bar on the symbol) back to pin 2.
- Repeat with R2 and LED2, using the same battery pins.

To do this, hover your mouse over one end of a symbol, press W and click on it to start wiring. Drag the wire around and wire your parts together. You should have something like this:

![The battery holder, resistors and LEDs wired together in the EasyEDA schematic](https://cdn.hackclub.com/01a2b488-781a-79ef-abe6-570327018977/easyeda-sch1.png)

Save the schematic - you're done with it! Now, onto the PCB!

### Making the PCB

Check the footprints against the parts you plan to use. Then click **Convert to PCB**.

![The Convert to PCB button in EasyEDA's toolbar](https://cdn.hackclub.com/01a2b488-86a5-7572-83e3-1ff342115f9f/easyeda-sch-to-pcb.png)

This PCB is a design of your IRL circuit board, so this time the placement of components will matter - where you place them is where they turn out on the final product, so think carefully where they should go!

Click on a component and you can drag them around, you can also press R to rotate. If you want to place a component on the back side, you can change its layer on the top right. Here is the placement I'm going with:

![The parts laid out on the board, with an arrow to the setting that moves a part to another layer](https://cdn.hackclub.com/01a2b488-904c-7207-aa3b-777145419650/easyeda-pcb1.png)

Remember to not block where the battery slides in with parts!

To give your board a custom shape, select the default rectangular board outline and delete it. In **Layers and Objects**, select **BoardOutLine**. Press W and draw one closed outline around all the parts, joining the last point to the first. I'm going for a cat-like shape!

![A cat-shaped board outline drawn on the BoardOutLine layer](https://cdn.hackclub.com/01a2b488-9ca6-7d41-b048-50a36a2bdc0c/easyeda-pcb2.png)

Great job! Now switch to **TopLayer**, press W and click a pad to start a track. Follow the thin line to the other pad on that connection.

![Starting a track from a pad with the wire tool in PCB Tools](https://cdn.hackclub.com/01a2b488-a773-7c73-b84c-feeee207855b/easyeda-pcb3.png)

If you need to change layers midway through a track, use a via to connect the copper on the two sides. You can also start a track on **BottomLayer**.

Continue until there are no thin white lines (called ratlines) on the screen! Because my design is simple, I only need to wire on one side. The final product should look something like this:

![The cat-shaped board with all of its tracks routed](https://cdn.hackclub.com/01a2b488-b2b1-7d9e-85f0-4dff2206e2d1/easyeda-pcb4.png)

Good work! You're almost done with the PCB. Let's run the design rule check (DRC) to catch layout errors. Double-check LED polarity separately. Press the DRC button on the top right to run it and the results will be on the left side. Make sure there are no more errors!

![The DRC button in EasyEDA's toolbar](https://cdn.hackclub.com/01a2b488-bb09-74db-bf06-1eb106fbe865/easyeda-drc.png)

If there are, please resolve them! Otherwise, it's time to pretty up the PCB! With the _Text_ button (Or press S) on the pcb tools menu you can add some text to the PCB:

![The Text button in PCB Tools](https://cdn.hackclub.com/01a2b488-cc40-771a-acaf-82c273ed6c7e/easyeda-text.png)

Be sure to select the layer "TopSilkScreen" beforehand! After that, it's time for some graphics. Draw a picture or use an image you have permission to share, then open up File > Import > Image. Load a source image, and drag the sliders to tweak the output.

![EasyEDA's image import window with a cat drawing and its sliders](https://cdn.hackclub.com/01a2b488-d6f0-7e38-817e-3a75ec38df62/easyeda-art.png)

When you're satisfied, click insert image to PCB. Now look at the beautiful drawing you have on your PCB!

![The cat drawing on the finished board](https://cdn.hackclub.com/01a2b488-e22c-778b-915d-cf10c1f02778/easyeda-silkscreen.png)

If it's too big or too little, press M and use the ruler tool to measure the desired size. Now go back to the converter window, then change the output size to the measured size in the importer.

### Export your board

Run DRC again and save the board. Choose **File > Generate PCB Fabrication File (Gerber)** and generate the ZIP. Open the archive and look for the board outline, copper, solder mask, silkscreen and drill files. [EasyEDA's export guide](https://docs.easyeda.com/en/PCB/Gerber-Generate/) explains the filenames.

Open the files together in a Gerber viewer. Can you see one closed cat outline, a hole through each through-hole pad, and your drawing on the top silkscreen? Congrats on making your PCB!
