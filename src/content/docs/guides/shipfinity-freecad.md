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
languages: [FreeCAD]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
---

## Recommendation

If you are new to CAD, watch this beginner-friendly playlist [here](https://www.youtube.com/watch?v=t_yh_S31R9g&list=PLWuyJLVUNtc3kYxQQiOriVJiTbQ0qNBXh), especially the *Part Design* workbench section.

## Open FreeCAD

![Open FreeCAD](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_0.png)

Launch FreeCAD from your system. Ensure that you have an up-to-date version of FreeCAD.

## Open the Addon Manager

![Open the Addon Manager](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_1.png)

Go to *Tools > Addon Manager* and search for *WakaTime*.

## Install the FreeCAD-WakaTime Addon

![Install the FreeCAD-WakaTime Addon](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_2.png)

Install the FreeCAD-WakaTime Addon from the *Addon Manager*.

## Restart FreeCAD & Enable WakaTime

![Restart FreeCAD & Enable WakaTime](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_3.png)

After restarting, **enable FreeCAD-WakaTime** by going to the *WakaTime* workbench and pressing the *Toggle WakaTime* button. Then, wait for the console to show *[WakaTime] Activated.*

## Create a New Parametric Body

![Create a New Parametric Body](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_0.png)

Create a new **Parametric Body**.

## Start the Bin Design

![Start the Bin Design](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/gf-design.png)

For this guide, we will be designing a 1x2 bin for holding SD cards and pens. We will be basing our design on the official [Gridfinity design specification](https://gridfinity.xyz/specification/).

## Create the Base Sketch

![Create the Base Sketch](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_5.png)

![Create the Base Sketch](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_4.png)

Create a new sketch by pressing the *New Sketch* button and selecting the top face (XY Plane).

## Set Bin Dimensions

![Set Bin Dimensions](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_6.png)

Define the bin size according to your needs (e.g. 1x2). To calculate the width and length of the bin, multiply the number of units by 42mm. For example, a 1x2 bin would be (1 x 42) mm wide and (2 x 42) mm long.

## Extrude the Sketch

![Extrude the Sketch](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_7.png)

Now that we have the base shape of the bin, we can extrude it to give it height. Use the *Pad* tool and set the desired height. It is recommended to set the height to multiples of 7mm + 4.4mm for the final height so it aligns with the Gridfinity specification.

## Fillet the Edges

![Fillet the Edges](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_8.png)

Now, using the *Fillet* tool, select the four lateral edges of the bin, and apply a 3.75mm fillet to them.

## Top Lip

![Top Lip](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_9.png)

Select the top face of the bin, and press the *Pocket* tool. Set the *Length* to 1.90 mm and the *Taper Angle* to -45º.

![Top Lip](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_10.png)

![Top Lip](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_11.png)

Then, on the resulting face, create a new *Pocket* of 1.8mm and 0º.

![Top Lip](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_12.png)

Finally, create another *Pocket* of 0.7mm and -45º. This will create the characteristic lip of the Gridfinity bins.

## Bottom of the Bin

![Bottom of the Bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_13.png)

To create the bottom of the bin, select the bottom face, and create a new sketch. Then, using the *External Geometry* tool, click on the face, select the resulting edge, and using the *Offset* tool, create a 2.15mm offset.

![Bottom of the Bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_14.png)

Next, exit the sketch, and create a 2.6mm *Pocket*.

![Bottom of the Bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_15.png)

![Bottom of the Bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_16.png)

After that, click the face again and create a new sketch. Create a rectangle (37.7 x 2.15 mm) in the middle of the body, as shown in the image. Then, exit the sketch and create a 2.6mm *Pocket*.

![Bottom of the Bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_17.png)

![Bottom of the Bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_18.png)

![Bottom of the Bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_19.png)

Next, fillet the lateral edges of the squares you just created with a radius of 1.6mm; chamfer the top faces of the squares with 0.8mm; and finally, create a 2.14mm chamfer on the next face.

## Magnet and Screw Holes

![Magnet and Screw Holes](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_20.png)

![Magnet and Screw Holes](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_21.png)

To add the magnets and screw holes, select the bottom square face, and create a new sketch. Then, using the *Circle from Center* tool, create a 6.5mm circle with its center 4.8mm away from the square's edge. Use *Pocket* with a depth of 2mm, then select the hole face you just created and press the *Hole* tool. Set the *Diameter* to 3mm and the *Depth* to 2.75mm.

![Magnet and Screw Holes](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_22.png)

Finally, using the *Linear Pattern* tool, select both the magnet and screw hole features and set both direction spacings to 26mm.

## Base Bin Complete

Your base bin is now complete. You can stop following the guide here and start customizing your bin by adding dividers, holes, or any other feature you want, or you can continue following the guide if you would like to see how to do so.

## SD Card Holes

![SD Card Holes](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_23.png)

![SD Card Holes](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_24.png)

To add the SD card holes, first select the top face of the bin and create a new sketch. Then, create a 2.4 x 21mm rectangle that is 1.5mm away from the borders.

Then, use the *Linear Pattern* tool to create a total of 8 occurrences.

## Pen Holes

![Pen Holes](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/freecad/img_25.png)

To add the pen holes, the process is the same as for the SD card holes, but instead of a 2.4 x 21mm rectangle, create a 12mm diameter circle that is 1.5mm away from the borders.
