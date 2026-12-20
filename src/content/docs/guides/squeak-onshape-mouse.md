---
title: Design a Mouse in Onshape
description: Design the case of a custom mouse in Onshape, from the base sketch to the buttons, wheel cut-out and screw bosses.
type: guide
authors:
  - name: Hack Club
source: https://github.com/hackclub/squeak/blob/main/src/pages/Design.tsx
license: none
ysws: squeak
topics: [CAD, Hardware]
languages: [Onshape]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
---

## Design your case

[Duplicate this document](https://cad.onshape.com/documents/dc873a91dab732fb6d2334be/w/241c2014482818f7feb51fe4/e/4e6e0c7fa5f4e2a286b91a54). It contains the official design files for the bambu mouse kit

make sure to set the document units to mm!

when you open up your design, it should look like this

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_0.png)

flip to the bottom of your base and start a new sketch. make it look how you want your base to look. something like this!

make sure that your section turns dark gray. this means that you created a closed shape and we can perform 3d operations using that section!

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_1.png)

(i forgot to include the blue section in the next few screenshots. just pretend that it's there lol)

finish your sketch, then select the extrude tool.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_2.png)

your case should look like this now:

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_4.png)

select the top of your extrude

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_3.png)

extrude using add mode by ~25 mm. this is ~ how tall you want the top of your mouse to be

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_5.png)

select the inner area of your extrude

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_6.png)

extrude using add mode inwards by the same height you extruded outwards. this is just the inside of your mouse

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_8.png)

using the view cube, make sure that you view your mouse from the left or right side by clicking on the corresponding face of the cube

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_34.png)

start a new sketch on the right plane. draw the horizontal profile you want your mouse to have

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_9.png)

using the extrude tool on add mode, click on your sketch and remove (extrude using the remove mode) the sections you don't want

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_10.png)

click on the dropdown menu next to the view cube. hover over shaded with edges (which is our current mode), then select translucent.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_37.png)

your mouse should look something like this now.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_39.png)

but it's a bit noisy.

on the left bar, there should be a list of parts (named pcb, screw, wheel, etc.). we're going to hide all of them except for mid, screw4, screw5, wheel, pcb, and base

hover over a part and an eye icon will appear. click on the eye to hide the part.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_41.png)

your mouse should look like this now

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_40.png)

make sure that there is always at least a 2mm gap between the edge of the blue block and your outline!

use the view cube to go back to the 'shaded with edges' mode

head to the bottom of your mouse.

hide the mid and base

using the shell tool, click on the bottom of your mouse.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_11.png)

your mouse should look something like this now

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_35.png)

if you have this extra ring inside like i do, just click on its bottom face and remove (extrude using the remove mode) by 2mm.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_16.png)

click on the top face of the view cube to view your mouse from the top plane. create a new sketch on the top plane.

create a rectangle around your wheel and place a 1.5mm gap on each side horizontally, 3mm on the top, and 6mm on the bottom.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_13.png)

finish your sketch. select it. remove. make sure that there is a through hole.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_14.png)

using the plane tool in plane point mode, click on a point in the center of the wheel and the right plane. this will create a new right plane in the middle of the mouse wheel

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_17.png)

start a new sketch on your newly created plane. view your mouse from the side (left or right).

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_36.png)

set your view as transparent

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_38.png)

in a new sketch, draw a wedge that can press down on the buttons when clicked

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_18.png)

finish your sketch. click on the new face and extrude using the add mode symmetrically by ~44mm. ensure that your wedges cover the buttons.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_19.png)

click on the same face and remove (extrude using the remove mode) symemetrically by ~ 26mm.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_20.png)

ensure that your wedges are within this yellow area

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_47.png)

if you flip to the bottom of your mouse, it should look like this now

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_22.png)

start a new sketch on the top face of your mouse. draw the shape you want your clickers to be in. make sure that they don't fully slice the mouse.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_23.png)

select your sketch and remove so that you form a through hole

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_24.png)

go to the bottom of your mouse. select the area around the base of the case. extrude by 2mm

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_27.png)

if you hide the base of your case, your mouse should look like this now

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_25.png)

fillet these edges by 0.5mm

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_28.png)

go to the side view and set your view mode to transparent.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_48.png)

start a new sketch supporting the top of the base like this.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_49.png)

extrude your new section by ~40mm. enough to cover the screw holes

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_50.png)

finish your extrude. go to the bottom of your mouse and start a new sketch on the face of that block and use the screw holes.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_51.png)

remove by 2mm

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_52.png)

last step is to add a space where we can grab our base after inserting it into our case.

go to the bottom of your mouse

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_42.png)

set the view mode to transparent

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_43.png)

create a new sketch on the bottom face. draw a rectangle using the two corners of the base

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_44.png)

go back to the shaded with edges mode. extrude your new rectangle by 2mm.

![Onshape screenshot](https://raw.githubusercontent.com/hackclub/squeak/main/src/assets/shell/tut_45.png)

yippeee!!! thanks so much for getting through the tut :D

Before you print or order it, look over your design for problems like intersecting parts, parts that are not connected, and impossible overhangs.

If you have questions, ask @idksarah in the #squeak channel on the Hack Club Slack.
