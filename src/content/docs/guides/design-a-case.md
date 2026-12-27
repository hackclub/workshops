---
title: "Design a case"
description: "Design a 3D-printable case around your PCB, from importing the board to the final shell."
type: guide
authors:
  - { name: "Fabricate" }
ysws: fabricate
topics: [CAD]
category: "Cases and enclosures"
difficulty: intermediate
time: "2 hours"
source: "https://fabricate.hackclub.com/docs/guides-case"
---

# Case

## Making a Case

### Planning

Always start with planning! You should never jump into designing anything blindly. Start by thinking about what kind of case you want and maybe sketch it out. This helps you work out how everything fits together, which is much better to figure out at the start than to puzzle over mid-build.

### Importing Your PCBs

Step one is exporting your PCB from KiCad and importing it into your CAD software. To do that, go to File > Export > STEP.

Before exporting, make sure all your footprints have a 3D model attached. You can check this by opening the KiCad 3D viewer. I noticed my header 3D models were missing, so I quickly assigned them.

![3D render of a square board with pin headers on three sides and a USB-C port](https://cdn.hackclub.com/019e1961-e717-792d-95f8-f2fd58914f15/kicad_T14WmGQPjT.png)

Once exported, open Fusion 360 and click Open > Open from Computer, then select the STEP file you just exported. This will load the board model into Fusion 360.

Once it's open, save it and then create a new hybrid design.

![Fusion's window for creating a new design, with the hybrid design option](https://cdn.hackclub.com/019e1961-eb3b-7b34-a85e-7c4024c4ed09/Fusion360_m9rXXSwPrh.gif)

Now open the data side panel, go to Recent Data, find the board you just saved, and import it into your current design.

![Fusion's data panel with the saved board](https://cdn.hackclub.com/019e1961-ef3c-750e-8120-c9a0904b2a9a/Fusion360_2DRW98em7G.gif)

Then rotate it so it sits flat on the XY plane.

### Building The Enclosure Body

I'll start by creating a base for the bottom of the case. Normally you could just have a solid block on the bottom and mount the PCB on top, but here the header pins extend below the PCB, so a solid block won't work since the pins would collide with it. 

To do this, click Create Sketch and select the bottom face of the PCB as the plane.

![The board upside down in Fusion, with its pins pointing down](https://cdn.hackclub.com/019e1961-f382-77af-ad8f-fefdabc09454/Fusion360_wkPmgB9R2N.gif)

From there, sketch circles slightly larger than the screw holes and finish the sketch.

![A sketch on the bottom of the board with circles around the screw holes](https://cdn.hackclub.com/019e1961-f670-7dbb-b427-5873822d4131/Fusion360_dc3zaynpGQ.png)

Select these 4 outer circles and extrude them by pressing `E`. Extrude up by 2mm, which is just enough to clear the bottom of the pin headers.

![Side view of the board with 2mm standoffs that clear the pins](https://cdn.hackclub.com/019e1961-f891-7a6d-9610-071da32475d6/Fusion360_DEGZzjXEth.png)

Then create another sketch on the top face of these new standoffs, and project the board geometry onto it by pressing `P` and selecting the board.

![The board outline projected onto a new sketch](https://cdn.hackclub.com/019e1961-fd34-7388-86d1-d9718eb8a820/Fusion360_uIbYs0nTcp.gif)

Then extrude everything up, excluding the screw holes.

![Extruding the base around the board](https://cdn.hackclub.com/019e1962-0327-72d5-a60a-ed08b4609fec/Fusion360_DqH622NlFo.gif)

Next, design the top cover. To do that, create an offset from the bottom face and extrude it to the top, making sure to extrude it as a new body rather than joining it to the existing one.

![A sketch with an offset around the base](https://cdn.hackclub.com/019e1962-0aad-7224-997e-3e6fcb0489b7/Fusion360_B6a3jvl3eZ.gif)

![Extruding the walls of the case around the board](https://cdn.hackclub.com/019e1962-19ce-7a11-ab11-d7b78110a65e/Fusion360_DTAQ9tWgTC.gif)

Then close the top by creating a sketch on the top plane and extruding it up to seal it.

![Closing the top of the case](https://cdn.hackclub.com/019e1962-28f8-7004-8173-6ae40b90157a/Fusion360_PecVa32OoG.gif)

### Adding Mounting Holes and Cutouts

Right now all we have is a box with a PCB inside. There's no way to fasten the case shut and no way to access the USB-C port or headers.

Let's start by adding screw posts so the case can be closed securely. We need to create a sketch on the inside, but since we can't see in there right now, use the Section Analysis tool to get a view inside.

![A section view that shows the board inside the case](https://cdn.hackclub.com/019e1962-357a-70eb-a60b-dd7bcdb1d180/Fusion360_JPd6ibcL58.gif)

Now create the part where the screw will thread into. You have two options: either create a hole for a heatset insert, or create a hole slightly smaller than your screw and thread directly into the plastic. Both are valid approaches. Heatset inserts are generally more durable and can handle being screwed and unscrewed many times without wearing out. Threading directly into plastic is simpler and cheaper, but works best for cases that won't be opened and closed frequently, as the plastic threads can strip over time.

I'll thread directly into plastic, so I'll create a 1.9mm hole at the screw point and then a larger surrounding hole sized to leave enough clearance from nearby components, which in this case was 5mm.

![A sketch of screw posts in the four corners, seen from above](https://cdn.hackclub.com/019e1962-3a42-7609-8473-442394190511/Fusion360_tug9h87iY2.png)

Then draw lines from the edge of the circle to the edge of the board.

![Close-up of a screw post sketch with a 1.9mm hole and a 5mm circle around it](https://cdn.hackclub.com/019e1962-3cb8-78d6-9baf-0f1fd86c093f/Fusion360_nNXTFxs8t5.png)

Now extrude these to the top of the case. To do so, turn off the analysis, hide the bottom body and the PCB, then extrude.

![The inside of the top case with screw post sketches in the corners](https://cdn.hackclub.com/019e1962-424f-7d84-9554-817ad2b4d366/Fusion360_wZAuSIySSW.gif)
![Extruding the screw posts](https://cdn.hackclub.com/019e1962-4d99-7f56-a88f-0b26d1e35020/Fusion360_tXqp2lFQWb.gif)

Next, add cutouts for the USB-C port and headers. You can either change the opacity of the body to see inside, or enable the section analysis again. Sketch on the face where the USB-C port is, project its geometry, add a small offset, and cut it out.

![A sketch of the USB-C opening on the side of the case](https://cdn.hackclub.com/019e1962-59b7-73e0-98f4-697b5afe835d/Fusion360_OVHVpyQ2Gm.gif)

![Cutting the USB-C opening out of the case](https://cdn.hackclub.com/019e1962-6271-7d08-9533-797b339668e2/Fusion360_o4xC8mBYjv.gif)

Do the same for the headers to open up access to them.

![The finished case with openings for USB-C and the headers](https://cdn.hackclub.com/019e1962-66f6-7963-a10e-2b7da99e6fee/Fusion360_MpZcQb5AaN.png)

If your board has buttons or LEDs, you can also add features for those, like holes or button extenders. Here's one of my other projects as a reference for how I handled that: [https://github.com/Outdatedcandy92/Audio-Devboard](https://github.com/Outdatedcandy92/Audio-Devboard)

I won't be implementing those here though. I want you to think it through and come up with your own creative solution!

### Adjusting For Tolerances

In manufacturing, you always have to account for tolerance. The part you design on your computer will never come out perfectly identical to the design, but it'll be close. For most FDM printers, the tolerance is about ±0.2mm. So to make sure things fit properly, we need to offset the case body from the PCB by 0.2mm on each side.

That's pretty straightforward: create a sketch on the body face, offset by 0.2mm, and extrude to the PCB edge.

![A see-through view of the case with the board inside it](https://cdn.hackclub.com/019e1962-6971-7b69-a2ed-f30dff0ede10/Fusion360_DiCNSh8UrP.png)

At this point the core of the case is done! Go ahead and add your own touches: patterns, designs, a keychain hole, whatever you like. Please make it something more than just a plain box :D

### Rendering

Once you're happy with your case, it's time to get a great render. Fusion has a built-in Render tab for this. You can also assign materials to color the body using the Appearance tab, which you can open by pressing `A`. Search for the material you want and drag it onto the body.

![Choosing a material for the case in Fusion's Appearance window](https://cdn.hackclub.com/019e1962-6c7b-7474-91b6-d2766221b796/Fusion360_xCRAzJU0WF.gif)

You can tweak the environment settings by clicking the Scene Settings icon at the top. From there you can adjust focal length, light intensity, environment, and more.

![The scene settings in Fusion's Render workspace](https://cdn.hackclub.com/019e1962-6f32-7f9f-a1fa-635def016efd/Fusion360_LJxB4en3WL.gif)

Once you're happy with the look, click the Render button, set your settings, and render away. Save the result when done.

![Fusion rendering the finished case](https://cdn.hackclub.com/019e1962-71c5-79b5-9c51-7c698032ac7d/Fusion360_1OMaFmQ4ZO.gif)

And you're done!!

---

*First published on [fabricate.hackclub.com](https://fabricate.hackclub.com/docs/guides-case). Moved here with small layout changes.*
