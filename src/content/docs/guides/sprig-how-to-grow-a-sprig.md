---
title: "How to Grow a Sprig"
description: "Explore the PCB, RP2040, enclosure and JavaScript-based firmware behind the Sprig handheld game console."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/sprig/blob/main/docs/GROWING_A_SPRIG.md"
license: MIT
ysws: sprig
topics: ["Hardware"]
tags: ["raspberry pi pico", "rp2040"]
category: "Projects"
languages: [JavaScript]
difficulty: intermediate
time: "1.5 hours"
finish: false
changed: improved
---

## How to Grow a Sprig

This is a write up on what goes into making a Sprig. It doesn't cover every detail of the design, prototyping, and manufacturing a complete Sprig device but it will give you a good idea of the skills and tools used to do such a project. It's mostly written in a tutorial style with a scaled-down Sprig project used as an illlustrative example.

## The Hardware

### Electrical

When you design a Printed Circuit Board (PCB) the first step is to create a schematic.

![The Sprig's schematic](https://cdn.hackclub.com/01a2b495-9d8a-77d1-9aa2-7e54c0edae56/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1662571780776_Screen+Shot+2022-09-07+at+1.12.57+PM.png)


The schematic basically tells you how things are logically connected but it’s just an abstract representation of the board. In order to turn this into a circuit board you can hold you have to create a wiring diagram. 

![The Sprig's board layout](https://cdn.hackclub.com/01a2b495-a629-7859-9217-e822b2c66899/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1662572071397_Screen+Shot+2022-09-07+at+1.34.21+PM.png)


The wiring diagram shows us how things are physically laid out and wired together. Here you’ll find the footprints, or the real life shapes, of the components we picked out in the schematic. 

The Sprig has a number of components. The bill of materials is:

| Name                            | Quantity | Function                          |
| ------------------------------- | -------- | --------------------------------- |
| Raspberry Pi Pico (RP2040)      | 1        | Microcontroller                   |
| Adafruit_TFT_ST7735             | 1        | Screen                            |
| MAX98357AETE+                   | 1        | Audio Chip                        |
| CVS-1508                        | 1        | Speaker                           |
| Slideswitch                     | 1        | Power Switch                      |
| 12mm square tactile buttons     | 8        | Buttons                           |
| 1020 battery holder             | 1        | Holds Batteries                   |
| 10uF Capacitor 1206             | 1        | Passive Component                 |
| 1uF Capacitor 1206              | 2        | Passive Component                 |
| 0.1uF Capacitor 1206            | 1        | Passive Component                 |
| 1M Resistor 1206                | 1        | Passive Component                 |
| 1k Resistor 1206                | 2        | Passive Component                 |
| LED 1206                        | 2        | Passive Component                 |
| 100V 1A Schotky Diode Mini SMA  | 1        | Works as Power Gate for Batteries |
| 1x10 5mm (short) female header  | 1        | Attaching Screen                  |
| 1x20 7mm (regular) female header| 2        | Attaching Pico                    |


The Sprig also uses some additional hardware.


| Name                                        | Quantity | Function                                 |
| ------------------------------------------- | -------- | ---------------------------------------- |
| acrylic back covers                         | 4        | to protect your fingers from pointy bits |
| m2 10mm socket head screw                   | 8        | fastens backcovers to board              |
| m2 14mm socket head screw                   | 2        | for attaching screen                     |
| m2 nuts                                     | 10       | for keeping screws on                    |
| 7.4mm black acetal spacers                  | 2        | for lifting the screen                   |
| micro usb cable                             | 1        |                                          |
| 1.5mm allen key                             | 1        |                                          |
| aaa batteries                               | 2        |                                          |
| carrying box                                | 1        |                                          |
| adapter from male micro usb to female usb c | 1        |                                          |


We’ll talk about designing and making some of these mechanical parts in a moment but for now let’s focus on the electrical portion.

Boards are normally designed in Electronic Design Automation (EDA) programs. We used an open-source tool called [KiCad](https://kicad.org) to design the Sprig. Let’s get to know KiCad a bit by designing a simple board with a microcontroller, an input (button), and an output (LED).

First create a new project and save that project in a folder.


![The KiCad start window with the Sprig's project open](https://cdn.hackclub.com/01a2b495-b103-70b2-b92b-7ae3a1a55203/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549279449_Screen+Shot+2022-09-30+at+10.47.37+AM.png)


After that you’ll see project files like those below:

![A new project with a .kicad_pcb file and a .kicad_sch file](https://cdn.hackclub.com/01a2b495-b8d7-7dcf-bb1e-ce830cec688c/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549333596_Screen+Shot+2022-09-30+at+10.48.44+AM.png)

The "\_pcb" file is the layout and the "\_sch" is the schematic. 

Let’s import some symbols and footprints we can use in our design. In our project folder we can add some components which we will then reference in our symbol and footprint libraries. I often use components from an inventory for a digital fabrication class called how to make (almost) anything. Download that [fab library for KiCad](https://gitlab.fabcloud.org/pub/libraries/electronics/kicad) and put it in your project folder. The files for the Sprig itself are in the [hardware folder of the Sprig repo](https://github.com/hackclub/sprig/tree/main/hardware).


![The project folder with the fab library next to the KiCad files](https://cdn.hackclub.com/01a2b495-c2ab-7be2-8aae-5bf7e8e39463/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549607489_Screen+Shot+2022-09-30+at+10.52.34+AM.png)


Next let’s go to preference and “Manage Symbol Libraries”.

![KiCad's Preferences menu with Manage Symbol Libraries selected](https://cdn.hackclub.com/01a2b495-cc2e-7ced-ba47-8c449a173560/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549684429_Screen+Shot+2022-09-30+at+10.54.35+AM.png)


You’ll be presented with this menu:

![The Symbol Libraries window with fab at the bottom of the list](https://cdn.hackclub.com/01a2b495-d5f7-735e-92c3-6fe4cd567a9c/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549842790_Screen+Shot+2022-09-30+at+10.55.55+AM.png)


In the above shot I’ve already got the sprig library. If you don’t you can add it by clicking the “+” button. Then filling out the new entry.

![The new line for the fab library](https://cdn.hackclub.com/01a2b495-e700-7d85-a02d-c3029fb37f6c/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549927831_Screen+Shot+2022-09-30+at+10.56.58+AM.png)


You can link the symbols by clicking the directory when you edit the line

![The folder button at the end of the library's path](https://cdn.hackclub.com/01a2b495-f450-77cb-9de4-9baa046c6c72/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549961219_Screen+Shot+2022-09-30+at+10.57.06+AM.png)


And then navigating to the “fab.kicad_sym” file in the fab directory.

![The file fab.kicad_sym selected in the fab folder](https://cdn.hackclub.com/01a2b495-ff5b-7887-ab05-8bc816b1b042/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664549976289_Screen+Shot+2022-09-30+at+10.56.34+AM.png)


Next let’s do the same for footprints.


![KiCad's Preferences menu with Manage Footprint Libraries selected](https://cdn.hackclub.com/01a2b496-0c22-7b6c-8faa-fb1e7356419e/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664553115869_Screen+Shot+2022-09-30+at+11.03.19+AM.png)


In this case we will select the “fab.pretty” folder.

![The new line for the fab.pretty footprint library](https://cdn.hackclub.com/01a2b496-168f-73f1-b6c2-3a01249b1c27/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664553171206_Screen+Shot+2022-09-30+at+11.52.13+AM.png)


Seen here

![The folder fab.pretty selected](https://cdn.hackclub.com/01a2b496-20be-76af-99c3-9b81ab43f109/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664553163146_Screen+Shot+2022-09-30+at+11.52.27+AM.png)


Do the same with the sprig library to get a few more components specific to our use case. Now let’s make our schematic!

Go back to the project and select “Schematic”

![The Schematic Editor button on KiCad's start window](https://cdn.hackclub.com/01a2b496-2c4f-7fa8-8cff-55eba4174549/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664553223864_Screen+Shot+2022-09-30+at+11.53.26+AM.png)


We’ll be presented with a window like this

![The empty Schematic Editor](https://cdn.hackclub.com/01a2b496-36d4-73d2-a506-8744f56f45db/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664553248310_Screen+Shot+2022-09-30+at+11.53.57+AM.png)


We can add components with the tool that looks like a triangle with some symbols written on it (it’s an op-amp). It’s the top symbol in the image below.

![The Schematic Editor's right toolbar with the symbol tool at the top](https://cdn.hackclub.com/01a2b496-401c-7f3e-b47c-b318e5c13c10/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664553334081_Screen+Shot+2022-09-30+at+11.55.26+AM.png)


Next we have to choose the component we want to add.


![The Choose Symbol window with a Raspberry Pi Pico selected](https://cdn.hackclub.com/01a2b496-48c8-704e-80bb-4c1bd1263ee5/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665078779506_Screen+Shot+2022-10-06+at+1.52.48+PM.png)


Search for a pico, this is a wonderful microcontroller made by Raspberry Pi and its the heart of our device. Here is the symbolic representation once we’ve placed it.

![The symbol of a Raspberry Pi Pico](https://cdn.hackclub.com/01a2b496-5175-71e6-a628-a23f270e70c1/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665078912600_Screen+Shot+2022-10-06+at+1.54.21+PM.png)


Next let’s get our button and our LED, we’ll also need a resistor for our LED. When placing components you can press “r” to rotate them. All together the symbols look like this:

![The symbols of the Pico, an LED, a button and a resistor](https://cdn.hackclub.com/01a2b496-595d-7c04-a559-013051022972/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665079069027_Screen+Shot+2022-10-06+at+1.57.32+PM.png)


The 1206 in “LED_1206” means it’s a surface mount device (SMD) of a certain size.

Now that we have our components we need to wire them together logically. We can do that in a few different ways. 

We can drag our components to overlap connection points.


![A resistor placed directly against the GPIO0 pin](https://cdn.hackclub.com/01a2b496-635f-74a7-8719-a43925da6578/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081126721_Screen+Shot+2022-10-06+at+2.31.52+PM.png)


We can draw wires.

![A resistor joined to the GPIO0 pin with a wire](https://cdn.hackclub.com/01a2b496-6e7b-7033-a7e3-f5d6c179c2a4/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081155892_Screen+Shot+2022-10-06+at+2.32.27+PM.png)
![The wire tool in the Schematic Editor's toolbar](https://cdn.hackclub.com/01a2b496-77d5-749b-af03-12f99810f737/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664554034825_Screen+Shot+2022-09-30+at+12.06.55+PM.png)


Or we can add labels.


![A resistor and the GPIO0 pin that both have the label light](https://cdn.hackclub.com/01a2b496-8018-70af-9320-bce822d085f1/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081189396_Screen+Shot+2022-10-06+at+2.33.00+PM.png)
![The global label tool in the Schematic Editor's toolbar](https://cdn.hackclub.com/01a2b496-878c-7fd9-9a78-7f8e07339786/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1664554164649_Screen+Shot+2022-09-30+at+12.09.03+PM.png)


Let’s see the whole board wired together.

![The finished schematic: a Pico with an LED, a resistor and a button](https://cdn.hackclub.com/01a2b496-8fb6-767f-99e2-68013c5d7349/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665082300542_Screen+Shot+2022-10-06+at+2.51.28+PM.png)


Now that we have a complete schematic let’s do the layout.

Go back to the project menu and select “PCB Editor”

![KiCad's list of tools with PCB Editor third](https://cdn.hackclub.com/01a2b496-9714-7b7c-8ccd-31e14bf458c4/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081627948_Screen+Shot+2022-10-06+at+2.40.18+PM.png)


That will open up this screen.

![The empty PCB Editor](https://cdn.hackclub.com/01a2b496-a08f-7cca-8042-2c317094e781/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081693738_Screen+Shot+2022-10-06+at+2.41.24+PM.png)


To bring in footprints from the schematic press the button you see below.

![The Update PCB from Schematic button](https://cdn.hackclub.com/01a2b496-a809-79bf-be1f-a1c98974b2aa/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081930986_Screen+Shot+2022-10-06+at+2.45.05+PM.png)

![The PCB Editor's toolbar with the Update PCB from Schematic button on the left](https://cdn.hackclub.com/01a2b496-b0b1-79ce-aee4-71740b421c54/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081936069_Screen+Shot+2022-10-06+at+2.45.16+PM.png)


 You will now have the components but they’ll be un-routed (not wired).

![The Pico, button, LED and resistor on the board, not yet connected](https://cdn.hackclub.com/01a2b496-bab9-7299-97ce-6ba3f2484848/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665081992937_Screen+Shot+2022-10-06+at+2.46.24+PM.png)


To start routing click the “Route Tracks” button.

![The Route Tracks button in the PCB Editor](https://cdn.hackclub.com/01a2b496-c3b7-7e49-9422-8b404faf96cb/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665082159490_Screen+Shot+2022-10-06+at+2.48.54+PM.png)


After routing our board it looks like this.

![The board with all its parts connected](https://cdn.hackclub.com/01a2b496-cd10-739b-82bb-2e0de279afd9/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665082400721_Screen+Shot+2022-10-06+at+2.52.55+PM.png)


We need to add some edge cuts to define the outline of our board. Let’s use the rectangle tool.

![A rectangle drawn around the board with the rectangle tool](https://cdn.hackclub.com/01a2b496-d4eb-7bd0-9ef3-ca23eb7fb4c2/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665082947050_Screen+Shot+2022-10-06+at+3.01.56+PM.png)


Then select the rectangle and move it to the “Edge.Cuts” layer. 

First right click, select “Properties”.

![The right-click menu with Properties selected](https://cdn.hackclub.com/01a2b496-de15-76e1-b464-caa40efbc838/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665083108087_Screen+Shot+2022-10-06+at+3.04.44+PM.png)

Then select the right layer in the menu and hit okay.

![The layer menu with Edge.Cuts selected](https://cdn.hackclub.com/01a2b496-e4da-7bb1-a565-befa5be75fb5/s_0511BA4B191598753ECBC49567C0623B4E6F1551BAE3832CD8B8B2EDAF26FAB6_1665083148114_Screen+Shot+2022-10-06+at+3.04.20+PM.png)

You can see the final result below.

![The board with its outline on the Edge.Cuts layer](https://cdn.hackclub.com/01a295ae-0d4a-742a-be55-8e324c6ed0c4/194400337-fe6d60cc-f94d-486c-86d1-afc7c729e8fb.png)

### Mechanical

The back covers of the Sprig are laser cut. To produce them we designed the components in a parametric CAD program, [Fusion 360](https://www.autodesk.com/products/fusion-360/overview?term=1-YEAR&tab=subscription), and then export them to a format suitable for laser cutting.

When we open up Fusion we are confronted with a blank project.

![An empty Fusion project](https://cdn.hackclub.com/01a295ae-0de9-71d5-b877-f0294dfc14ab/196723858-a0de57a8-0654-4a74-b01e-00327531ba66.png)

Let's insert a reference image of the Sprig into the program.

![The Fusion project with a picture of the Sprig as a reference](https://cdn.hackclub.com/01a295ae-0e8a-7d7c-a653-2ebd6263d226/196725066-005cfafb-1918-4f85-9a0e-0e28ddf94543.png)

We have to set the proper scale of the reference image. I do this by first drawing a reference rectangle to scale.

![A reference rectangle of 140 by 65 mm](https://cdn.hackclub.com/01a295ae-0f59-7e70-b4d4-c104a6ee95dd/196745856-9a200c58-3a86-4852-856c-d9eebb0f1d3b.png)

Then scale the canvas to fit inside the rectangle.

![The picture of the Sprig scaled to fit the rectangle](https://cdn.hackclub.com/01a295ae-0fe7-71a7-9f7e-4bf96fc966fc/196746140-6d726315-74d9-4b82-9acc-bab0b4d375ab.png)

We can now sketch out the backplate.

![A sketch of the left half of the backplate over the picture](https://cdn.hackclub.com/01a295ae-10dc-7f39-bb83-a184ed646eab/196747972-aca06797-1b54-485b-a472-10b36307187e.png)

Then extrude it.

![Extruding the sketch](https://cdn.hackclub.com/01a295ae-1179-78f8-b033-4f37ce1921bf/196748056-4b09f584-510f-41dd-89f5-de400e6c728f.png)

Add some fillets so we don't cut our fingers.

![The left backplate with rounded edges](https://cdn.hackclub.com/01a295ae-1267-70a1-9de0-aed16dda0594/196748245-515a38e0-9007-4e48-bdc2-57e8e0cbb5b1.png)

And mirror it to have the complimentary piece.

![The left backplate and its mirrored copy on the right](https://cdn.hackclub.com/01a295ae-1356-74d0-b6df-7332019af986/196748389-c3d8f499-fabe-4873-897b-0ec491fcedae.png)

## The Firmware

For the firmware we're using a modified version of [Kaluma](https://kalumajs.org/). Kaluma is a JavaScript runtime which can fit on a RP2040. To create SprigOS we added the ability to draw to the screen, make music efficiently, and the Sprig game engine.

To load firmware onto the Pico depress the white button on the Pico and plug it into your computer while holding the button down. This will put the Pico in Bootload mode.

![PXL_20221019_142858245](https://cdn.hackclub.com/01a295ae-1441-70f4-8047-ec24984b38d7/196720476-4bbf0c88-cee0-429f-8cf7-890ec68986d5.jpg)

The Pico will show up as a USB device.

![The Pico as a drive called RPI-RP2](https://cdn.hackclub.com/01a295ae-1527-78ce-88fd-55252a50ff62/196720590-a6f986ed-9c6d-4e2a-b514-baffa38864a2.png)

Download the [UF2 from the Sprig site](https://sprig.hackclub.com/pico-os.uf2) and drop it onto the RPI-RP2. That file is Spade, the newer firmware that replaced the Kaluma version.

We can now load games onto our Pico from the serial port.

## The Manufacturing

We manufactured our board by sending Gerber files to a PCB fabrication house along with information about how to "stuff" the board (or add components to it). Hugo Hu helped coordinate the production and did a nice [write up](https://github.com/hackclub/sprig/blob/main/docs/SOURCING.md) on some of the sourcing details which you can find here.

---


