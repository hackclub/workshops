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
---

## Recommendation

If you are new to CAD, watch this beginner-friendly playlist [here](https://www.youtube.com/watch?v=t_yh_S31R9g&list=PLWuyJLVUNtc3kYxQQiOriVJiTbQ0qNBXh), especially the *Part Design* workbench section.

## Open FreeCAD

![Open FreeCAD](https://cdn.hackclub.com/01a2b5bd-60fd-7815-8b7b-70d838a4fd76/img_0.png)

Launch FreeCAD from your system. Ensure that you have an up-to-date version of FreeCAD.

## Create a New Parametric Body

![Create a New Parametric Body](https://cdn.hackclub.com/01a2b5bd-60fd-7815-8b7b-70d838a4fd76/img_0.png)

Create a new **Parametric Body**.

## Start the Bin Design

![Start the Bin Design](https://cdn.hackclub.com/01a2b5bd-61cc-72b9-a54a-8b76d09864ea/gf-design.png)

For this guide, we will be designing a 1x2 bin for holding SD cards and pens. We will be basing our design on the official [Gridfinity design specification](https://gridfinity.xyz/specification/).

## Create the Base Sketch

![Create the Base Sketch](https://cdn.hackclub.com/01a2b5bd-6288-7864-81c7-14fbc8404bd2/img_5.png)

![Create the Base Sketch](https://cdn.hackclub.com/01a2b5bd-631c-7eec-b164-a44c5d8299d7/img_4.png)

Create a new sketch by pressing the *New Sketch* button and selecting the top face (XY Plane).

## Set Bin Dimensions

![Set Bin Dimensions](https://cdn.hackclub.com/01a2b5bd-63c7-7d36-91d3-c396b2647d12/img_6.png)

Define the bin size according to your needs (e.g. 1x2). To calculate the width and length of the bin, multiply the number of units by 42mm. For example, a 1x2 bin would be (1 x 42) mm wide and (2 x 42) mm long.

## Extrude the Sketch

![Extrude the Sketch](https://cdn.hackclub.com/01a2b5bd-6486-76b1-9237-c46e654f574f/img_7.png)

Now that we have the base shape of the bin, we can extrude it to give it height. Use the *Pad* tool and set the desired height. It is recommended to set the height to multiples of 7mm + 4.4mm for the final height so it aligns with the Gridfinity specification.

## Fillet the Edges

![Fillet the Edges](https://cdn.hackclub.com/01a2b5bd-6548-7e1d-967d-a27a5161bb26/img_8.png)

Now, using the *Fillet* tool, select the four lateral edges of the bin, and apply a 3.75mm fillet to them.

## Top Lip

![Top Lip](https://cdn.hackclub.com/01a2b5bd-65e9-77c8-ac09-16366dd1b131/img_9.png)

Select the top face of the bin, and press the *Pocket* tool. Set the *Length* to 1.90 mm and the *Taper Angle* to -45º.

![Top Lip](https://cdn.hackclub.com/01a2b5bd-6668-75cd-b1ff-1d80551f94db/img_10.png)

![Top Lip](https://cdn.hackclub.com/01a2b5bd-6700-74fd-92ce-a05708022077/img_11.png)

Then, on the resulting face, create a new *Pocket* of 1.8mm and 0º.

![Top Lip](https://cdn.hackclub.com/01a2b5bd-67cd-74aa-b840-135efbbdf188/img_12.png)

Finally, create another *Pocket* of 0.7mm and -45º. This will create the characteristic lip of the Gridfinity bins.

## Bottom of the Bin

![Bottom of the Bin](https://cdn.hackclub.com/01a2b5bd-6887-767b-801d-616e7fee8408/img_13.png)

To create the bottom of the bin, select the bottom face, and create a new sketch. Then, using the *External Geometry* tool, click on the face, select the resulting edge, and using the *Offset* tool, create a 2.15mm offset.

![Bottom of the Bin](https://cdn.hackclub.com/01a2b5bd-691e-7643-a677-0e34fa5b340d/img_14.png)

Next, exit the sketch, and create a 2.6mm *Pocket*.

![Bottom of the Bin](https://cdn.hackclub.com/01a2b5bd-69cd-7d93-915b-29d9ab48bcc9/img_15.png)

![Bottom of the Bin](https://cdn.hackclub.com/01a2b5bd-6a92-7c62-8a17-a4a50be03507/img_16.png)

After that, click the face again and create a new sketch. Create a rectangle (37.7 x 2.15 mm) in the middle of the body, as shown in the image. Then, exit the sketch and create a 2.6mm *Pocket*.

![Bottom of the Bin](https://cdn.hackclub.com/01a2b5bd-6b24-7cc7-9590-ac408302ccbe/img_17.png)

![Bottom of the Bin](https://cdn.hackclub.com/01a2b5bd-6bb6-7974-a303-1b5820dba2ad/img_18.png)

![Bottom of the Bin](https://cdn.hackclub.com/01a2b5bd-6c95-7a19-a82e-8f0d435ec90c/img_19.png)

Next, fillet the lateral edges of the squares you just created with a radius of 1.6mm; chamfer the top faces of the squares with 0.8mm; and finally, create a 2.14mm chamfer on the next face.

## Magnet and Screw Holes

![Magnet and Screw Holes](https://cdn.hackclub.com/01a2b5bd-6d69-72a7-a0cd-9fda87b46961/img_20.png)

![Magnet and Screw Holes](https://cdn.hackclub.com/01a2b5bd-6e42-7562-9b45-9120fbf7e1e6/img_21.png)

To add the magnets and screw holes, select the bottom square face, and create a new sketch. Then, using the *Circle from Center* tool, create a 6.5mm circle with its center 4.8mm away from the square's edge. Use *Pocket* with a depth of 2mm, then select the hole face you just created and press the *Hole* tool. Set the *Diameter* to 3mm and the *Depth* to 2.75mm.

![Magnet and Screw Holes](https://cdn.hackclub.com/01a2b5bd-6f37-7347-bbd6-ab600339ac07/img_22.png)

Finally, using the *Linear Pattern* tool, select both the magnet and screw hole features and set both direction spacings to 26mm.

## Base Bin Complete

Your base bin is now complete. You can stop following the guide here and start customizing your bin by adding dividers, holes, or any other feature you want, or you can continue following the guide if you would like to see how to do so.

## SD Card Holes

![SD Card Holes](https://cdn.hackclub.com/01a2b5bd-6fc6-75dc-a983-0f25bc38b84f/img_23.png)

![SD Card Holes](https://cdn.hackclub.com/01a2b5bd-706b-7183-aee1-93ceae0f4164/img_24.png)

To add the SD card holes, first select the top face of the bin and create a new sketch. Then, create a 2.4 x 21mm rectangle that is 1.5mm away from the borders.

Then, use the *Linear Pattern* tool to create a total of 8 occurrences.

## Pen Holes

![Pen Holes](https://cdn.hackclub.com/01a2b5bd-716b-739d-8a7f-e9d289bc0b10/img_25.png)

To add the pen holes, the process is the same as for the SD card holes, but instead of a 2.4 x 21mm rectangle, create a 12mm diameter circle that is 1.5mm away from the borders.
