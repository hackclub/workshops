---
title: "Hackpad"
description: "Build a custom macropad — PCB, case, and firmware."
type: guide
authors:
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/hackpad/guide.md"
license: none
ysws: forge
topics: [Hardware]
tags: ["xiao rp2040", "kmk"]
category: "Keyboards and macropads"
languages: ["Python"]
difficulty: beginner
time: "5-8 hours"
imported: true
---

Hey! Want to make your own macropad but have absolutely no clue where to start? You found the right place! In this tutorial, we're going to make a 4-key macropad as an example. **For a full submission, you will have to edit it to be your own** (add a extra keys?? a knob?? OLED screen? up to you!)

**Read over the [FAQ](https://hackpad.hackclub.com/faq) first so that you have an idea of what you're working with!**

This process is going to be broken into 3 parts, each with its own sub-parts:
- PCB Design
  - Drawing the schematic
  - Routing the PCB
  - Adding 3D models
- Case Design
  - Creating the bottom
  - Creating the top
  - Finishing touches
- Firmware
  - kmk!


If you're unsure about anything, send a message in #hackpad! We have so many eager people to help. (Please try searching your question in the search bar first.)

There's also [this](https://hackpad.hackclub.com/resources) giant wall of resources to reference!

Lets start with:

## Designing your PCB

For this guide we're going to be using [KiCad](https://www.kicad.org/), which is an open source PCB designer tool.   

To start, we're going to have to install the kicad library! We are going to use the following respository:

- [OPL Kicad Library](https://github.com/Seeed-Studio/OPL_Kicad_Library/) 

There are many tutorials on how to install libraries! Google is your best friend here :)

@Cyao in the slack did make an awesome tutorial though! Here it is:
<video width="100%" controls>
  <source src="https://cdn.hackclub.com/019c2508-1f0c-7443-a1b5-c3a61de5fb75/r.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

## Drawing the Schematic

Start by opening up KiCad, a window will pop up, create a new project then click on the "Schematic Editor" button:

<img alt="The Schematic Editor button in KiCad" src="https://cdn.hackclub.com/01a2b489-42b1-7e96-83c7-3a73a1e7752e/schematicbutton.png" style="max-width: 24rem" />

This should open up a new window with your schematic editor! Once you're in, press the A key on your keyboard. This should open up a menu where you can add **symbols** for your different components! Search for the following to add them:
- XIAO-RP2040-DIP (your microcontroller)
- SW_Push (This will be our keyboard switch! Copy and paste this 4 times)
- SK6812 MINI LED (it's an RGB LED, also known as neopixels - I will be using 2 of these!)

Start by placing these symbols down. They don't have to be in any particular order, but place them somewhat close together.

To rotate the symbols, click R. And to mirror them, click X.

<img alt="The XIAO, four switches and two LEDs placed on the schematic" src="https://cdn.hackclub.com/01a2b489-5443-7734-8c76-455577863745/placedcomponents.png" style="max-width: 24rem" />

Afterwards, it should look something like this ^^

Now it's time to start wiring. Hit the W key on your keyboard to start wiring! This should make a green wire appear. Connect your components like so:

<img alt="The XIAO, switches and LEDs wired together with +5V and GND" src="https://cdn.hackclub.com/01a2b489-5ef2-7e56-9d34-22d305bf14e8/wiredcomponents.png" style="max-width: 24rem" />

Don't forget to add the GND and +5V symbols! Press P and search for it.

Once all the components are connected, we can start assigning **footprints** to the symbols we have here. Footprints are what gets physically drawn on the PCB. To do this, click the "run footprint assignment tool" in the top right.

<img alt="The Assign Footprints button in KiCad's toolbar" src="https://cdn.hackclub.com/01a2b489-6f02-7b3c-b4d0-8bc4c9a64288/assignfootprints.png" style="max-width: 24rem" />

This should open up a window where you can assign different footprints to your components! Assign them based on the image below:

<img alt="The Assign Footprints window with footprints for the LEDs, switches and XIAO" src="https://cdn.hackclub.com/01a2b5be-3b9d-765c-b118-0ff5e2ac026b/assignedfootprints.png" style="max-width: 50rem" />

Once you're done, you can hit apply & save schematic. We're now officially done with the schematic! Onto making the pcb itself:

## Routing the PCB

Great job on finishing the schematic! Hit this button to open the PCB editor: 

<img alt="The Switch to PCB Editor button in KiCad's toolbar" src="https://cdn.hackclub.com/01a2b48f-6a2a-7006-a2ad-2293840de486/switchtopcb.png" style="max-width: 24rem" />

Hit the "Update PCB from schematic" button in the top right. This will bring in all your parts!

<img alt="The Update PCB from Schematic button in the PCB editor" src="https://cdn.hackclub.com/01a2b48f-79ec-7560-b5aa-fde9960b0a33/updatefromschematic.png" style="max-width: 24rem" />

Click anywhere on your screen to place your components down, it should look something like this:

<img alt="Four switches in a column with the XIAO and two LEDs next to them" src="https://cdn.hackclub.com/01a2b48f-c36a-77df-ae8f-79a4f9aa3584/pcbstart.png" style="max-width: 24rem" />

First, to be able to better place the components, we would need to change the grid. 

Grids are used to allow efficient placement, movement and connection between symbols and wires. It defines what is the spacing of the grid, which components will snap to.

Select the button at the top that says "1.2700 mm (50 mils)". You can use this menu to change what grid you are on. Then click on Edit Grids...

<img alt="KiCad's grid menu with Edit Grids at the bottom" src="https://cdn.hackclub.com/01a2b48f-d2f2-7f76-9c5a-10ece2f900a6/grid.png" style="max-width: 24rem" />

You should have the following menu open:

<img alt="KiCad's grid settings with the list of grid sizes" src="https://cdn.hackclub.com/01a2b491-d31c-7585-9015-cecd36348942/editgrid.png" style="max-width: 24rem" />

Now click on the + button at the bottom left, and enter "2.38125" in the field named "X". Press Ok, then click on Ok again. Now you have defined a custom grid!
(this is the distance between the switches divided by 8. 19.05mm / 8 = 2.38125mm)

We now need to place the components:

Select a footprint, drag it around to move it (Or if you prefer, click a component to select it, press M to move it and click again to put it down). To rotate the footprint, press R when selecting it.

When placing the switches, I recommend you to use the newly defined grid of 2.38125 mm (Select it in the menu), and for placing other components, I recommend a grid of 0.10000 mm. **Important**: While moving the switches, select the blue circle at the center, this will make sure all the switches are alighed properly. You should align the outer while lines of the switches as so:

<img alt="Two switches lined up correctly next to two that are badly aligned" src="https://cdn.hackclub.com/01a2b491-decd-770a-970e-631efb54035c/align.png" style="max-width: 24rem" />

There is a front side and back side of the board. You can tell them apart by color

<img alt="A red trace on the front side and a blue trace on the back side" src="https://cdn.hackclub.com/01a2b492-a73b-7207-80e2-a74f76a0ed61/frontback.png" style="max-width: 24rem" />

If you want to put the footprint on the back side, press F. Here is what the footprints look like on different sides:

<img alt="The SK6812 MINI footprint on the front, and mirrored on the back" src="https://cdn.hackclub.com/01a2b492-b1ac-707c-9210-7280974dd602/compfrontback.png" style="max-width: 24rem" />

Move, rotate and flip your footprints into a design that you like! It should look something like this:

<img alt="A layout with the XIAO at the top, an LED on each side and four switches below" src="https://cdn.hackclub.com/01a2b494-a8b9-7479-a002-8f03b0c882d1/placedfootprints.png" style="max-width: 24rem" />

You need to define the outline of the board. Select the Edge.Cuts layer on the right toolbar.

<img alt="The layer list with an arrow to Edge.Cuts" src="https://cdn.hackclub.com/01a2b494-afa7-723e-9b54-6348a81d423b/righttoolbar.png" style="max-width: 24rem" />

Now, you can use the "Draw Rectangle" button to draw the boarders of the board:

<img alt="A rectangle drawn around all the parts as the board outline" src="https://cdn.hackclub.com/01a2b494-bb5c-7646-b88f-2caf03f55eee/edgecutsselect.png" style="max-width: 24rem" />

This shall be the size of your physical board.

**IMPORTANT**! Remember to have the head of the XIAO poking out of the Edge.Cuts rectangle. This is mandatory to be able to plug your USB cable in.

<img alt="The USB end of the XIAO sticking out over the board outline" src="https://cdn.hackclub.com/01a2b494-c62c-78de-b6ef-f45a01450c96/xiaohead.png" style="max-width: 24rem" />

Now it's time to route the PCB! Hit X on your keyboard and hit any golden pad with a thin blue line poking out of it. It should dim the entire screen, show you which direction you need to go with a thin blue line and highlight the destination:

<img alt="Drawing a trace from an LED pad to a switch, with everything else dimmed" src="https://cdn.hackclub.com/01a2b494-cfce-7187-887f-ceafb70a2667/routing.png" style="max-width: 24rem" />

Join the highlighted pads together. If there isn't enough space on the front side, or there is a trace already present that is blocking you, you can route on the back side by clicking B.Cu on the right toolbar. At the same time, if you want to change sides during routing, press V and a via shall be added, which will transfer your trace to the other side of the board:

<img alt="A trace that changes sides through a via" src="https://cdn.hackclub.com/01a2b494-d90a-7647-835b-18804c30fde3/via.png" style="max-width: 24rem" />

**Attention**! Wires and pads of different colors (except golden) can't be connected together directly! You must via to the other side.

Continue until there are no thin blue lines on the screen! Your final product should look something like this:

<img alt="The board with every trace routed" src="https://cdn.hackclub.com/01a2b494-e366-7026-812c-2b0b9e084a03/finalpcb.png" style="max-width: 24rem" />

Also, it is **VERY IMPORTANT** that you brand your hackpad! Put the name of your hackpad on any silkscreen of your PCB. Do this by using the text tool. Also, write "XIAO HERE" on the side you would like your XIAO to be placed on. 

To do this select F.Silkscreen (If your xiao is on the back side, use B.Silkscreen when placing the "XIAO HERE" text), and click on the add text button:

<img alt="The Add Text button in KiCad" src="https://cdn.hackclub.com/01a2b494-ecb1-7b20-84a1-b90f61c44330/addtext.png" style="max-width: 24rem" />

Enter your text and place it down! 

<img alt="The finished board with its name on the silkscreen" src="https://cdn.hackclub.com/01a2b494-f631-7307-85ea-cbdd965afeb1/realfinalpcb.png" style="max-width: 24rem" />

If you want to add some pictures to your PCB to make it even more personal, [check this out!](https://hackpad.hackclub.com/advancedguide#silkscreen)

Good work! You're almost done with the PCB. Let's run the DRC to make sure the PCB works. The silkscreen warnings you see are okay, make sure there are no more errors! Here is a [list of all DRC errors you might encounter](https://hackpad.hackclub.com/errors)

<img alt="The Design Rules Checker button in KiCad's toolbar" src="https://cdn.hackclub.com/01a2b494-fefd-7059-bd74-caaa90f63b3b/drcbutton.png" style="max-width: 24rem" />

PS. You might need to change tabs to see all errors. (Click on "Unconnected Items")

Thats all for your PCB! Great job.

If you aren't satisfied and wan't something more advanced, [check out the advanced PCB guide!](https://hackpad.hackclub.com/advancedPCB)

## Creating your case

This guide uses [Fusion360](https://www.autodesk.com/products/fusion-360/personal) for designing the case. You can use other software, but it may be harder to follow along!

First thing first, go to [ai03's plate generator](https://kbplate.ai03.com/).

Then, open [keyboard-layout-editor.com](https://www.keyboard-layout-editor.com/) in a new tab. 

On the top left you should see a small keyboard. Now click the keys that doesn't match your macropad and press "Delete Keys". And if you need more keys, press the "Add keys button". The text displayed on the keys have no importance.

After you made the layout match your macropad, switch to the "Raw Data" tab in the middle:

<img alt="The Raw data tab of keyboard-layout-editor.com" src="https://cdn.hackclub.com/01a2b495-071b-7ef4-9a87-da0199842dfd/layout.png" style="max-width: 24rem" />

Copy the text inside the textbox, and paste it into ai03's plate generator.

After that, scroll down, look at the preview to verify if it conforms to your macropad, and then press download DXF.

## Creating your case in Fusion360

Fusion360 has a [free plan for students](https://www.autodesk.com/education/home), you can create a education account. You can also use [Autodesk Fusion for personal use](https://www.autodesk.com/products/fusion-360/personal) After you have your account, either download the native Fusion360 application, or [use this magic link](https://fusion.online.autodesk.com/webapp?submit_button=Launch+Autodesk+Fusion) to launch it directly in your browser :D

If you are using the browser version, don't forget to save regularly, since your session will close if you leave it alone for too long.

I **strongly** recommend you use the desktop application if you are on a supported platform, since the web one is buggy and super slow.

## Creating the bottom
Start by creating a new project, and a new component, this is better for organization.

<img alt="The New Component button in Fusion" src="https://cdn.hackclub.com/01a2b495-1034-732d-a611-89f4192d5d66/fusioncomp.png" style="max-width: 24rem" />
<img alt="Fusion's New Component window with a name filled in" src="https://cdn.hackclub.com/01a2b495-1767-72f1-8daf-fa571428f0eb/newcomponent.png" style="max-width: 24rem" />

Now go back to KiCAD PCB editor and click on your Edge.Cuts outline. In the bottom left of your screen, you can find the length and widgth of your PCB. Alternatively, measure the dimensions of your board with the ruler tool. Click on one end of your Edge.Cuts and click again on the other end.

<img alt="The Measure Tool button in KiCad" src="https://cdn.hackclub.com/01a2b495-211c-72ed-91ec-216852ee07bc/ruler.png" style="max-width: 24rem" />
<img alt="Measuring the board from one corner to the other in KiCad" src="https://cdn.hackclub.com/01a2b495-2b2b-7ca2-9779-f67bc7b0e4f5/pcbsize.png" style="max-width: 24rem" />

If you used the Edge.Cuts outline, the width and height of your board are the widgth and height listed.

If you used the ruler tool, the width of the board is the absolute value of x (41mm in my case), and the height is the absolute value of y (62.702mm) in my case.

Next, create a sketch by by pressing the green + button on the top left, then clicking the bottom orange retangle at the center of the screen.

<img alt="The Create Sketch button in Fusion" src="https://cdn.hackclub.com/01a2b495-3262-70e8-995c-30b97ca818a9/1sketch1.png" style="max-width: 24rem" />

Create a rectangle that is 1mm bigger than your hackpad's PCB. For example, my PCB is 41mm x 62.7mm, I added 1mm to each size on the sketch. To set the size of a rectangle, click on the Sketch dimension button (You might need to expand the "Create" menu to see it, or press the D key), then click on the edge you wan't to define the length.

<img alt="The 2-Point Rectangle tool in Fusion" src="https://cdn.hackclub.com/01a2b495-3b8b-74b1-81e8-687f70a2be2f/fusionrect.png" style="max-width: 24rem" />
<img alt="The Sketch Dimension tool in Fusion" src="https://cdn.hackclub.com/01a2b495-4375-73d1-8e45-2d5e2c85c2c9/fusiondim.png" style="max-width: 24rem" />
<img alt="A rectangle of 42 by 63.7 mm" src="https://cdn.hackclub.com/01a2b495-4bef-7fe7-869c-01e0c9d9f82d/1sketch2.png" style="max-width: 24rem" />

Create another rectangle with 20mm extra on each dimension! (I will have 61mm x 82.7mm):

<img alt="A second rectangle of 61 by 82.7 mm around the first" src="https://cdn.hackclub.com/01a2b495-5503-7115-aeb9-b5889194cf5d/fusionrect2.png" style="max-width: 24rem" />

Center this rectangle by pressing the dimension button, press one edge of the small rectangle then the corresponding edge of the big rectangle and setting the values to 9.5mm. (You only need to constrain one of the horizontal edges, and one of the vertical edges)

<img alt="The inner rectangle set 9.5 mm from the edges of the outer one" src="https://cdn.hackclub.com/01a2b495-5d06-73cd-9b66-b65c6175c417/fusionrect3.png" style="max-width: 24rem" />

Now use the circle tool to draw 4 circles, one at each corner of the larger rectangle. Set the diameter to 3.4mm when creating the circle, or use the sketch dimension tool to set their size to 3.4mm. Then, use the dimension tool to set their distance to their corresponding edges to 5mm (by clicking on their centers, then the corresponding edge):

<img alt="The Center Diameter Circle tool in Fusion" src="https://cdn.hackclub.com/01a2b495-65c9-77af-bc85-2ed13e2e3d38/fusioncircle.png" style="max-width: 24rem" />
<img alt="A 3.4 mm hole, 5 mm from both edges of a corner" src="https://cdn.hackclub.com/01a2b495-6f9c-772e-abb7-5acba5d726d6/fusioncircledim.png" style="max-width: 24rem" />
<img alt="The sketch with a hole in each corner" src="https://cdn.hackclub.com/01a2b495-7851-791b-a974-bbaf2d013860/fusioncircle2.png" style="max-width: 24rem" />

Now add 4 more circles, this time with a diameter of 6mm. Select the center of the small circle when you place the larger circle's center point, or select the coincident tool, and click on the centers of corresponding circles to align them.

<img alt="The Coincident constraint in Fusion" src="https://cdn.hackclub.com/01a2b495-81f7-7ad4-814e-8f65fe9134a4/fusioncoincident.png" style="max-width: 24rem" />
<img alt="The sketch with a larger circle around every hole" src="https://cdn.hackclub.com/01a2b495-8a6e-7f08-b172-427d8fd5e901/fusionfinishsketch.png" style="max-width: 24rem" />

Press "Finish sketch" (green checkmark at top right of screen), then select all the outer circles (shift click) and press extrude (E key or the button at the top). In the extrude menu, select Offset in Start, and enter 3.1mm as the Offset, then enter 9.9 mm in the Distance field and click ok:

<img alt="The Extrude button and its help text in Fusion" src="https://cdn.hackclub.com/01a2b495-925d-7e1d-bc66-d3ae64d5c9cd/fusionextrude.png" style="max-width: 24rem" />
<img alt="The rings around the four holes selected" src="https://cdn.hackclub.com/01a2b495-9d39-7024-90c1-7dacf9b4527b/fusionselect.png" style="max-width: 24rem" />
<img alt="The extrude settings with an offset of 3.1 mm and a distance of 9.9 mm" src="https://cdn.hackclub.com/01a2b495-a3f4-7851-9cb3-9711da5f0dcf/fusionextrudemenu.png" style="max-width: 24rem" />

Now, you must re-show the object be opening the Sketches folder on the left, and clicking the eye icon to the left of Sketch1. Then select the outer rectangle and press extrude. This time the Start shall be "Profile Plane" (and will be this for all future extrudes), and set the distance to 13mm:

<img alt="The eye icon that shows Sketch1 again in Fusion's browser" src="https://cdn.hackclub.com/01a2b495-ade0-7a59-ac6b-e077fb9a4f41/fusionshow.png" style="max-width: 24rem" />
<img alt="The extrude settings with a distance of 13 mm and the operation Join" src="https://cdn.hackclub.com/01a2b495-b714-7122-b834-2639c72c81e3/fusionextrude2.png" style="max-width: 24rem" />

Now, click the center square, and extrude it by 3mm. You can move arround and you will see something like this:

<img alt="The base of the case: a box with a hollow middle and four screw holes" src="https://cdn.hackclub.com/01a2b495-c072-7607-ab23-9565e093520e/fusioncasehalf.png" style="max-width: 24rem" />

That's the base of your case done!

Now go to kicad and measure the distance from the edge of the PCB to the USB port using the ruler tool

<img alt="Measuring the distance from the edge of the board to the USB port in KiCad" src="https://cdn.hackclub.com/01a2b495-ca72-799d-b4e3-3c755aac3b41/kicadusbdist.png" style="max-width: 24rem" />

Now select the top of the case:

<img alt="The top face of the case selected" src="https://cdn.hackclub.com/01a2b495-d32d-7bfc-ab65-f9edaa8dc62a/fusiontop.png" style="max-width: 24rem" />

And create a new sketch (Create Sketch button). Draw a rectangle at the top, and place your starting point on the top edge, and ending point on the inner top edge. Now define it's width to 18.5mm (You can define it by clicking on the left edge, then the right edge with the distance tool). After that, set the distance from the left of the rectangle to the left edge of the case to x_distance_in_kicad+5.75mm:

<img alt="A sketch of the USB opening, 18.5 mm wide and 21.75 mm from the edge" src="https://cdn.hackclub.com/01a2b495-e0f4-7524-a189-0a8ca97d9b98/fusionhole.png" style="max-width: 24rem" />

Click finish sketch, select the rectangle we just drew and press extrude. This time set the distance to -7.5mm

<img alt="The case with the USB opening cut into its top edge" src="https://cdn.hackclub.com/01a2b495-e8da-7bd3-8630-1c4d8711d9ba/fusioncase.png" style="max-width: 24rem" />

Now we finished the bottom case! Congratulations!

You can now export the model by clicking File > Export... at the top left, and selecting STEP Files as the Type.

To download the resulting STEP file on the web, go to [https://myhub.autodesk360.com/](https://myhub.autodesk360.com/), go to your project and click the download icon.

Right now our case looks a little ugly, its so blocky! Lets round the vertical edges, press the Fillet button found in the top, and click on each edge and make it 5mm. Should look as such:

<img alt="The Fillet button in Fusion" src="https://cdn.hackclub.com/01a2b495-f1cf-7d8c-a943-c93b4567e2ef/fillet.png" style="max-width: 24rem" />
<img alt="Rounding a corner of the case with a 5 mm fillet" src="https://cdn.hackclub.com/01a2b495-f900-7874-a439-e1e5418389f8/edgeround.png" style="max-width: 24rem" />
<img alt="The case with rounded corners" src="https://cdn.hackclub.com/01a2b496-0136-7ad1-b4ed-42d0acb9c6a7/fusiongfinaltop.png" style="max-width: 24rem" />

## Creating the top

Next, we will make the other half of our case. Start by clicking new design.

<img alt="The New Design button in Fusion" src="https://cdn.hackclub.com/01a2b496-0a95-75a8-8a98-77d17b90a108/fusionnewdesign.png" style="max-width: 24rem" />

Now go to the INSERT menu, expand it and click "Insert DXF". Select the dxf file we generated at the start (in the web you need to first click Upload from Fusion Team..., upload it from there, click refresh then select the file), and click ok. Now delete the outer lines surrounding the keyholes. You should have something like this:

<img alt="Four keyhole squares on their own" src="https://cdn.hackclub.com/01a2b496-1432-72c9-9c9c-afc266145a19/fusionholes.png" style="max-width: 24rem" />

Now select everything and click on the Lock button

<img alt="The four keyholes selected, with the Lock button in the toolbar" src="https://cdn.hackclub.com/01a2b496-1d38-7a17-9688-006e558e1d93/fusionlock.png" style="max-width: 24rem" />

Go back to KiCAD PCB editor and measure the dimensions of your board with the ruler tool. Click on one end of your Edge.Cuts and click again on the other end. You can also select your Edge.Cuts and find the width and height in the bottom right.

<img alt="The Measure Tool button in KiCad" src="https://cdn.hackclub.com/01a2b495-211c-72ed-91ec-216852ee07bc/ruler.png" style="max-width: 24rem" />
<img alt="Measuring from a switch to the corner of the board in KiCad" src="https://cdn.hackclub.com/01a2b496-2669-72ec-a527-ca7bfdd86c33/swoffset.png" style="max-width: 24rem" />

Now lets create a new rectangle, define it's width and height be the same as the size of the top plate. Set the distance between the left keyhole end and the left rectangle edge the x distance you just measured + 9.5 (for me it's 3.99+9.5). Same for the bottom edge of the keyhole and bottom edge of the rectangle, y distance + 9.5.

<img alt="The keyholes placed inside a rectangle of 61 by 82.7 mm" src="https://cdn.hackclub.com/01a2b496-2db1-76bc-9ae4-83d0a7c6bf8a/fusionalmost.png" style="max-width: 24rem" />

Add another rectangle, this time with it's start starting on the top line of our rectangle. Set it's width to 18.5mm and height to 31mm. After that use the distance tool to set the distance from the left of the innder rectangle to the left edge of the outer rectangle to x_distance_in_kicad+5.75mm

Add 4 more circles of 3.4mm and set their position to 5mm from the edges with the distance tool:

<img alt="The sketch of the plate with a USB opening and four screw holes" src="https://cdn.hackclub.com/01a2b496-3761-7173-9203-f551890a81e5/fusionfinalsketch.png" style="max-width: 24rem" />

Click finish sketch, and pad out the main part by 1.5mm.

<img alt="The finished plate with four keyholes and an opening for the XIAO" src="https://cdn.hackclub.com/01a2b496-3eaa-789a-83d0-b563f25f908a/fusionplate.png" style="max-width: 24rem" />

But currently the plate is kinda ugly. Do the same things with the fillet as the case:

<img alt="Rounding the corners of the plate with a fillet" src="https://cdn.hackclub.com/01a2b496-456f-740a-b18b-0c558d3ef4bf/fusionplatefinal.png" style="max-width: 24rem" />

You finished your plate!! Congrats 🎉

## Finishing Touches

Next, we will brand our case! This part will not be seen and is for us to be able to keep track of who's submission is whos. Go to the bottom of the case, or somewhere that won't be seen, and create a new sketch. Make a text box, and enter the name of your hackpad on it. 

<img alt="The Text tool in Fusion's Create menu" src="https://cdn.hackclub.com/01a2b496-4cd4-707d-a993-84a2f701cbce/createtext.png" style="max-width: 24rem" />

Extrude this sketch 0.2mm INTO the case, don't worry about the overhang! If you are getting an error when extruding, keep the font as Arial.

<img alt="The name Ducc's Fidget Toy engraved in the case" src="https://cdn.hackclub.com/01a2b496-543b-72f7-b0d4-cb0abc75d3f4/extrudedtext.png" style="max-width: 24rem" />

Thats it! Your case is now done.

I would also recommend importing 3d models of all your components to test fit everything: 

<img alt="The finished case with the board inside it, next to the plate" src="https://cdn.hackclub.com/01a2b496-5b81-7b62-8eed-50f59aa22e81/testedcase.png" style="max-width: 24rem" />

## Firmware

You can use the [QMK firmware](https://qmk.fm/) project as firmware! You can find out how to port your keyboard here: \
[QMK Porting Guide](https://docs.qmk.fm/porting_your_keyboard_to_qmk)

Or if you wish, you can use kmk. It's made in python and can be hot reloaded.

Here is the starter code, with explanations in the comments:

```python
# You import all the IOs of your board
import board

# These are imports from the kmk library
from kmk.kmk_keyboard import KMKKeyboard
from kmk.scanners.keypad import KeysScanner
from kmk.keys import KC
from kmk.modules.macros import Press, Release, Tap, Macros

# This is the main instance of your keyboard
keyboard = KMKKeyboard()

# Add the macro extension
macros = Macros()
keyboard.modules.append(macros)

# Define your pins here!
PINS = [board.D3, board.D4, board.D2, board.D1]

# Tell kmk we are not using a key matrix
keyboard.matrix = KeysScanner(
    pins=PINS,
    value_when_pressed=False,
)

# Here you define the buttons corresponding to the pins
# Look here for keycodes: https://github.com/KMKfw/kmk_firmware/blob/main/docs/en/keycodes.md
# And here for macros: https://github.com/KMKfw/kmk_firmware/blob/main/docs/en/macros.md
keyboard.keymap = [
    [KC.A, KC.DELETE, KC.MACRO("Hello world!"), KC.Macro(Press(KC.LCMD), Tap(KC.S), Release(KC.LCMD)),]
]

# Start kmk!
if __name__ == '__main__':
    keyboard.go()
```

If you have something more advanced on your PCB, [look inside the kmk docs for how to add it!](https://github.com/KMKfw/kmk_firmware/blob/main/docs/en/Getting_Started.md)

Save it in a main.py file in the firmware folder of your repo

Now after you received you macropad, plug it in and hold the bootloader button and press reset. You should see a external drive on your PC, [download circuitpython](https://downloads.circuitpython.org/bin/seeeduino_xiao_rp2040/en_US/adafruit-circuitpython-seeeduino_xiao_rp2040-en_US-9.2.4.uf2) and drag the file onto the drive. 

The board should automatically restart and be recognised as a new external drive. Now [download kmk](https://github.com/KMKfw/kmk_firmware/archive/refs/heads/main.zip), unzip it and copy the KMK folder and the boot.py file to the root of the external drive. Then create copy your main.py file over. And voila you got your macropad!

## Next steps
We just made a pretty cool macropad, but obviously there's a lot of cooler stuff out there - that's up to you to figure out! Again, don't copy this guide 1:1, add your own design into it.

Or maybe do you think you are done? Check out how to submit [here](https://hackpad.hackclub.com/submitting)
