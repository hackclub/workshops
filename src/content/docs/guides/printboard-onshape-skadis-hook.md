---
title: "Design a Pegboard Hook in Onshape"
description: "Model a hook for an IKEA Skadis pegboard in Onshape, step by step."
type: guide
authors:
  - { name: "isaacfonner" }
  - { name: "DJ_Laser" }
source: "https://github.com/hackclub/printboard/blob/main/guides/onshape.html"
topics: [CAD]
languages: []
ysws: printboard
difficulty: beginner
time: "1 hour"
finish: false
imported: true
changed: rewritten
---

A pegboard hook has two jobs. The arm holds your item, and the clips catch behind the board so the arm doesn’t pull out. We’ll model them separately and join them into a single part.

Before opening Onshape, measure a slot’s width and height, the thickness of your board and the distance between the **centres** of two slots in the same row. Check there’s space for the clips behind the board. The screenshots show an example sketch. Use your own measurements for the fit.

## Step 1: Create a New Document

Open Onshape and log in to your account. Click on the Create button in the top-left corner and select Document. Name your document whatever you want.

![Onshape's Create menu with Document selected](https://cdn.hackclub.com/01a2b4aa-0c54-75f6-97cf-7efc7d753f4f/create.png)

## Step 2: Set Up the Project

In your new project, select the Top Plane in the workspace. Click on the Sketch tool to start a new sketch. A window will pop up, move it out of the way so you can work. (you will press the check at the top of the window when you are done) Orient the view to look directly at the Top Plane using the View Cube.

![The Top plane selected in Onshape](https://cdn.hackclub.com/01a2b4aa-1404-7424-8aef-f5bc230aea21/sketch.png)

![Looking straight down at the Top plane](https://cdn.hackclub.com/01a2b4aa-1dbf-7971-933c-1cdeb78b15c8/sketch2.png)

## Step 3: Sketch the base

Think of the Top plane as the front of your pegboard. Draw two 4 mm circles on the horizontal axis, equally far from the origin, one on either side. Use **Dimension** and click both centre points. Enter the centre spacing you measured, including `mm` if your document uses inches.

Draw a rectangle between the centres, 3 mm high and centred on the axis. Its ends should overlap the circles. The circles mark where you’ll attach the clips.

![Two circles of 0.157 inch, 0.984 inch apart, joined by a line](https://cdn.hackclub.com/01a2b4aa-2437-7433-bec2-267f74357192/circles.png)

![The two circles joined by a rectangle](https://cdn.hackclub.com/01a2b4aa-2cfd-7937-a28e-ab8697321531/rectangle.png)

## Step 4: Extruding the Base

Finish the sketch with the check mark. Choose **Extrude → New**. Select all the shaded regions of the base, including both round ends, and set the depth to 5 mm. The parts list should show one part. The broad face on the Top plane is the back and the opposite face is the front.

![Extruding the base by 5 mm](https://cdn.hackclub.com/01a2b4aa-359c-7bce-8bfe-75d04d27d1db/extrude.png)

## Step 5: Design the Hook Arm

Start a sketch on the **Right** plane, which cuts through the middle of the base. View the sketch straight on. From the front edge of the base, draw a line projecting out from the board, then a short line turning up at the tip. This lip keeps things from sliding off. Choose the reach to suit what you want to hang.

Offset both lines by 3 mm to form the inside of the hook. Connect the two tips and close the other end just inside the base. Look for a shaded L shape. If it isn’t shaded, zoom in and connect any loose endpoints.

## Step 6: Extrude the Hook Arm

Finish the sketch. Select the L shape and choose **Extrude → Add**. Use **Symmetric** with a 10 mm total width so the arm straddles the centre of the base. Check the preview from above before accepting.

## Step 7: Add Pegboard Clips

1. Start a new sketch on the back of the base. Draw a small rectangle centred on each circle. Make the rectangles narrower than the slots, and short enough that each will fit through a slot with room to slide down.
2. Select both rectangles and use **Extrude → Add** toward the back. Extend them a little beyond the thickness of your board. Those two stems pass through the slots.
3. Sketch a rectangle on each stem’s end face. Match the stem’s width, but extend the lower edge downward to form a lip. Make sure the total height of the rectangle is still smaller than the slot height. Extrude both rectangles outward with **Add**, leaving enough space behind the board.
4. From the side, check for a gap between each lip and the base slightly wider than your board. The lips should point down while the hook points up. After insertion, sliding the base down lets the lips catch behind the board.

## Step 8: Fillet Edges

Round the exposed arm edges with a small **Fillet**. Leave the clip contact faces flat. The parts list should still show a single part.

Right-click the part and choose **Export**. For a test print, select STL in millimetres. Check that both clips go through the slots together and catch when you slide the base down. If they bind, change the clip sketch or the stem length before printing another.
