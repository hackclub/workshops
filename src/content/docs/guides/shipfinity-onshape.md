---
title: Design a 1x3 Gridfinity Bin in Onshape
description: Design a 1x3 Gridfinity bin in Onshape, from the three-cell base sketch to the lip and compartments.
type: guide
authors:
  - name: Hack Club
source: https://github.com/hackclub/shipfinity/blob/main/site/src/app/guide/onshape/page.tsx
license: none
ysws: shipfinity
topics: [CAD]
category: "Learn CAD"
languages: [Onshape]
difficulty: intermediate
time: "1 hour 30 minutes"
finish: false
imported: true
---

The source's base sketch uses three 42 mm cells in one row, so this guide makes a 1x3 bin. The 5 mm gaps make the cell sketch 136 mm long; the 138 mm by 44 mm body leaves 1 mm of margin around it.

## Install Wakatime OnShape

Install the [Wakatime OnShape](https://github.com/JeffreyWangDev/onshape-wakatime) browser extension. While you're at it, star the repo.

## Create base

![Create base](https://cdn.hackclub.com/01a2b5bd-8654-715c-8321-8fb30ecb28c4/img_0.png)

Create a new sketch on the **Top Plane**. Use the **Rectangle** tool to draw three 42 mm by 42 mm squares in a single row. Leave a 5 mm gap between neighboring squares. This is a 1x3 base.

## Add constraints to base

![Add constraints to base](https://cdn.hackclub.com/01a2b5bd-723c-7285-95ab-f226840da34b/img_1.png)

Constrain each square to 42 mm by 42 mm and the two gaps to 5 mm. The three squares and their gaps span 136 mm by 42 mm (3 × 42 mm + 2 × 5 mm). Use the **Horizontal constraint** tool on the square edges to line them up.

## Extrude the base

![Extrude the base](https://cdn.hackclub.com/01a2b5bd-7359-79e0-bb34-56537faa4f0e/img_2.png)

When you finish your sketch (by clicking the green checkmark), click the "Extrude" button and extrude the base to 3.5mm.

## Main Body Walls

![Main Body Walls](https://cdn.hackclub.com/01a2b5bd-740a-7e4b-87f4-615c8eeedb25/img_3.png)

Start a new sketch on the flat surface you just extruded. Draw the outer rectangle 138 mm long by 44 mm wide. That leaves a 1 mm margin around the 136 mm by 42 mm cell sketch. Then extrude it 29.6 mm.

## Fillet the corners

![Fillet the corners](https://cdn.hackclub.com/01a2b5bd-8707-7f99-b0c7-7ee9e7688b2b/img_4.png)

![Fillet the corners](https://cdn.hackclub.com/01a2b5bd-87b2-7b6e-bf31-3ca81e43f90e/img_5.png)

Using the "Fillet" button, add a fillet to the corners of the bin. The "Radius" should be 2mm

## Hollow bin

![Hollow bin](https://cdn.hackclub.com/01a2b5bd-886f-7508-8dd4-4ea5e83e5657/img_7.png)

![Hollow bin](https://cdn.hackclub.com/01a2b5bd-8928-7a45-8492-d0ae0da1240e/img_8.png)

Create a sketch on the top face of the bin and draw a square with 2mm margin on each side, then remove 25mm of the bin. This will create a hollow bin.

## Create the Bottom Mounting Features

![Create the Bottom Mounting Features](https://cdn.hackclub.com/01a2b5bd-8a02-70fb-9260-dd918b606fb7/img_9.png)

Click directly on the flat bottom surface of your bin's main body and extrude it 2mm.

## Chamfer the base

![Chamfer the base](https://cdn.hackclub.com/01a2b5bd-8ae9-7bc5-b016-c261593f861f/img_10.png)

![Chamfer the base](https://cdn.hackclub.com/01a2b5bd-8b9d-7058-b1e4-33928e5cd404/img_11.png)

Create a sketch on the base and chamfer it 2mm.

## Add the label tab

![Add the label tab](https://cdn.hackclub.com/01a2b5bd-8c6b-7cf1-b623-b6a23eb0fc59/img_15.png)

![Add the label tab](https://cdn.hackclub.com/01a2b5bd-8d50-72b0-9415-405b215fd94c/img_16.png)

Position the label tab 3.5mm below the top edge and make it 2mm thick.

## Split the bin

![Split the bin](https://cdn.hackclub.com/01a2b5bd-8de7-797c-8efc-01fea7296b06/img_18.png)

Add 1mm thick walls to the bin and split it into as many compartments you want.
