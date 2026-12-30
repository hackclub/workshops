---
title: "Blinky Board: design it in EasyEDA"
description: "Design a 555 timer and CD4017 LED chaser board in EasyEDA without a microcontroller."
type: guide
authors:
  - { name: "CAN" }
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/blinkyeda/guide.md"
license: none
ysws: forge
topics: ["PCB", "Hardware"]
category: "Boards to build"
order: 2
thumbnail: "https://cdn.hackclub.com/01a2b487-5cf7-7520-98d6-20c974ee024e/766c5aee15a8c57b1bd57467f3382fc68c0a627c_unnamed.gif"
tags: ["555 timer"]
difficulty: beginner
time: "2 hours"
build_next: [twisted-docs-blinky-assembly]
imported: true
changed: rewritten
---

Made by @CAN

Hi there! This is a tutorial on how to make a 555 LED Chaser board otherwise known as a “Blinky Board”. You’ll go from an empty schematic to a routed board and a set of fabrication files.

New to EasyEDA? Start with the [EasyEDA Tutorial](/guides/easyeda-tutorial/). Rather use KiCad? The same board is in [Blinky Board: design it in KiCad](/guides/blinky-board-kicad/). If you decide to build one, [Blinky Board: solder it together](/guides/twisted-docs-blinky-assembly/) shows how to assemble it.

## What we’ll build

Watch the light step from one LED to the next. Turning the knob changes how fast it moves.

![Ten LEDs on a Blinky Board lighting up one after another](https://cdn.hackclub.com/01a2b487-5cf7-7520-98d6-20c974ee024e/766c5aee15a8c57b1bd57467f3382fc68c0a627c_unnamed.gif)

Here’s the schematic:

![Schematic of the LED chaser: 9 volts in, an NE555 timer as the clock, a variable resistor for the speed, and a CD4017 that drives 10 LEDs](https://cdn.hackclub.com/01a2b487-6d97-76a1-a189-fbf7cf458adc/e089878c0586cfaaef00bc5f3b7da4044525edf6__3A16B0A8-2A46-4CCC-9F58-228AC47FAB86_.webp)

## Create your project on EasyEDA

Open [EasyEDA](https://easyeda.com/editor), choose **Std Edition** and sign in to save your project.

![EasyEDA's editor chooser with Design Online and the Std Edition circled](https://cdn.hackclub.com/01a2b487-bc2a-7f8d-a7ef-1dc5156b3d18/a83f8d3eb5790cd6666ed4bf6600e5985f8cd87a__A476BF7E-89EE-422E-B563-63182A7A19B7_.webp)

Now click New Project > Name your Project > Save

![EasyEDA's New Project steps: click New Project, name the project, then save](https://cdn.hackclub.com/01a2b487-c76f-7419-8e4d-a1e04ae90a97/49fcf0556cda7a369c0949d7fa8d21f5f6df16d8__188E0BAB-5E62-4FD4-9D15-9791E8A4DB0C_.webp)

## Create your schematic

You should see something like the image below. That is the schematic editor where you will be making your circuit diagram. Below are some useful tools.

![The EasyEDA schematic editor with labels for the library menu, main canvas, wiring tools and canvas window](https://cdn.hackclub.com/01a2b487-d1b8-71d2-9055-a21dee35080f/8cc3b535f214f0b6be2e74aa564047dd41c72dd7__21B71484-212D-4F6E-BE33-5CC7F8DD864B_.webp)

Here are the components we will be using: (IC stands for Integrated Circuit)

![The parts and what they do: resistors, timer IC, LED control IC, capacitors, LED and potentiometer](https://cdn.hackclub.com/01a2b487-dc5a-7909-bc65-8d6ca7e8e212/d91b426a709588e2ab5803427c3624a753450f45__771DD54A-39E4-4922-9E2C-BAE6DBCC179B_.webp)

In schematic, things are represented as symbols. Here are the symbols for the components above:

![Schematic symbols for the resistor, NE555 timer, CD4017, capacitor, potentiometer and LED](https://cdn.hackclub.com/01a2b487-e7af-771c-8951-65d113cdf5d1/ca8bd830950c4bf32c887793df420ea52141425e__83C593DD-25FA-4281-B875-CDAFA65B4C39_.webp)

In order to place components (aka symbols), you need to click “Library” and search for a component number such as “CD4017BCN”.

![The EasyEDA library: open Library, search for the part, choose it and place it](https://cdn.hackclub.com/01a2b487-f4bc-74c0-8d11-00debdf78714/4f0fc7ce84b7e363a93d6c04860ce5dfc76e45d4__A96120AA-08F2-49DF-AB22-62FBFAA633F5_.webp)

Search the library for these parts and click **Place**. Use the values in the diagram. For a hand-soldered board like mine, choose through-hole parts.

- One NE555P timer (8-pin DIP) and one CD4017 counter (16-pin DIP)
- A two-pin header for the 9 V DC supply and an optional single pin to test the clock
- One polarized 1 µF capacitor and one 0.01 µF (10 nF) capacitor
- One 1 kΩ resistor, one 470 Ω resistor and a 50 kΩ potentiometer
- Ten 5 mm LEDs

The symbol shows the electrical connections. Its **footprint** tells EasyEDA where to put the holes and pads on the board. Check the pin numbers, lead spacing and package dimensions against the parts you plan to use, especially the potentiometer. Use a capacitor voltage rating above the supply voltage.

## Place your components

Arrange the parts as shown below. This will make it easier when you wire.

- You can use ‘r’ to rotate them
- Copy and paste your first LED until you have ten
- Save with Ctrl+S or ⌘+S.

![All the LED chaser parts placed on the schematic without wires](https://cdn.hackclub.com/01a2b487-fff8-71ec-9454-100d4d637cc6/b86449f89ce3fbcc4dfb37cfea56d0e402fbd122__0B589CAB-0E7F-403F-90D3-7350DD6C9C88_.webp)

## Wire your components

Press **W** to draw a wire. Click a pin to start and the destination pin to finish. Red dots mark junctions. Two wires that cross without a dot are separate.

1. **Power the chips.** Connect the header’s +9 V pin to pins 8 and 4 of the 555 and pin 16 of the 4017. Connect GND to pin 1 of the 555 and pins 8, 13 and 15 of the 4017. That keeps the timer running and the counter’s clock inhibit and reset inputs low.
2. **Set the speed.** Join pins 2 and 6 of the 555 to the positive leg of the 1 µF capacitor. Its negative leg goes to GND. Connect the 1 kΩ resistor from +9 V to pin 7. Wire the potentiometer’s middle terminal (wiper) and one outer terminal to pin 7, and its remaining terminal to pins 2 and 6. Connect the 10 nF capacitor from pin 5 to GND.
3. **Send the pulses.** The 1 µF capacitor charges and discharges repeatedly. Turning the potentiometer changes how long that takes. Connect the [555 timer’s output](https://www.ti.com/lit/ds/symlink/ne555.pdf) on pin 3 to pin 14 of the 4017 and the optional CLK test pin.
4. **Light the LEDs.** Each rising clock edge advances the [4017 counter](https://www.ti.com/lit/ds/symlink/cd4017b.pdf) by one position. Wire outputs Q0 through Q9 to the ten LED anodes in order. The pins are 3, 2, 4, 7, 10, 1, 5, 6, 9 and 11. Mark the unused carry output on pin 12 with a No Connect flag.
5. Join the LED **cathodes** (the bar side of each symbol) and run that common wire through the 470 Ω resistor to GND. Only one output is high at a time, so these LEDs share the current-limiting resistor. Before building, check the LED current and the counter’s output rating for your parts and supply.

![The LED chaser schematic with every part wired together](https://cdn.hackclub.com/01a2b488-0c9c-7d55-ac8d-f74c66c54670/778ce6cb2c018696f8354aabb15b7112f4873a99__BBC27CE3-7A26-4E46-AFA7-E725BDBB9552_.webp)

In the [Design Manager](https://docs.easyeda.com/en/Schematic/Design-Manager/), select the clock net and check that it includes the 555 output and 4017 clock input. Check the power nets separately, resolve any unexpected unconnected pins and save.

![The finished LED chaser schematic open in EasyEDA](https://cdn.hackclub.com/01a2b488-1a14-7ada-a190-7e82eb83203c/5aaf335b6f95cb2efb09573d6b4c74a52d61f8ed__534392E2-01CF-42B4-B1E8-7F2185EB0ACD_.webp)

## Create a Printed Circuit Board (PCB)

Now, it’s time to convert your schematic (circuit connection guide) into a PCB (the physical layout of the connections).

At the top of your screen, click

**Design > Convert Schematic to PCB**

![EasyEDA's Design menu with Convert Schematic to PCB selected](https://cdn.hackclub.com/01a2b488-24ce-7f02-b899-57f6f6212b96/111cd17b9f2a14453f1ba78ca456d652ccda152b__D27CDDB5-8BEC-4FF4-880A-04901B93BCE1_.webp)

If you edit the schematic later, choose **Update PCB** to keep your layout.

## Create an outline for your PCB

I’m using a rectangle. Feel free to try another shape if you like!

![A collection of circuit boards in many shapes, including a bat](https://cdn.hackclub.com/01a2b488-2fd1-7d7d-bd17-b1bdb7ab42a3/d3c10a29dc99ea3ab31c5ff7d3d893319974b98d__BA6D32FD-B511-4C8B-AAD5-D6D800E09D17_.webp)

First, select the “Board Outline” on the sidebar.

![The Layers and Objects panel in EasyEDA with BoardOutLine circled](https://cdn.hackclub.com/01a2b488-3b6f-7054-801a-826cd07a8bad/9f20de70d8fa423169ec12cf1fb5fd9318276b63__1841ADE8-E6F4-47D0-8E13-D9BB8295298E_.webp)

Use the line tool to draw one closed outline around the area your board will occupy. If you import an outline with **File → Import → DXF**, check the dimensions and make sure the ends meet.

## PCB Layout

Once you have your board outline, you need to organize and wire your components. You should get familiar with the PCB tools:

![The EasyEDA PCB editor with labels for the PCB tools, board outline, ratlines and component symbols](https://cdn.hackclub.com/01a2b488-45b2-73a6-aaba-d9238230ef4d/cac16711c0f9702ef11d943fd693658a2e30f9ed_image.webp)

We’re making a two-layer board. Here’s what you’re looking at in the cross-section.

- **Silkscreen** is the ink for part labels and artwork.
- **Solder mask** protects the copper and leaves the solder pads exposed.
- **Top and bottom copper** carry the tracks connecting your parts.
- The **substrate** is the insulating core between the copper layers.
- A **via** is a plated hole connecting the two copper layers.

![Cross-section of a PCB: silkscreen, soldermask, top copper, substrate with a via, bottom copper, soldermask and silkscreen](https://cdn.hackclub.com/01a2b488-523b-7f44-88e1-717d44b95178/c2ec73f247fdb1f466903fc86d345fe0f4b47b6f_image.webp)

## Arrange the footprints

Place all your parts inside the outline. Put the LEDs in counting order so the light moves the way you want. Leave room for the power connector and for your fingers to turn the knob. Press **R** to rotate a footprint and move parts to shorten the thin blue lines, called ratlines.

![Parts arranged inside the board outline with thin ratlines still between them](https://cdn.hackclub.com/01a2b488-5cb2-7183-ba1e-0f513b8b1541/066ff9acb3435c5bd772890417b8702c9edde7a7_image.webp)

## Route your board

Ratlines show which pads still need connections. Select the top (red) or bottom (blue) copper layer. Press **W** for the [Track tool](https://docs.easyeda.com/en/PCB/Route/), click pin 3 of the 555, click to add bends, then click pin 14 of the 4017. The ratline between those pads should disappear. Connect the test pin if you included one.

![Choosing the top or bottom layer, and the wire and via tools in the PCB tools](https://cdn.hackclub.com/01a2b488-6add-7031-a525-51817d010019/8ea222f123d51cdd5bf2cac00b055ce98718d1d0_image.webp)

If it is impossible to make a connection in one layer, you can add a via. A via acts as a tunnel to connect between the two copper layers. As you are wiring you can click ‘v’ to place a via and switch to the other side.

Work through the remaining ratlines. Check that every pad on a shared net, including GND, has a path to the others.

![The board with all its traces routed](https://cdn.hackclub.com/01a2b488-7861-7db2-b05c-6525857cd383/a8846471c379ddc28fc84b366451824d841dfee6_image.webp)

## Customization

Select “TopSilkLayer” and use the text tool to mark +9 V, GND and the LED polarity. Keep labels clear of pads.

![Adding text to the board with the TopSilkLayer and the Text tool](https://cdn.hackclub.com/01a2b488-848b-79bf-8580-c34e1daea08e/28771d826d2ce20407a101f5c342212a67b547f8_image.webp)

To add art, just select the “Top Silkscreen Layer” or “Bottom Silkscreen Layer” in the sidebars. Then you can do:

File→import→image

to add custom art.

![Importing a rocket picture: select the image, then change its dimensions](https://cdn.hackclub.com/01a2b488-8e10-7d0f-9230-34b189db46eb/0eb5896b961ad09975eeb0ae08aec282107ba53c_image.webp)

Here’s mine with a rocket!

![The board with its name, a rocket and a GitHub link on the silkscreen](https://cdn.hackclub.com/01a2b488-9a39-759f-b6fb-1cebfc87e5ce/e2462343267cd8a90cd643b0eea6dac4adb34b28_image.webp)

## Run Design Rules Check

Set the clearance and track-width rules for your chosen fabrication process. Click **Design → Run Design Rules Check**. The [design rule check](https://docs.easyeda.com/en/PCB/Design-Rule-Check/index.html) catches layout problems like tracks that are too close together. You still need to compare the circuit with the schematic.

![Running the Design Rule Check in EasyEDA and where its errors are listed](https://cdn.hackclub.com/01a2b488-a6ba-7e6b-9de7-0611a9479973/45d9dc52ccf5d311e8105d5d6b5498618cd0dd0f_image.webp)

Using the output, correct any errors.

![A Design Rule Check error because the track is too narrow, with the track properties open](https://cdn.hackclub.com/01a2b488-b130-7ae1-b85b-12ce0013ad17/ac4cbd4a863e01e5f5b6609f40a1945a42a3481e_image.webp)

Rerun the check after fixing errors. When there are no errors or unrouted connections, open **View → 3D View** and check the placement and orientation of the parts.

![3D render of the blue LED chaser board with ten red LEDs and a rocket](https://cdn.hackclub.com/01a2b488-bc66-77bf-8c3d-3d90dd37c7ad/50638b1bb956cd429eab5755e7aaf142ffe088db_image.webp)

## Save your design and fabrication files

In the schematic editor, choose **File → Export → PDF** for a readable wiring diagram.

![Exporting the schematic as a PDF from EasyEDA's File menu](https://cdn.hackclub.com/01a2b488-c866-7234-9d66-b7c3de7ccdee/5e6decf5d2fa92253b9a567b15b92ab3e684266d_image.webp)

Use **File → Export → EasyEDA** for an editable copy of your schematic.

![Exporting the schematic as an EasyEDA file from the File menu](https://cdn.hackclub.com/01a2b488-d59a-766b-890a-a31726145f68/4066809bebc778265301e03e75d70c686cb5e6ed_image.webp)

In the PCB editor, choose **File → Generate PCB Fabrication File (Gerber)** and download the archive.

![Generate PCB Fabrication File (Gerber) circled in EasyEDA's File menu](https://cdn.hackclub.com/01a2b488-dfa1-7b71-ab68-aded38218fb0/647519e77f09584480f0cefe7b8ed5b6f21d96f3_image.webp)

Save the editable PCB too with **File → Export → EasyEDA**.

![Exporting the PCB as an EasyEDA file from the File menu](https://cdn.hackclub.com/01a2b488-e85a-7d90-9761-53e93508f2b9/ab6f09e8041e0c5eb56a74e34a87aab1e8a936c6_image.webp)

Open the exported layers and drill files in a Gerber viewer. Check that there’s one closed board outline, the holes line up with the pads and your labels are readable. You now have a complete Blinky Board design you can reopen and customize!
