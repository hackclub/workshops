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

![Open FreeCAD](https://cdn.hackclub.com/01a2b67b-e7b8-7514-a1cb-41b6ac656781/img_0.png)

Launch FreeCAD from your system. Ensure that you have an up-to-date version of FreeCAD.

## Create a New Parametric Body

![Create a New Parametric Body](https://cdn.hackclub.com/01a2b67b-e7b8-7514-a1cb-41b6ac656781/img_0.png)

Create a new **Parametric Body**.

## Start the Bin Design

![Start the Bin Design](https://cdn.hackclub.com/01a2b67b-ec9c-7b86-b5bd-c7264aa6eda1/gf-design.png)

For this guide, we will be designing a 1x2 bin for holding SD cards and pens. We will be basing our design on the official [Gridfinity design specification](https://gridfinity.xyz/specification/).

## Create the Base Sketch

![Create the Base Sketch](https://cdn.hackclub.com/01a2b67b-e5fe-70f1-bfea-b037bd86ca2a/img_5.png)

![Create the Base Sketch](https://cdn.hackclub.com/01a2b67b-f197-7850-82be-dad4028a41a5/img_4.png)

Create a new sketch by pressing the *New Sketch* button and selecting the top face (XY Plane).

## Set Bin Dimensions

![Set Bin Dimensions](https://cdn.hackclub.com/01a2b67b-ead4-7084-883c-2082c7f24d7e/img_6.png)

Define the bin size according to your needs (e.g. 1x2). To calculate the width and length of the bin, multiply the number of units by 42mm. For example, a 1x2 bin would be (1 x 42) mm wide and (2 x 42) mm long.

## Extrude the Sketch

![Extrude the Sketch](https://cdn.hackclub.com/01a2b67b-ef49-7b7a-a6d9-eb0253df5b0e/img_7.png)

Now that we have the base shape of the bin, we can extrude it to give it height. Use the *Pad* tool and set the desired height. It is recommended to set the height to multiples of 7mm + 4.4mm for the final height so it aligns with the Gridfinity specification.

## Fillet the Edges

![Fillet the Edges](https://cdn.hackclub.com/01a2b67b-edd2-7171-ba20-93efaf25b50b/img_8.png)

Now, using the *Fillet* tool, select the four lateral edges of the bin, and apply a 3.75mm fillet to them.

## Top Lip

![Top Lip](https://cdn.hackclub.com/01a2b67b-f051-7b69-8d35-5b902222989e/img_9.png)

Select the top face of the bin, and press the *Pocket* tool. Set the *Length* to 1.90 mm and the *Taper Angle* to -45º.

![Top Lip](https://cdn.hackclub.com/01a2b67b-f485-704d-b13d-9b759ace0d83/img_10.png)

![Top Lip](https://cdn.hackclub.com/01a2b67b-f30f-78e1-b21f-fe1360edee62/img_11.png)

Then, on the resulting face, create a new *Pocket* of 1.8mm and 0º.

![Top Lip](https://cdn.hackclub.com/01a2b67b-f979-7a88-8123-20c91d84a871/img_12.png)

Finally, create another *Pocket* of 0.7mm and -45º. This will create the characteristic lip of the Gridfinity bins.

## Bottom of the Bin

![Bottom of the Bin](https://cdn.hackclub.com/01a2b67b-f7ef-7f76-ae49-ec78b63cf18f/img_13.png)

To create the bottom of the bin, select the bottom face, and create a new sketch. Then, using the *External Geometry* tool, click on the face, select the resulting edge, and using the *Offset* tool, create a 2.15mm offset.

![Bottom of the Bin](https://cdn.hackclub.com/01a2b67b-fb44-7e21-92e9-3471ac9f8484/img_14.png)

Next, exit the sketch, and create a 2.6mm *Pocket*.

![Bottom of the Bin](https://cdn.hackclub.com/01a2b67b-fcaa-7703-a6e1-a46390e555e3/img_15.png)

![Bottom of the Bin](https://cdn.hackclub.com/01a2b67b-e49f-78eb-8683-9f9051c4349c/img_16.png)

After that, click the face again and create a new sketch. Create a rectangle (37.7 x 2.15 mm) in the middle of the body, as shown in the image. Then, exit the sketch and create a 2.6mm *Pocket*.

![Bottom of the Bin](https://cdn.hackclub.com/01a2b67b-e556-78b9-a7bf-722e5e5c112f/img_17.png)

![Bottom of the Bin](https://cdn.hackclub.com/01a2b67b-e85c-77a9-8431-783ec1e92c19/img_18.png)

![Bottom of the Bin](https://cdn.hackclub.com/01a2b67b-e721-7d22-8f1c-9c64448a4925/img_19.png)

Next, fillet the lateral edges of the squares you just created with a radius of 1.6mm; chamfer the top faces of the squares with 0.8mm; and finally, create a 2.14mm chamfer on the next face.

## Magnet and Screw Holes

![Magnet and Screw Holes](https://cdn.hackclub.com/01a2b67b-e9e0-7aad-8392-278fc3ef823b/img_20.png)

![Magnet and Screw Holes](https://cdn.hackclub.com/01a2b67b-ebe8-7515-bd73-4a1d7d47c58a/img_21.png)

To add the magnets and screw holes, select the bottom square face, and create a new sketch. Then, using the *Circle from Center* tool, create a 6.5mm circle with its center 4.8mm away from the square's edge. Use *Pocket* with a depth of 2mm, then select the hole face you just created and press the *Hole* tool. Set the *Diameter* to 3mm and the *Depth* to 2.75mm.

![Magnet and Screw Holes](https://cdn.hackclub.com/01a2b67b-ed1e-74ff-ab56-3a1716eb6d8a/img_22.png)

Finally, using the *Linear Pattern* tool, select both the magnet and screw hole features and set both direction spacings to 26mm.

## Base Bin Complete

Your base bin is now complete. You can stop following the guide here and start customizing your bin by adding dividers, holes, or any other feature you want, or you can continue following the guide if you would like to see how to do so.

## SD Card Holes

![SD Card Holes](https://cdn.hackclub.com/01a2b67b-ee66-76a4-81d1-cac3cc60beed/img_23.png)

![SD Card Holes](https://cdn.hackclub.com/01a2b67b-efe6-79b8-9232-4fdaea892a66/img_24.png)

To add the SD card holes, first select the top face of the bin and create a new sketch. Then, create a 2.4 x 21mm rectangle that is 1.5mm away from the borders.

Then, use the *Linear Pattern* tool to create a total of 8 occurrences.

## Pen Holes

![Pen Holes](https://cdn.hackclub.com/01a2b67b-f26b-74d0-8427-04cf553eef13/img_25.png)

To add the pen holes, the process is the same as for the SD card holes, but instead of a 2.4 x 21mm rectangle, create a 12mm diameter circle that is 1.5mm away from the borders.
