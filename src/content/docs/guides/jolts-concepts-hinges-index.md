---
title: Design a 3D-printed butt hinge
description: Join two parts in Shapr3D with interlocking knuckles and a filament pin.
topics: [CAD]
category: "3D printing"
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/jolts/blob/main/content/concepts/hinges/index.mdx
license: none
changed: rewritten
---
Let’s make a butt hinge for a little box. I’m using Shapr3D, but you can follow the same steps in other CAD tools.

## The Butt Hinge

![The parts of a butt hinge: two leaves, knuckles, a pin and screw holes](https://cdn.hackclub.com/019d8099-b0f7-73f6-b159-833b8d677f53/paste-1775979047911.png)

Look at a door hinge. The two flat parts are the leaves, and the short tubes that interlock are the knuckles. The pin running through them lets the leaves swing. We’ll use a piece of filament as our pin.

### How to make it

![A blue 3D-printed glasses case with a hinge](https://cdn.hackclub.com/019d7d52-ec90-76f7-ae88-fc691a89ea9a/0_4.webp)

For this guide, I will be connecting these 2 blocks together in a way like shown above but you can use these steps for just about any 2 parts.

![Two blocks that lie flat next to each other](https://cdn.hackclub.com/019d7f2a-464a-7764-9879-813b382bc890/Screen%20Shot%202026-04-12%20at%2010.49.18%20am.png)

### Step 1: Positioning your parts

Position your two parts as they’ll sit when closed. Keep them as two separate bodies.

![The two blocks stacked like a closed box](https://cdn.hackclub.com/019d8055-8f9b-7563-9a02-db0c86ab4587/Screen%20Shot%202026-04-12%20at%204.15.55%20pm.png)

### Step 2: Making a sketch

![A 2 mm circle at the corner where the two blocks meet](https://cdn.hackclub.com/019d808c-72d0-7c6a-bd48-883579d60b94/Screen%20Shot%202026-04-12%20at%205.15.21%20pm.png)

Sketch on the end face. Draw a 2 mm **diameter** circle at the corner where the two blocks meet. This will be the pin hole. Check that your filament is thinner than the hole.

Draw a second circle with the same centre and a 10 mm diameter. The ring between the two circles will become the wall of each knuckle.

![A 10 mm circle around the small one](https://cdn.hackclub.com/019d8090-7b1d-7c9b-8728-14f170100a7a/Screen%20Shot%202026-04-12%20at%205.19.42%20pm.png)

### Step 3: Cut the blocks

![The blocks with a round channel cut out where the hinge will go](https://cdn.hackclub.com/019d8091-f95d-70af-ad67-f7e98fc77f7b/Screen%20Shot%202026-04-12%20at%205.21.33%20pm.png)

Select the regions inside the large circle, including the middle. Extrude a cut through both blocks for the full hinge length. You should see a round channel.

After that your sketch will likely become hidden, so you can go ahead and make it visible again as we still need it. Click the button that looks like an eye.

![The eye button that shows Sketch 02 again](https://cdn.hackclub.com/019d8095-2558-76bd-a00b-a2c03ea389a7/Screen%20Shot%202026-04-12%20at%205.25.23%20pm.png)

### Step 4: Making the hinge

![Extruding the ring into the first knuckle of the hinge](https://cdn.hackclub.com/019d8097-c1a8-7bfd-ac93-7f2808b7308c/Screen%20Shot%202026-04-12%20at%205.28.31%20pm.png)

Select just the ring between the circles. Extrude it inward as a **new body** so the centre stays open. My hinge is 25 mm long with five knuckles, so each extrusion is 25 ÷ 5 = 5 mm long.

![Copying the knuckle and moving the copy 5 mm](https://cdn.hackclub.com/019d809c-8d6d-7b56-a43b-9c2800a97170/Screen%20Shot%202026-04-12%20at%205.33.46%20pm.png)

Double-click the knuckle, switch on **Copy** and move the copy 5 mm along the hinge axis. The two flat ends should meet.

![Two knuckles next to each other](https://cdn.hackclub.com/019d809e-c2d8-7efe-a12e-c0a20921f99f/Screen%20Shot%202026-04-12%20at%205.36.10%20pm.png)

So now it should look like this. Once you get this down, repeat it until you reach the end of your hinge.

![A row of five knuckles along the whole edge](https://cdn.hackclub.com/019d809f-f574-79be-ab2e-ae2bc0bae689/Screen%20Shot%202026-04-12%20at%205.37.29%20pm.png)

Select knuckles 1, 3 and 5 and the top block.

![Every other knuckle and the top block selected](https://cdn.hackclub.com/019d80a8-81f1-7dba-864a-eb8c1cb18ca7/Screen%20Shot%202026-04-12%20at%205.46.46%20pm.png)

Use **Union** to combine these four bodies into one.

![The Union button in Shapr3D](https://cdn.hackclub.com/019d80a9-0fd5-7a41-a3f1-88e605fa8f88/Screen%20Shot%202026-04-12%20at%205.47.24%20pm.png)

Join knuckles 2 and 4 to the bottom block the same way. You should now have two bodies. Hide each one in turn to check which knuckles belong to it.

![The finished hinge, made of two bodies](https://cdn.hackclub.com/019d80ac-53ad-7bce-bb04-d39adc57b846/Screen%20Shot%202026-04-12%20at%205.50.56%20pm.png)

### Step 5: Leave room for movement

The flat ends of the knuckles touch each other. I’m moving each facing end inward by 0.1 mm. That leaves a 0.2 mm gap between neighbours. Use these dimensions as a starting point for a test print.

![Taking 0.1 mm off the sides of the knuckles](https://cdn.hackclub.com/019d80bb-332d-7fc2-9242-f4c1f13f5981/Screen%20Shot%202026-04-12%20at%206.06.40%20pm.png)

First hide one of the bodies then make sure you have all the sides selected when you do this. You can do each side individually but that just takes longer and is unnecessary. 

After that do the same on the other body. In the end it should look like this:

![The hinge with small gaps between the knuckles](https://cdn.hackclub.com/019d80be-b98a-7059-8d8d-4751d98e540f/Screen%20Shot%202026-04-12%20at%206.10.54%20pm.png)

Check the curved surfaces, too.

![Taking 0.2 mm off the block behind the knuckles](https://cdn.hackclub.com/019d80c1-220d-76aa-a379-d817376250ff/Screen%20Shot%202026-04-12%20at%206.13.21%20pm.png)

Offset the curved face of the block behind each moving knuckle to leave a 0.2 mm gap. Make sure the gap opens up in the preview.

Once you add tolerances onto the first block, make sure you also add it to the second.

![The finished hinge with room to move](https://cdn.hackclub.com/019d80c3-887a-77d3-abb3-a174b14a58a6/Screen%20Shot%202026-04-12%20at%206.16.14%20pm.png)

Print the two halves separately, line up the holes, and slide a piece of filament through as a pin. Swing the hinge and check where it catches. If the pin binds, check the hole diameter. If the knuckles rub, adjust the clearance on the faces that touch.
