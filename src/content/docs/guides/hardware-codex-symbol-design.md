---
title: "Design your own KiCad footprint and symbol"
description: "Turn a six-pin pushbutton datasheet into a matching KiCad symbol and through-hole footprint."
type: guide
authors:
  - { name: "Alex Ren", github: "qcoral" }
credits:
  - { name: "Hardware Codex", for: "Hack Club hardware docs, the source of this guide", url: "https://github.com/qcoral/hardware-docs" }
source: "https://github.com/qcoral/hardware-docs/blob/main/site/src/content/docs/user-contrib-guides/symbol-design.md"
license: MIT
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
difficulty: intermediate
time: "30 minutes"
imported: true
changed: rewritten
---

by @espcaa

Ever found the perfect part, only to discover it's missing from KiCad? Let's make both pieces. The symbol shows the electrical connections on a schematic. The footprint tells the board maker where to drill and put copper.
I'll use [this button](https://lcsc.com/product-detail/Pushbutton-Switches_HanElectricity-KFC585875-W_C22459507.html?s_z=n_KFC585875) as an example, but you can use any component you want!

## Step 1: Find the datasheet

Find the circuit diagram and the PCB mounting drawing for the exact part number. We're using the KFC585875-W pushbutton.
Open the [manufacturer’s datasheet](https://datasheet.lcsc.com/datasheet/pdf/0c99a4fa04a6c942d61fc2f16749d345.pdf) beside KiCad.

## Step 2: Create the symbol

Open a project in KiCad, then open **Symbol Editor** from the project window.

<img alt="The KiCad start window with an arrow to the Symbol Editor" src="https://cdn.hackclub.com/01a2b488-de96-7208-9c45-3b345a9e9462/hwi0si.png" width="400" />

Choose **File → New Library**.

<img alt="The File menu of the Symbol Editor with an arrow to New Library" src="https://cdn.hackclub.com/01a2b488-ec14-71a1-945e-468e3244dbbc/epe6d2.png" width="200" />

Select **Project** so KiCad stores the library reference with this project.

<img alt="The Add To Library Table window with Global and Project" src="https://cdn.hackclub.com/01a2b489-1045-7c3f-a4ae-8b15a5a9dba6/82rkvj.png" width="400" />

Give the library a name and save it inside your project folder.

Select the library, then create a new symbol with **Ctrl+N**.
Give it a specific name like `KFC585875-W` and a reference prefix of `SW`. The screenshot uses the shorter name `button`.

<img alt="The New Symbol window with the name button" src="https://cdn.hackclub.com/01a2b489-2c09-71fb-bcb8-fb72a553e84d/hjk0le.png" width="400" />

Choose **Add a pin**. Set the pin's electrical type to **Passive** for this mechanical switch and assign a pin number from the datasheet. Place it with the connection end pointing outwards. Repeat for pins 1 through 6.

<img width="400" alt="The empty Symbol Editor with an arrow to the pin tool" src="https://cdn.hackclub.com/01a294f2-7975-7ff2-8701-27b32e99924a/93aa54e3-5d0c-45ca-9f31-d21c72622bf1.png" />

<img width="400" alt="The Pin Properties window, with notes to match the pin number to the datasheet" src="https://cdn.hackclub.com/01a294f2-7b47-7691-b919-1287cd601db1/dd84efce-97e5-47cc-bc75-57b4b1dd7e58.png" />

Look at the drawing labelled **FREE**. When the button is released, pins 2 and 3 are connected, as are 5 and 6. Give each leg its own pin number because each one needs a separate hole on the board.

<img width="400" alt="The button's datasheet: six pins in two columns, two of them joined on each side" src="https://cdn.hackclub.com/01a294f2-7c15-73d6-a9a3-4278c59a232d/69584dec-4729-4114-80b6-3b2fb01beb47.png" />

<img width="400" alt="A symbol with six pins in a three by two layout" src="https://cdn.hackclub.com/01a294f2-7cb3-720f-8ead-d80cc421ca77/12b5019b-f678-4dc2-9344-5c32fcb67cae.png" />

Draw a rectangle for the body, leaving the connection ends of the pins outside it.

<img width="400" alt="The symbol with a rectangle behind the pins and its background colour settings" src="https://cdn.hackclub.com/01a294f2-7d2f-73fb-abf3-36e5be722cc2/5cb10835-d1df-44f2-85b5-4444ee374891.png" />

Save the symbol with **Ctrl+S** or **Cmd+S** on macOS.

## Step 3: Create the footprint

Return to the project window and open **Footprint Editor**.

<img width="400" alt="The KiCad start window with an arrow to the Footprint Editor" src="https://cdn.hackclub.com/01a294f2-7de3-79c6-801c-e9fd1328c9bc/b19295e5-d5dc-4c65-bcfe-58b9dcfe4d1b.png" />

Create a new project library here too. This time KiCad creates a `.pretty` directory to hold the footprints.
Select the new library and create a footprint named `KFC585875-W`. Choose **Through hole**, since the legs pass through the PCB.

<img width="400" alt="The New Footprint window with an arrow to the Through hole type" src="https://cdn.hackclub.com/01a294f2-7e73-7c8c-99e2-71fb83b6604d/3079266e-2d46-4491-89ed-30acf3e39248.png" />

Set the units to millimetres. Use **Add a pad** to place a pad and double-click it to edit its properties.

<img width="400" alt="The Footprint Editor with an arrow to the pad tool" src="https://cdn.hackclub.com/01a294f2-7f18-740a-bbce-969362a782bc/d5209eb9-636d-4262-a527-15b021cf7045.png" />

1. Set the pad type to **Through-hole** and the hole diameter to **0.8 mm**. The drawing's `6-Ø0.8` calls for six holes of that diameter.
2. Set the copper pad size separately. For example, a round **1.4 mm** pad around a 0.8 mm hole leaves `(1.4 − 0.8) / 2 = 0.3 mm` of copper on each side. Check that this ring and the spacing between pads meet your fabricator's rules.
3. Place the other five pads with centres **2 mm apart** down each column and **4.55 mm apart** across columns. Use the pad properties to set exact positions. From an upper-left origin, the column positions are 0 and 4.55 mm. The rows are 0, 2 and 4 mm.
Measure between pad centres with the ruler. The first and last rows should be 4 mm apart.

<img width="400" alt="The ruler tool in the Footprint Editor" src="https://cdn.hackclub.com/01a294f2-7fd7-7f8d-a8cb-c275733c4971/05d81c61-e59a-4795-9fe9-abc93d605df8.png" />

<img width="400" alt="The datasheet's hole layout: 4.55 mm apart across, 2 mm apart down and 0.8 mm wide" src="https://cdn.hackclub.com/01a294f2-8077-79ed-9ad8-6fdb5880c0b9/30a38062-d15d-49a9-a0f7-06d1d881ef13.png" />

Check which side the datasheet shows before numbering the pads. A bottom view needs mirroring for the view from above the PCB. Compare the numbers with the actual switch, using a continuity meter on the unpowered part to check which terminals connect when released.

<img width="400" alt="The finished footprint with six numbered holes" src="https://cdn.hackclub.com/01a294f2-811d-7deb-91a2-6ab9739d0f27/3db09d6a-80a2-4782-8ce1-881bee707158.png" />

Save your footprint. Print the layout at 100% scale and place the part over it to check the hole pattern.

## Step 4: Use the new part

In the Schematic Editor, add the new symbol by searching for its name. Open the symbol's properties and choose the footprint from your project library in the **Footprint** field.

<img width="1083" alt="The new symbol placed in the Schematic Editor" src="https://cdn.hackclub.com/01a294f2-81b8-7334-9a38-36c801a7512e/9d5da0eb-bba7-46ac-b5e0-7044a6989cb9.png" />

Update the PCB from the schematic. Confirm all six pads are present and the net on each matches the corresponding symbol pin. If the numbers don't match, edit the library part and update the board before routing.
For another worked example, see [KiCad's guide to custom symbols and footprints](https://docs.kicad.org/10.0/en/getting_started_in_kicad/getting_started_in_kicad.html).
