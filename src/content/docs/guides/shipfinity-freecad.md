---
title: Design a Gridfinity Bin in FreeCAD
description: Design a 1x2 Gridfinity bin step by step in FreeCAD, from the base sketch to the lip and the holes.
type: guide
authors:
  - name: Hack Club
source: https://github.com/hackclub/shipfinity/blob/main/site/src/app/guide/freecad/page.tsx
license: none
ysws: shipfinity
topics: [CAD]
category: "Learn CAD"
languages: [FreeCAD]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
changed: rewritten
---

## Recommendation

If you are new to CAD, watch this beginner-friendly playlist [here](https://www.youtube.com/watch?v=t_yh_S31R9g&list=PLWuyJLVUNtc3kYxQQiOriVJiTbQ0qNBXh), especially the *Part Design* workbench section.

## Open FreeCAD and create a body

Launch FreeCAD from your system. Use version 1.1 or newer, since some tools below work differently in older releases. (FreeCAD now numbers releases by year, such as 26.3, and those are newer than 1.1.)

![FreeCAD start page with the Parametric Body button under New File](https://cdn.hackclub.com/01a2b5bd-60fd-7815-8b7b-70d838a4fd76/img_0.png)

On the start page, create a new **Parametric Body**.

## Start the Bin Design

![Gridfinity design reference sheet with bin, base profile, height unit and stacking lip dimensions](https://cdn.hackclub.com/01a2b5bd-61cc-72b9-a54a-8b76d09864ea/gf-design.png)

For this guide, we will be designing a 1x2 bin for holding SD cards and pens. We will be basing our design on the [Gridfinity design reference](https://gridfinity.xyz/specification/). Keep the sheet above handy: most of the numbers in this guide come from it.

## Create the Base Sketch

![Tasks panel with an arrow pointing at New Sketch](https://cdn.hackclub.com/01a2b5bd-6288-7864-81c7-14fbc8404bd2/img_5.png)

![Select attachment panel with the XY-plane chosen](https://cdn.hackclub.com/01a2b5bd-631c-7eec-b164-a44c5d8299d7/img_4.png)

Create a new sketch by pressing the *New Sketch* button and selecting the **XY-plane**.

## Set Bin Dimensions

![Rectangle sketch with one corner at the origin and dimensions on two sides](https://cdn.hackclub.com/01a2b5bd-63c7-7d36-91d3-c396b2647d12/img_6.png)

Draw a rectangle with the lower-left corner on the origin, then use dimension constraints to set its size. Grid squares are 42mm apart, but a bin is 0.5mm smaller than the space it covers, so that neighbouring bins don't jam: multiply the number of units by 42mm, then subtract 0.5mm. Our 1x2 bin is **41.5 mm** wide and **83.5 mm** long. (The screenshot shows 42 x 84, which leaves no gap, so use the smaller numbers.) Close the sketch.

## Extrude the Sketch

![Pad parameters with Length set to 46.40 mm](https://cdn.hackclub.com/01a2b5bd-6486-76b1-9237-c46e654f574f/img_7.png)

Now that we have the base shape of the bin, we can extrude it to give it height. Use the *Pad* tool and set the *Length* to **46.4 mm**. Gridfinity heights come in units of 7mm, plus 4.4mm for the stacking lip on top. This bin is 6 units tall: 6 x 7 + 4.4 = 46.4. If you want a different height, use the same sum.

## Fillet the Edges

![Box with its four vertical edges selected and the fillet radius set to 3.75 mm](https://cdn.hackclub.com/01a2b5bd-6548-7e1d-967d-a27a5161bb26/img_8.png)

Now, using the *Fillet* tool, select the four vertical edges of the bin (hold Ctrl to select several), and apply a **3.75mm** fillet to them.

## Top Lip

The lip is what another bin sits in when you stack them. It is cut in three steps, each one starting from the floor left by the step before.

![Pocket preview on the top face with Length 1.90 mm and Taper angle -45](https://cdn.hackclub.com/01a2b5bd-65e9-77c8-ac09-16366dd1b131/img_9.png)

Select the top face of the bin, and press the *Pocket* tool. Set the *Length* to **1.9 mm** and the *Taper Angle* to **-45°**. The negative taper makes the walls slope inwards as they go down.

![The floor of the first pocket selected](https://cdn.hackclub.com/01a2b5bd-6668-75cd-b1ff-1d80551f94db/img_10.png)

![Second pocket with Length 1.80 mm and Taper angle 0](https://cdn.hackclub.com/01a2b5bd-6700-74fd-92ce-a05708022077/img_11.png)

Then, select the new floor and create a *Pocket* of **1.8mm** with a taper of **0°**.

![Third pocket with Length 0.70 mm and Taper angle -45](https://cdn.hackclub.com/01a2b5bd-67cd-74aa-b840-135efbbdf188/img_12.png)

Finally, select the floor again and create another *Pocket* of **0.7mm** and **-45°**. This will create the characteristic lip of the Gridfinity bins.

## Bottom of the Bin

The bottom of a bin has one stepped "foot" per grid square, which drops into the baseplate. Ours covers two squares, so it needs two feet.

![Bottom face sketch with a second outline 2.15 mm inside the first](https://cdn.hackclub.com/01a2b5bd-6887-767b-801d-616e7fee8408/img_13.png)

Select the bottom face and create a new sketch. Press the *Create external projection geometry* button (or press **G** then **X**) with construction mode switched off, and click the face. This copies its outline into the sketch as real geometry. Then select that outline, use the *Offset* tool and make a copy **2.15mm** inside it. You should end up with two outlines, one inside the other.

![Pocket preview removing a 2.6 mm deep ring around the edge of the bottom face](https://cdn.hackclub.com/01a2b5bd-691e-7643-a677-0e34fa5b340d/img_14.png)

Next, exit the sketch, and create a **2.6mm** *Pocket*. Only the ring between the two outlines should be cut away. If the preview removes the middle instead, the outer outline is still construction geometry: edit the sketch, select it and click *Toggle construction geometry*.

![Sketch with a rectangle across the middle of the bottom face, leaving two squares](https://cdn.hackclub.com/01a2b5bd-69cd-7d93-915b-29d9ab48bcc9/img_15.png)

![Pocket preview cutting the strip between the two squares](https://cdn.hackclub.com/01a2b5bd-6a92-7c62-8a17-a4a50be03507/img_16.png)

After that, click the bottom face again and create a new sketch. This time project its edges with construction mode on, so they are only guides. Draw a rectangle across the middle of the body, **37.2 mm** wide and **4.8 mm** tall, leaving a 37.2 mm square above and below it (the screenshot shows the numbers for a 42mm bin). Then, exit the sketch and create a **2.6mm** *Pocket*.

![Fillet on the four short vertical edges next to the middle gap](https://cdn.hackclub.com/01a2b5bd-6b24-7cc7-9590-ac408302ccbe/img_17.png)

Next, *Fillet* the four short vertical edges where the squares meet the middle gap, with a radius of **1.6mm**, so all the corners of both squares are round.

![Chamfer of 0.8 mm on the faces of both squares](https://cdn.hackclub.com/01a2b5bd-6bb6-7974-a303-1b5820dba2ad/img_18.png)

Select the flat faces of both squares and *Chamfer* them by **0.8mm**.

![Chamfer of 2.14 mm on the outer edge of the step around the bin](https://cdn.hackclub.com/01a2b5bd-6c95-7a19-a82e-8f0d435ec90c/img_19.png)

Finally, select the outer edge of the step, where the 2.6mm ledge meets the outside wall. The selection runs all the way around the bin. *Chamfer* it by **2.14mm**. That is just under the 2.15mm width of the ledge, so a sliver of flat face is left for FreeCAD to work with.

## Open up the middle gap

The baseplate has a ridge between its two squares, and it is taller than the 2.6mm gap cut so far, so the bin would rest on it instead of seating. Select the bottom face of one square and create a new sketch. Draw a rectangle **45 mm** wide and **4.8 mm** tall, with:

- its nearer long side **39.35 mm** from the sketch's horizontal axis, which is (83.5 - 4.8) / 2, so it lines up with the middle of the bin
- one short side **1.75 mm** outside the vertical axis, so it sticks out past both sides of the bin

*Pocket* it **4.75 mm** deep, the full height of the feet. This step has no screenshot. When it's done, you should see a notch through both long sides of the bin, between the two feet.

## Magnet and Screw Holes

![Sketch of a 6.5 mm circle 4.8 mm from two edges in each square](https://cdn.hackclub.com/01a2b5bd-6d69-72a7-a0cd-9fda87b46961/img_20.png)

To add the magnets and screw holes, select the bottom face of one square, and create a new sketch. Then, using the *Circle from Center* tool, draw a **6.5mm** circle in **each** square, with its center **4.8 mm** from each of the two nearest straight edges of the flat face left by the 0.8 mm chamfer, in the same corner of both. Use *Pocket* with a depth of **2mm**.

![Hole parameters with Depth 2.75 mm and Diameter 3.00 mm](https://cdn.hackclub.com/01a2b5bd-6e42-7562-9b45-9120fbf7e1e6/img_21.png)

Then hold Ctrl and select the floor of both new recesses, and press the *Hole* tool. Set the *Diameter* to **3mm** and the *Depth* to **2.75mm**.

![Linear pattern preview showing a hole in all four corners of both squares](https://cdn.hackclub.com/01a2b5bd-6f37-7347-bbd6-ab600339ac07/img_22.png)

Finally, using the *Linear Pattern* tool, select both the magnet and screw hole features. Set the first direction to the horizontal sketch axis and tick *Direction 2* for the vertical one. In both, choose *Spacing*, **26mm** and **2** occurrences. If the copies land off the bin, tick *Reversed* for that direction. You should now have a hole in all four corners of both squares.

## Base Bin Complete

Your base bin is now complete. You can stop following the guide here and start customizing your bin by adding dividers, holes, or any other feature you want, or you can continue following the guide if you would like to see how to do so.

## SD Card Holes

![Sketch of a narrow slot near one corner, 1.5 mm from the edges](https://cdn.hackclub.com/01a2b5bd-6fc6-75dc-a983-0f25bc38b84f/img_23.png)

To add the SD card holes, first select the floor inside the lip and create a new sketch. Then, create a **2.4 x 24.5mm** rectangle that is **1.5mm** from two of the inner edges, in one corner. A full-size SD card is 24mm wide and 2.1mm thick, so this leaves a little room (the screenshot shows 21mm, which is too short for one). Exit the sketch and *Pocket* it **15mm** deep.

![Linear pattern preview with 8 slots over a length of 30.4 mm](https://cdn.hackclub.com/01a2b5bd-706b-7183-aee1-93ceae0f4164/img_24.png)

Then, use the *Linear Pattern* tool to create a total of **8** occurrences. Choose the direction that steps across the narrow side of the slot, set *Mode* to *Extent* and the *Length* to **30.4mm**.

## Pen Holes

![Finished bin with a row of card slots and six round pen holes](https://cdn.hackclub.com/01a2b5bd-716b-739d-8a7f-e9d289bc0b10/img_25.png)

To add the pen holes, the process is the same as for the SD card holes, but instead of the rectangle, create a **12 mm** diameter circle at the other end of the bin. Place its center **7.5 mm** from each of the two nearest inner edges so there is a 1.5 mm gap around the circle. *Pocket* it **15mm** deep, then use *Linear Pattern* in two directions, with *Spacing* **15mm**: 2 holes across the bin and 3 along it.

Cards and pens stick up out of the top, so this bin is for your desk, not the bottom of a stack.

## Export for printing

Save your file. To 3D print the bin, select the **Body** in the model tree, choose **File > Export**, pick the STL mesh format and save. Open that file in your slicer. It's worth printing one bin and trying it in your baseplate before printing a batch.
