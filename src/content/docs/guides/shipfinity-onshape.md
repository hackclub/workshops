---
title: Design a Gridfinity Bin in Onshape
description: Design a Gridfinity bin step by step in Onshape, from the base sketch to the lip and the holes.
type: guide
authors:
  - name: Hack Club
source: https://github.com/hackclub/shipfinity/blob/main/site/src/app/guide/onshape/page.tsx
license: none
ysws: shipfinity
topics: [CAD]
languages: [Onshape]
difficulty: intermediate
time: "1 hour 30 minutes"
finish: false
imported: true
---

:::caution[Check the dimensions]
The original calls this a 1×2 bin, but its sketch instructions specify three 42 mm squares, 5 mm apart. Those dimensions have not been verified against the Gridfinity standard; check them before printing.
:::

## Install Wakatime OnShape

Install the [Wakatime OnShape](https://github.com/JeffreyWangDev/onshape-wakatime) browser extension. While you're at it, star the repo.

## Create base

![Create base](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_0.png)

Create a new sketch (select "Top Plane") and 3x 42mm squares using the "Rectangle" tool (found in the sketch toolbar)

## Add constraints to base

![Add constraints to base](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_1.png)

Add constraints to the squares to make them 42mm x 42mm and 5mm apart. You can do this by selecting the "Horizontal constraint" tool and then clicking on the edges of the squares.

## Extrude the base

![Extrude the base](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_2.png)

When you finish your sketch (by clicking the green checkmark), click the "Extrude" button and extrude the base to 3.5mm.

## Main Body Walls

![Main Body Walls](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_3.png)

Start a new sketch on top of the flat surface (the just extruded one). Draw the outer rectangle with a length of 138mm and width of 44mm (modify to fit your needs). Then, extrude it 29.6mm.

## Fillet the corners

![Fillet the corners](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_4.png)

![Fillet the corners](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_5.png)

Using the "Fillet" button, add a fillet to the corners of the bin. The "Radius" should be 2mm

## Hollow bin

![Hollow bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_7.png)

![Hollow bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_8.png)

Create a sketch on the top face of the bin and draw a square with 2mm margin on each side, then remove 25mm of the bin. This will create a hollow bin.

## Create the Bottom Mounting Features

![Create the Bottom Mounting Features](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_9.png)

Click directly on the flat bottom surface of your bin's main body and extrude it 2mm.

## Chamfer the base

![Chamfer the base](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_10.png)

![Chamfer the base](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_11.png)

Create a sketch on the base and chamfer it 2mm.

## Add the label tab

![Add the label tab](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_15.png)

![Add the label tab](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_16.png)

Position the label tab 3.5mm below the top edge and make it 2mm thick.

## Split the bin

![Split the bin](https://raw.githubusercontent.com/hackclub/shipfinity/main/site/public/onshape/img_18.png)

Add 1mm thick walls to the bin and split it into as many compartments you want.
