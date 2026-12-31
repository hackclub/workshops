---
title: "What the JLCPCB order settings mean"
description: "Upload your Gerbers and understand each board and assembly option before you pay."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/OnBoard/blob/main/docs/ordering_from_JLCPCB.md"
license: none
ysws: onboard
topics: ["Tools"]
category: "Hardware"
languages: []
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2b49b-3246-774f-bdfc-354cddb02ef5/assembly.png"
---

First time ordering from JLCPCB, or PCBs in general? Or do you just need a refresher on ordering PCBs? Either way, you're in the right place!

## Where to order

This guide uses JLCPCB, but the settings are much the same everywhere. Compare the total price with shipping to your country before you decide:

- [JLCPCB](https://jlcpcb.com/) is usually very cheap.
- [Seeed Studio](https://www.seeedstudio.com/fusion_pcb.html) can have cheaper shipping, depending on your country.
- [PCBWay](https://www.pcbway.com/orderonline.aspx) is another big one.

## Getting Gerbers

Gerbers describe the layers of your PCB. A separate drill file tells the factory where to make the holes. Run the design-rule checker first and fix errors and unconnected nets.

### In KiCad

For a bare board, open **File → Plot** in the PCB Editor. Select **Gerber**, choose an empty output folder and include all copper layers, both solder masks, the silkscreen layers you use and **Edge.Cuts**. Click **Plot**, then **Generate Drill Files** and generate Excellon files in the same folder with the same origin. Check the layers together in Gerber Viewer, including the drill holes. Zip the files together.

### In EasyEDA

In EasyEDA Standard, open the PCB view and choose **File > Export > PCB Fabrication File (Gerber)**. You get one ZIP with the layers and the drill files.

![EasyEDA's File menu with Export and PCB Fabrication File (Gerber)](https://cdn.hackclub.com/01a2b49c-4eef-7d12-a902-569e76a5c943/0c7636de3e8bfdc9d81aa68422c288ad41d1bf29_image.webp)

### If you want assembly too

You'll need a **BOM** (which part goes at each reference like R1) and a **CPL** (where each part goes, on which side and at what rotation). Export them from the same version of your design as the Gerbers.

In EasyEDA, choose **File > Export > Bill of Materials (BOM)** and **File > Export > Pick and Place File**. The second one is the CPL. In KiCad it takes a few more steps:

1. In KiCad's Schematic Editor, add an `LCSC Part #` field in the Symbol Fields Table. Enter the matching part number for each component to assemble. Save and update the PCB from the schematic.
2. In KiCad's **Plugin and Content Manager**, install **Fabrication Toolkit** and apply the changes. Open the PCB Editor, click the toolkit button and generate the fabrication files. [JLCPCB's KiCad instructions](https://jlcpcb.com/help/article/how-to-generate-the-bom-and-centroid-file-from-kicad) show the screens.
3. Look in the `production` folder for the Gerber ZIP, `bom.csv` and `positions.csv`. Check that the references match between the two CSVs and that the positions use millimeters. Use this ZIP with these CSVs so all three describe the same revision.

## Uploading to JLCPCB

Open [JLCPCB's quote page](https://cart.jlcpcb.com/quote) and upload the Gerber ZIP. Wait for the board preview. If the outline, dimensions, layer count or holes don't match your design, stop and check the export. Keep the two assembly files separate for the next stage.

## What the Heck are These Settings?
PCB fabs have *A LOT* of settings for board manufacturing, and JLCPCB is no exception. Here's a rundown on what each section means:

### Base Options
![Base options for JLCPCB](https://cdn.hackclub.com/01a2b49b-1c1b-7385-b277-c83a5fe3e66f/base-options.png)

- **Base Material**: What material you're going to make the PCBs out of. For most projects, your board will be made out of FR-4.
- **Layers**: These are the number of copper layers that are in your design. This field should be auto filled with what JLCPCB detects in your Gerbers. 2 or 4 layer PCBs are the most common. Note that anything 6 and above will cost more!
- **Dimensions**: The size of your PCB. Field should be auto-populated based off of your gerbers.
- **PCB QTY**: Number of PCBs you're ordering. The minimum is usually 5.
- **Product Type**: Choose the category that describes how the board will be used.

### PCB Specifications
![PCB specifications for JLCPCB](https://cdn.hackclub.com/01a2b49b-22cc-79e9-9ef5-7ac2fcc2ce18/PCB-specifications.png)
- **Different Design**: This is the number of designs within your gerber files. This number will be automatically calculated, so don't worry too much about it!
- **Delivery Format**: Do you want single cut PCBs? Or is your board small enough to be made into a panel? For most boards, `Single PCB` will be enough. If your board is key-chain sized, think about whether you want to make it into a panel. If you have questions about panelization, send them into [`#electronics`](https://hackclub.slack.com/archives/C056AMWSFKJ)
- **PCB Thickness**: Match the thickness you designed for, especially if the PCB fits inside a case or an edge connector.
- **PCB Color**: Pick a solder mask color and check whether the quote changes.
- **Surface Finish**: HASL coats pads in solder. ENIG leaves a flat gold finish. Check your assembly requirements and compare the quoted prices.

### PCB Assembly
Leave assembly off for bare boards. Turn it on if you want JLCPCB to place parts for you.

#### Assembly by JLCPCB
![JLCPCB's PCB Assembly options for a frog-shaped board](https://cdn.hackclub.com/01a2b49b-3246-774f-bdfc-354cddb02ef5/assembly.png)

- **PCBA Type**: Check whether your board and components qualify for Economic assembly. Compare the quote with Standard if needed.
- **PCBA Qty**: Choose how many boards to populate. Check which side or sides have components.
- **Confirm Parts Placement**: Check the quoted fee and whether you want to review placement before assembly.

On the assembly page, upload your BOM (`bom.csv` from KiCad) in the BOM slot and your CPL (`positions.csv` from KiCad) in the CPL slot. Click **Process BOM & CPL**.

![JLCPCB's bill of materials page with the matched parts](https://cdn.hackclub.com/01a2b49b-3a2e-79f5-8864-21f173574e14/BOM.png)

After that you'll be able to select which parts you want JLCPCB to assemble for you.

Check every part number, package and stock warning. Choose **Do Not Place** only for positions you intentionally want empty. Resolve missing parts or plan to solder them yourself.

Then, on the orientation screen, make sure all your assembly components are rotated correctly and touching the right pads[^orient]. If there are many issues, go back and check your input files.

![JLCPCB's preview of the parts, with one chip highlighted](https://cdn.hackclub.com/01a2b49b-41ee-7461-8aa5-ed207c1c4bf3/orientation.png)

[^orient]: Recall that components like resistors and ceramic capacitors are symmetrical, but diodes, LEDs, and ICs are not.

#### Assemble yourself with a stencil
Don't want to pay extra to JLCPCB for assembly? DIY assembly is a great way to save costs and learn a little at the cost that you'll have to supply your own components and have the appropriate tools.

For hand soldering you can skip the stencil. If you plan to reflow surface-mount parts, check the paste openings and choose the stencil side to match your layout.

**Select the Stencil option in JLCPCB**
![JLCPCB Stencil Ordering](https://cdn.hackclub.com/01a2b49b-4abc-7a23-b142-df120024b35b/stencil.png)

### Cart

Review the preview, quantities, selected parts and total cost. You can stop here if you only wanted a quote. If you're ordering, check the options for payment and production file confirmation before checkout.

### PCB Review

After ordering, open **My Orders** in your account and check the status. If an engineer asks about the design, compare the flagged area with your PCB and respond before proceeding.

![An order awaiting payment on the My Orders page](https://cdn.hackclub.com/01a2b49b-5a75-73ed-b0e1-dfdd424ad074/cart.png)

If you requested [production file confirmation](https://jlcpcb.com/help/article/how-to-confirm-the-production-file), download the prepared files when prompted. Open them in a Gerber viewer and compare the outline, slots, drill locations, copper and silkscreen with your original. Request a correction if anything changed unexpectedly. Approve only once they match, then check the order status for any outstanding payment or placement review.

The list of shops comes from [Solder's ordering guide](https://github.com/hackclub/solder/blob/main/src/pages/ordering-your-pcb.md) by acon ([MIT License](/licenses/solder-MIT.txt)).
