---
title: "Design your own KiCad footprint and symbol"
description: "Who never encountered the eternal component that didn't have a footprint or symbol in KiCad?"
type: guide
authors:
  - { name: "Alex Ren", github: "qcoral" }
credits:
  - { name: "Hardware Codex", for: "Hack Club hardware docs, the source of this guide", url: "https://github.com/qcoral/hardware-docs" }
source: "https://github.com/qcoral/hardware-docs/blob/main/site/src/content/docs/user-contrib-guides/symbol-design.md"
license: MIT
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
difficulty: beginner
time: "30 minutes"
imported: true
---

by @espcaa

Who never encountered the eternal component that didn't have a footprint or symbol in KiCad? That's why i'm trying to teach you how to design your owns today!
To do this, i'll use [this button](https://lcsc.com/product-detail/Pushbutton-Switches_HanElectricity-KFC585875-W_C22459507.html?s_z=n_KFC585875) as an example, but you can use any component you want!

## Step 1: Find the datasheet

If you don't have any footprint or symbol to refer to, the first step is to find the datasheet where you'll likely also find the measurements of the component. In this case, the datasheet can be easily found because this is LCSC and is even in english!!
See it [here](https://lcsc.com/datasheet/lcsc_datasheet_2410121553_HanElectricity-KFC585875-W_C22459507.pdf).

## Step 2: Create the symbol

To create the symbol, you can use the KiCad Symbol Editor. Open it like this: \
<img alt="The KiCad start window with an arrow to the Symbol Editor" src="https://cdn.hackclub.com/01a2b488-de96-7208-9c45-3b345a9e9462/hwi0si.png" width="400" />

Then, create a new library where you'll store that custom symbol. You can do this by clicking on the "File" menu and selecting "New Library". \
<img alt="The File menu of the Symbol Editor with an arrow to New Library" src="https://cdn.hackclub.com/01a2b488-ec14-71a1-945e-468e3244dbbc/epe6d2.png" width="200" />

Select project and continue \
<img alt="The Add To Library Table window with Global and Project" src="https://cdn.hackclub.com/01a2b489-1045-7c3f-a4ae-8b15a5a9dba6/82rkvj.png" width="400" />

Name it however you want and save it in the project folder

Now you're ready to start creating the symbol! Click on the "Create Symbol" button in the "File" menu or use the shortcut Ctrl+N. \
Then just change the name to whatever you want, in this case, "button" (please name yours better sob) and click "OK". (don't touch at the other values it should be fine for now) \
<img alt="The New Symbol window with the name button" src="https://cdn.hackclub.com/01a2b489-2c09-71fb-bcb8-fb72a553e84d/hjk0le.png" width="400" />

Now go look at your datasheet and add the number of pins you need! (If you can, try to match the actual layout, but it doesn't matter.) \
(_Ps, the pin tool is here ->_) \
<img width="400" alt="The empty Symbol Editor with an arrow to the pin tool" src="https://cdn.hackclub.com/01a294f2-7975-7ff2-8701-27b32e99924a/93aa54e3-5d0c-45ca-9f31-d21c72622bf1.png" />
<img width="400" alt="The Pin Properties window, with notes to match the pin number to the datasheet" src="https://cdn.hackclub.com/01a294f2-7b47-7691-b919-1287cd601db1/dd84efce-97e5-47cc-bc75-57b4b1dd7e58.png" />

According to the datasheet, I need 6 pins in a 3x2 layout: \
<img width="400" alt="The button's datasheet: six pins in two columns, two of them joined on each side" src="https://cdn.hackclub.com/01a294f2-7c15-73d6-a9a3-4278c59a232d/69584dec-4729-4114-80b6-3b2fb01beb47.png" />
<img width="400" alt="A symbol with six pins in a three by two layout" src="https://cdn.hackclub.com/01a294f2-7cb3-720f-8ead-d80cc421ca77/12b5019b-f678-4dc2-9344-5c32fcb67cae.png" />

After you've done this, you could just stop there but don't fear adding a rectangle as a background or even some text! \

<img width="400" alt="The symbol with a rectangle behind the pins and its background colour settings" src="https://cdn.hackclub.com/01a294f2-7d2f-73fb-abf3-36e5be722cc2/5cb10835-d1df-44f2-85b5-4444ee374891.png" />

Save your file with ctrl+s! (or cmd+s for the macos users) (tux+s??? okay imma stop there)

## Step 3 : Create the footprint!

Now let's open the footprint editor!! \
<img width="400" alt="The KiCad start window with an arrow to the Footprint Editor" src="https://cdn.hackclub.com/01a294f2-7de3-79c6-801c-e9fd1328c9bc/b19295e5-d5dc-4c65-bcfe-58b9dcfe4d1b.png" /> \
Just repeat what you did in the symbol editor to make a new footprint! (the lib doesnt need to be named the same way, dw too much about it) \
\_Note: because this is a component wich is mounted through holes (long poles on the component that go through the pcb), I'm going to select the Through Hole option when creating my footprint but if you have a SMD component, the process should be very similar (= just copper pads on the surface) \
<img width="400" alt="The New Footprint window with an arrow to the Through hole type" src="https://cdn.hackclub.com/01a294f2-7e73-7c8c-99e2-71fb83b6604d/3079266e-2d46-4491-89ed-30acf3e39248.png" /> \

Now that you're in the footprint editor, you're going to do almost the same thing, creating new real pins this time! \
<img width="400" alt="The Footprint Editor with an arrow to the pad tool" src="https://cdn.hackclub.com/01a294f2-7f18-740a-bbce-969362a782bc/d5209eb9-636d-4262-a527-15b021cf7045.png" /> \
Be careful because this time, this will really appear on your pcb as it is on your footprint! You need to make sure every dimension is corresponding to the datasheet! \
_ You can use the datasheet and the ruler tool!!_ \

<img width="400" alt="The ruler tool in the Footprint Editor" src="https://cdn.hackclub.com/01a294f2-7fd7-7f8d-a8cb-c275733c4971/05d81c61-e59a-4795-9fe9-abc93d605df8.png" /> \
<img width="400" alt="The datasheet's hole layout: 4.55 mm apart across, 2 mm apart down and 0.8 mm wide" src="https://cdn.hackclub.com/01a294f2-8077-79ed-9ad8-6fdb5880c0b9/30a38062-d15d-49a9-a0f7-06d1d881ef13.png" /> \
At the end you should have something like this: (Make sure the pins/pads numbers correspond to your datasheet EXACTLY!!!) \
<img width="400" alt="The finished footprint with six numbered holes" src="https://cdn.hackclub.com/01a294f2-811d-7deb-91a2-6ab9739d0f27/3db09d6a-80a2-4782-8ce1-881bee707158.png" /> \
Once everything is finished, just save with ctr+s (or... tux ...)

## Step 4 : Using all of this mess!!

Now that you sucessfully created all of your symbols/footprints you can go back to your schematic editor and add it like any other component just by typing its name!

<img width="1083" alt="The new symbol placed in the Schematic Editor" src="https://cdn.hackclub.com/01a294f2-81b8-7334-9a38-36c801a7512e/9d5da0eb-bba7-46ac-b5e0-7044a6989cb9.png" /> \
_Last note: don't forget to assign it a footprint by double clicking then changing the footprint field!_ \
On this, i'm going to sleep, I hope this helped someone and if you see any error, just dm me on slack!
