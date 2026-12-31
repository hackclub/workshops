---
title: "Design a Pegboard Hook in Tinkercad"
description: "Make your first IKEA Skadis hook with basic shapes in Tinkercad."
type: guide
authors:
  - { name: "isaacfonner" }
source: "https://github.com/hackclub/printboard/blob/main/guides/tinker.html"
topics: [CAD]
languages: []
ysws: printboard
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
changed: rewritten
---

## Step One:

Open [Tinkercad](https://www.tinkercad.com/), sign in and create a new **3D Design**. Check that your workplane uses millimetres. We’ll use a cylinder for the arm and a letter J for the curved clip.

## Step Two:

Drag a **Cylinder** onto the workplane. Rotate it 90° so it lies on its side. Click a corner handle and type **50 mm** along the cylinder and **10 mm** across it. Use the top handle to set its height to **5 mm**. Press D to drop it onto the workplane.

![A cylinder of 10 by 50 mm in Tinkercad](https://cdn.hackclub.com/01a2b4aa-3e38-766f-8215-807a30b9db67/dim1.png)

![The cylinder lying flat, with a height of 5 mm](https://cdn.hackclub.com/01a2b4aa-4690-71af-a053-daa27e4cc68a/dim2.png)

## Step Three:

Click on the small down arrow on the "Cylinder" window, and then change the sides to 50 to make it as smooth as possible.

![The small arrow in Tinkercad's Cylinder window](https://cdn.hackclub.com/01a2b4aa-4f12-7dc2-aa6a-b1a7b11c5f98/cylinder1.png)

![The Cylinder window with Sides set to 50](https://cdn.hackclub.com/01a2b4aa-5781-7ac1-bea9-d4ed60d0401a/cyclinder2.png)

## Step Four:

Open the shape library from **Basic Shapes** and look for **Design Starters → Letters & Numbers**. You can also use a **Text** shape and change its text to a single capital J.

![Tinkercad's shape menu set to Basic Shapes](https://cdn.hackclub.com/01a2b4aa-6051-73c1-8e98-c37ddf2f3fa7/basic.png)

![The Shapes Library with Design Starters in the list](https://cdn.hackclub.com/01a2b4aa-69d4-751c-85b2-bfbbad3b7788/desstarter.png)

![The red A button for Letters & Numbers](https://cdn.hackclub.com/01a2b4aa-721d-7ab0-b6ba-62c55300461a/letters.png)

## Step Five:

Click "More Shapes" until you see the letter J, then drag it onto the board.

![The letters list with a brown J](https://cdn.hackclub.com/01a2b4aa-7aad-7a73-be0b-831e1246e2dd/J.png)

![Dragging the J onto the board, next to the cylinder](https://cdn.hackclub.com/01a2b4aa-8277-74bd-9f72-24d53071d566/J2.png)

## Step Six:

Rotate the J in the plane until its straight side points along the cylinder and the curved end faces away from it. In the example, this takes a 180° turn. Use the corner handles to set its footprint to **18 × 21 mm**. Set its thickness with the top handle so it can slide into a slot in your actual board, then press D.

![Rotating the J by 180 degrees](https://cdn.hackclub.com/01a2b4aa-8a21-782f-832b-7744c44e1dc1/rotate.png)

![The J scaled to 18 by 21 mm](https://cdn.hackclub.com/01a2b4aa-90da-7856-a32c-9cc2360407ce/scale.png)

## Step Seven:

Move the straight stroke of the J into the end of the cylinder so the solids overlap. Keep the curved end clear. The gap between the curl and the cylinder is where the pegboard goes, so compare it with the thickness of the board.

![The J joined to the end of the cylinder, as a finished hook](https://cdn.hackclub.com/01a2b4aa-98e5-7a24-a157-21f0011ad110/image.png)

Select both pieces and choose **Group**. Rotate the view and check that there’s a continuous join and an open gap under the curl.

## Test the fit

Choose **Export → STL** for the grouped model. Open the file in your slicer, check the arm is 50 mm long, and preview the layers to make sure the two pieces connect. Print one test piece using the profile for your printer and material. Try it in an empty slot. If the clip binds, ungroup the model and adjust the thickness of the J or the gap before printing again.
