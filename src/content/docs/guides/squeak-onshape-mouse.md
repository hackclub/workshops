---
title: Design a mouse case in Onshape
description: Design a custom mouse case in Onshape, including the body profile, wheel clearance, clicker openings, base and screw supports.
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

Design the case for the Squeak mouse project in Onshape. The linked document contains the reference parts. Keep the document units in millimeters throughout.

## Prepare the Onshape document

[Duplicate this document](https://cad.onshape.com/documents/dc873a91dab732fb6d2334be/w/241c2014482818f7feb51fe4/e/4e6e0c7fa5f4e2a286b91a54) to open the official design files for the Bambu mouse kit.

Set the document units to **millimeters (mm)**.

When the document opens, it should look like this:

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-b895-7f06-9caf-8e6fcd1a84a7/303d6f71d20b857c40991b5a4a0a9e8a51d7982e_tut_0.webp)

## Sketch and extrude the base

Flip to the bottom of the base and start a new sketch. Draw the shape you want for your mouse base, using the reference image as a guide.

Make sure the sketch region turns dark gray. That indicates a closed shape that can be used for 3D operations.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-b922-76b8-8c11-93595940d33f/8cfbb29c74c1b58e23dbe290d88fafb99ac8715c_tut_1.webp)

The blue section is not shown in the next few screenshots, but it is still part of the reference model.

finish your sketch, then select the extrude tool.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-b9b9-7b6c-94dd-b7db4b345011/f7dde5c58e6ec087f8742a39613da9eb27816bd0_tut_2.webp)

Your base should look like this:

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-ba51-7e31-bf6e-7b5f48ec46e0/165213d6007b4ff82e27464eb2e6e6ad007c56c3_tut_4.webp)

select the top of your extrude

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-bb87-757b-9210-68bb805ab4cc/5a17b5b6339098108f680a47002f7cf39c4a7194_tut_3.webp)

Extrude in **Add** mode by about **25 mm**. This is approximately how tall the top of the mouse should be.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-bc9d-7ae9-841f-32857e3034cb/1ae41833b76ac895d77bb197e31bd15ecb811343_tut_5.webp)

select the inner area of your extrude

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-bd52-7784-bca1-cf835f4fec66/7d6b6e0a4f0219837338b3a67022ea2f84860483_tut_6.webp)

Extrude in **Add** mode inwards by the same height as the outer extrusion. This creates the inside of the mouse.

## Sculpt the body profile

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-be2b-7d99-921d-0667f0cabd3d/6ee47a4a507bbade49924b78240f3c2c61f3699e_tut_8.webp)

Use the view cube to look at the mouse from the left or right side.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-becf-7472-8d0a-7e8d696147bd/ad71fa2da29b1f9cfcacee9ba3647ce8ebf87fd4_tut_34.webp)

Start a new sketch on the **Right plane** and draw the side profile you want for the mouse.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-bf62-7cc6-ade6-2ab48d424f8b/447b94996b1822526756ca7495c52c7027121d78_tut_9.webp)

Select the sketch and use **Extrude** in **Remove** mode to cut away the sections you do not want.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c018-7499-a22e-8717a30dfaf2/82196ab66cfc6b2919055ab6427ff53202ddcb5f_tut_10.webp)

click on the dropdown menu next to the view cube. hover over shaded with edges (which is our current mode), then select translucent.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c0f4-7693-80b8-f48f590feb77/9dbf566e3f8188ec4ff6be698db78b57e81be94a_tut_37.webp)

The mouse should now look something like this:

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c1c5-77aa-af13-49e5cc341069/869af7a6e380f400a844decf1382ab4345b6c323_tut_39.webp)

The view may be crowded with reference parts.

on the left bar, there should be a list of parts (named pcb, screw, wheel, etc.). we're going to hide all of them except for mid, screw4, screw5, wheel, pcb, and base

hover over a part and an eye icon will appear. click on the eye to hide the part.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c272-7b4b-b8f8-d8b02ae8ce3f/fc02c3b217da4f535d047498f8c62526f768848b_tut_41.webp)

your mouse should look like this now

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c2f9-72ae-89b2-979c0f1ce843/48286798c2dcc73ab49ccac23c4ec52feb959287_tut_40.webp)

Keep at least **2 mm** between the edge of the blue block and the mouse outline.

use the view cube to go back to the 'shaded with edges' mode

head to the bottom of your mouse.

hide the mid and base

## Shell it out

Use the **Shell** tool on the bottom of the mouse.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c377-7945-ae4a-bc32726c6f75/af14ce42fe607ab4d051da57375c1a3d68960615_tut_11.webp)

your mouse should look something like this now

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c43c-7c83-9b2f-7b6be2d83340/3e2a7812a72a96a29bdeb8611573ed927af6525b_tut_35.webp)

If an extra ring appears inside, select its bottom face and remove **2 mm** with **Extrude** in **Remove** mode.

## Scroll wheel and button wedges

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c4fb-7181-999f-1a15ef1dd915/9ea01762934d628691cf0e58addcd0aef6b4b359_tut_16.webp)

click on the top face of the view cube to view your mouse from the top plane. create a new sketch on the top plane.

Create a rectangle around the wheel. In the top view, leave **1.5 mm** between the wheel and the opening on each horizontal side, **3 mm** at the top, and **6 mm** at the bottom. These are clearances from the wheel's outline, not the opening's total dimensions.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c598-7c2f-961e-abe1b635bcbe/df1eab2d4eee911b8ad0de37eedbcf8161cd5f50_tut_13.webp)

finish your sketch. select it. remove. make sure that there is a through hole.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c66b-70f7-b55d-56cfc7fa11df/42758237a19e1e219417e76ff2ec30e98813bcc9_tut_14.webp)

Use the **Plane** tool in **Plane point** mode. Select a point at the center of the wheel and the Right plane to create a plane through the middle of the wheel.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c71e-7352-badc-4cfee0736fa6/469c9189090297e2af3e2905aea24d41fb95fa69_tut_17.webp)

start a new sketch on your newly created plane. view your mouse from the side (left or right).

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c7cd-78a5-926a-f990ac14ee3b/05a94f097859af1c1df6c7a2b01b62aa03404e1d_tut_36.webp)

set your view as transparent

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c84f-7c40-be4c-1e8a21fb31c7/528b19efb97da36a151d7b308e94a9a8945ef4ac_tut_38.webp)

In a new sketch, draw a wedge that can press down on the buttons when clicked.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c901-7ca7-ab6e-3e7078fc90b0/14a197806dae10ada5fca089f919db0ac409f977_tut_18.webp)

Finish the sketch, select its face and extrude in **Add** mode, symmetrically by about **44 mm**. Make sure the wedges cover the buttons.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-c9b8-7a43-9f79-d122de33829d/2ef9058b222e7aa51254e32d23ab7d000633a849_tut_19.webp)

Select the same face and extrude in **Remove** mode, symmetrically by about **26 mm**.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-ca3f-766d-83f8-541187b973c4/106e2d6cbb3abbb1d3129140a3f98ea5d7c5b469_tut_20.webp)

ensure that your wedges are within this yellow area

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-cb04-7608-b2e1-bad88520cc05/d566262b7a10281df443e2f6ddf5672fad80318a_tut_47.webp)

## Clicker holes and base

From the bottom, the mouse should look like this:

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-cbc9-740f-9209-f08fb976f377/1d285a0405c6a08ea8790a41f459d996b7d25b3f_tut_22.webp)

start a new sketch on the top face of your mouse. draw the shape you want your clickers to be in. make sure that they don't fully slice the mouse.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-cc5c-7f71-85a0-87fa3d74d4e0/81cc6b77eccc9b94e6a06a2d053d3c9d4bf7d1b9_tut_23.webp)

select your sketch and remove so that you form a through hole

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-cd23-7038-bc70-cdff09fab560/0f2399bdd019773346377d42ce45c27ab95cb467_tut_24.webp)

Go to the bottom of the mouse, select the area around the case base, and extrude it by **2 mm**.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-cdae-7203-a279-8e779ce52cff/7c4a148f644971a1dc8270963e9a499f8a815856_tut_27.webp)

if you hide the base of your case, your mouse should look like this now

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-ce6e-7323-b5e9-07fa9d8ad04b/f967f9ba2b953b0eaa785e18c6fee3946214bf6a_tut_25.webp)

Fillet these edges by **0.5 mm**.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-cef9-71ec-a549-b96fc211f34a/24bef7303320420e5728896b5fae08c82bbc1257_tut_28.webp)

## Supports and screw holes

Go to a side view and set the view mode to **Transparent**.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-cf9e-7d7f-b840-cbe66bf8b22e/116b6153fb615dfe78d76c00f225623fd8f1aff9_tut_48.webp)

start a new sketch supporting the top of the base like this.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d033-7b63-8add-5a67b91bd031/209ecfc28b3850ba9f97421b19990bd944602c82_tut_49.webp)

Extrude the new section by about **40 mm**, enough to cover the screw holes.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d0e1-7a04-87c3-2db467b982ca/50c98899afa80dfc78d5c316aed42f7818fe617e_tut_50.webp)

finish your extrude. go to the bottom of your mouse and start a new sketch on the face of that block and use the screw holes.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d169-7a1f-9a44-ff4548aa2be1/a972b77ed345ce51c51752629006cdd473c2c46a_tut_51.webp)

Remove **2 mm** to make the screw holes.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d225-7389-a9ef-371df61e9bec/d38399d163be3886aedd6c761e7b42cf9e545eae_tut_52.webp)

last step is to add a space where we can grab our base after inserting it into our case.

go to the bottom of your mouse

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d2a8-7407-b133-f25252c81673/b36f0b5d3003d532fa6645f2cbe428012ee105b6_tut_42.webp)

set the view mode to transparent

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d340-7d6f-b681-30b525d9ed9c/ab83a2a7be77205749385fb6e957b7b36febcd81_tut_43.webp)

create a new sketch on the bottom face. draw a rectangle using the two corners of the base

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d476-73c5-9621-d66ee16c4a3a/780b444f2015b313839ba1d49004e4aab6e9da83_tut_44.webp)

go back to the shaded with edges mode. extrude your new rectangle by 2mm.

![Onshape screenshot](https://cdn.hackclub.com/01a28fe5-d547-754c-8c21-09303b8f6496/4023b1717e6d0583b82837ced0ac10e663452edb_tut_45.webp)

## Wrap up

That completes the case walkthrough.

Before you print or order it, look over your design for problems like intersecting parts, parts that are not connected, and impossible overhangs.

If you have questions, ask @idksarah in the #squeak channel on the Hack Club Slack.
