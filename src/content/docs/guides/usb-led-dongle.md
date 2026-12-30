---
title: "Design a USB LED Dongle"
description: "Design a CH552 USB board in KiCad, give it a case and program it with Arduino."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://dongle.hackclub.com/guide"
topics: ["PCB", "Hardware"]
category: "Boards to build"
languages: ["C++"]
ysws: dongle
difficulty: intermediate
time: "5 hours"
finish: false
imported: true
changed: improved
---

For this guide we're going to make a **USB LED Dongle**: when plugged into a device, it will light up in different patterns!

Some ideas:

- Make the LEDs keyboard controlled
- Show animations on an LED matrix
- Add physical buttons
- Arrange the LEDs in a fun shape!

Here is mine, yours will look different!

#### The Final PCB:

![A 3D view of the finished board with nine LEDs and a USB plug](https://cdn.hackclub.com/01a2b496-1197-7591-929b-268f49ffa6a5/Pasted-20image-2020260825211226.png)

#### The Final Product!

![The board inside its 3D-printed case](https://cdn.hackclub.com/01a2b496-1a36-7694-be1f-95cc0be5bbb7/Pasted-20image-2020260826173235.png)

We'll be using KiCAD, to create a new project click:  
**File -> New Project -> [Name your project] & save it**

Then, open your schematic ([Project Name].kicad\_sch) by double clicking it.

A schematic describes which components are to be connected (like a wiring diagram); however, it doesn't describe *where* they will be placed, nor *does it physically connect them*. The physical connections will be drawn in the PCB Editor.

## Making the Schematic

Press "a" to open your symbol library, which contains the icons that represent electronic components to be used in the schematic.

The pictures show `USB_A`, a USB Type-A symbol with a shield pin. Our trace plug is just four copper contacts with no metal shield. To match its four pads, choose `Connector_Generic:Conn_01x04` and set its value to `USB_A`. Use the **pin numbers** below even if your symbol looks different.

Press "p" to open the Power Symbol Library (pressing "a" opens the entire symbol library, which includes power symbols, but is slower). Search for `VBUS`.

Press "w" or click on the node to start drawing wires connecting pin 1 (VBUS) on our connector to that power symbol.

Here we are defining that the VBUS pin is connected to the VBUS net. This net will power the rest of the board!

![The VBUS symbol connected to the USB plug](https://cdn.hackclub.com/01a2b496-302a-7940-b714-ada38c6113b3/Pasted-20image-2020260825090639.png)

Connect pin 4 to a ground symbol. Ignore the extra shield connection in the picture. Press "p" and type "GND".

**What is Ground?**

Ground is the **common** reference point of a circuit. We call it 0 V, and the voltage of other circuit nodes is normally described relative to it. Ground is one large net, connected to any component that requires a return path (i.e. electrical)

GND is a net name, meaning anything connected to the GND symbol will be connected to the ground net.

![The GND symbol connected to the USB plug](https://cdn.hackclub.com/01a2b496-3acb-7294-a0ca-3ddcc8a1705e/Pasted-20image-2020260825121833.png)

Next, it's time to add our microcontroller (a.k.a. MCU)! We'll be using the **CH552G** as it can communicate directly with a computer's USB port (no converter needed!), masquerade as a USB device (keyboard/mouse/etc), all while being easy-to-use and cost efficient!

You can read its [datasheet](https://cdn-learn.adafruit.com/assets/assets/000/129/847/original/CH552DS1.PDF?1715004485) for more info, but everything you need for this project will be covered here.

To follow the pictures, import the CH552G symbol I used.

- [Symbol - CH552G.kicad\_sym](https://cdn.hackclub.com/01a03b74-3c10-7f39-8e8c-29b16d6152e9/ch552g.kicad_sym)
  - **Preferences -> Manage Symbol Libraries -> Global Libraries -> Click the +**
  - Enter `CH552G` as the Nickname
  - Click the empty Library Path section then press the folder icon that just appeared, and find the downloaded symbol path
  - To access it press "a", and search it up as usual! It is now part of your KiCAD symbol library.

Place the CH552G MCU, and wire GND to our GND net. Based on the datasheet, we know VCC expects a 5V input, so we'll be connecting it to VBUS.

![The CH552G microcontroller connected to GND and VBUS](https://cdn.hackclub.com/01a2b496-44b9-781b-9b7e-05bd6eedef09/Pasted-20image-2020260825142624.png)

![A decoupling capacitor on the VCC pin](https://cdn.hackclub.com/01a2b496-4ed8-7dd9-8e29-ce230252b4b8/Pasted-20image-2020260825142917.png)

I've added a **decoupling capacitor**, connecting one end to the VBUS rail, and the other to GND. Within the symbol library, type "C" and choose `Unpolarized capacitor`. To edit the value, click on the capacitor then press "e", then edit the value field.

Decoupling caps filter out high frequency noise and can supply stored power suddenly, preventing voltage drops. We are using a 100nF capacitor because small-value ceramic capacitors respond almost immediately to fast voltage spikes and filter out high-frequency noise. (Larger capacitors are better at handling slower, larger power draws, but react too slowly for this use case)

Let's do the same for `+3V3`! Connect a second 100nF capacitor between the MCU's 3.3V pin and GND. We'll use the `+3V3` net again for the boot button.

![A second decoupling capacitor on the 3.3V pin](https://cdn.hackclub.com/01a2b496-5847-71e9-88f7-47b99a7df665/Pasted-20image-2020260825143325.png)

Next we are going to connect our USB data lines to our MCU, this will be how our computer communicates with our microcontroller. Instead of using a wire to connect them, this time I'll use a `Net Label`, it connects items to a net (same as VBUS or GND, but for a custom net).

Press "L" to create a net label, and create one each for D+ and D-. (electrically, using wires is no different, I'm just using net labels to keep organized)

Put the `D+` label on both USB pin 3 and P3.6, and `D-` on both USB pin 2 and P3.7. These are the pins that talk to the computer.

![The D+ and D- pins of the microcontroller connected to the USB plug](https://cdn.hackclub.com/01a2b496-60d8-7fd2-af85-21787975a719/Pasted-20image-2020260825143552.png)

Next we are adding a button to the D+ to enter the bootloader (i.e programming mode). Otherwise, our board doesn't know whether to communicate with the laptop for flashing new code versus running code.

Wire a normally open pushbutton and a 10kΩ resistor in series between D+ and the 3V3 net shown below. Holding it down as you plug in the board pulls D+ high.

![A button and a 10k resistor on the D+ line](https://cdn.hackclub.com/01a2b496-6881-7285-8f32-7b3fc69ef0de/Pasted-20image-2020260825143812.png)

Now it's time to add the LEDs!  
I've used net labels again. My nine LEDs use P1.1, P1.4–P1.7 and P3.0–P3.3. Leave P3.4 and RST unused as shown.

For each LED I've placed a 330Ω resistor in series to limit the current going into the LED (to protect it!). Connect the pin to the resistor, the resistor to the LED's anode, and its cathode to GND.

> Here's where you could get especially creative, you can use these pins for so much more than just LEDs! I'm sticking with LEDs for simplicity and fun :)

![The finished schematic with nine LEDs and their resistors](https://cdn.hackclub.com/01a2b496-7060-7417-9964-d2dfe52c0a5b/Pasted-20image-2020260825210401.png)

### Assigning Footprints

Footprints define the "land pattern" of an electronic component, meaning all its markings, copper pads, holes needed to mount the component to the PCB.

Click on the `Assign Footprints` button on the top bar, and a window will pop up.

Import the USB footprint using the steps below the table first, then search for each part and select its footprint. If the connector is filtered out, clear the footprint filters.

| **Part** | **Footprint** |
| --- | --- |
| CH552G | SOIC-16\_3.9x9.9mm\_P1.27mm |
| C1, C2 | Capacitor\_SMD:C\_0603\_1608Metric |
| Resistor | Resistor\_SMD:R\_0603\_1608Metric |
| LED | LED\_SMD:LED\_0805\_2012Metric |
| Button | SW\_SPST\_TS-1088-xR020 |
| USB Type-A Trace | `usb-a-trace:USB-A` (imported below) |

These packages (sizes) are specific to my project, feel free to adapt them to yours! Though, since our capacitors are for decoupling, I would not make them any larger.

The USB plug is just copper on your board, and its footprint needs to be imported:

1. Download the [USB Type-A Trace footprint](https://cdn.hackclub.com/01a03a68-baaa-7f39-a5ba-93c74dc27232/usb-a-trace.pretty.zip).
2. Make a folder called `usb-a-trace.pretty` and unzip the file into it. You should end up with `USB-A.kicad_mod` inside that folder.
3. Go to **Preferences -> Manage Footprint Libraries -> Global Libraries -> Click the +**.
4. Enter `usb-a-trace` as the Nickname.
5. Click the empty Library Path section, press the folder icon that just appeared, and choose your `usb-a-trace.pretty` folder.

## Laying out the PCB

Hop into the PCB editor by pressing:  
![The PCB Editor button in KiCad](https://cdn.hackclub.com/01a2b496-79a2-75cd-94f1-77ead1f35002/Pasted-20image-2020260825181456.png)

Here is where we turn the circuit we've defined in our schematic into a physical board by laying out our footprints!

![The empty PCB Editor](https://cdn.hackclub.com/01a2b496-8233-7ea8-958c-a22fb212f6c0/Pasted-20image-2020260825181655.png)

### Increasing the board thickness

The default board thickness is 1.6mm, at this height, it will be too loose when plugged in! We need to increase the overall thickness to fix this: in total, the part that goes into the port needs to be 2.0mm thick.

There are two ways to go about this:

1. Model a case --> 3D print it
2. Increase the PCB's thickness

The latter *greatly* increases production costs and I would *strongly* advise against it unless your project's complexity and polish can justify it.

**Option 1: Model a case --> 3D print it**  
In total your board thickness must add up to 2.0mm. Here are two ways I recommend:

1. Total PCB thickness of 1.0mm + 3D print a 1.0mm board
   - To change the thickness, follow the steps under Option 2 below, but adjust the dielectric until the total reads 1.0mm
2. Total PCB thickness of 1.6mm + 3D print a 0.4mm board

Learn how to do this in **Adding a Case** (scroll down!)

**Option 2: Increase the PCB thickness**  
*(I don't recommend this option)*

We are going to update our board thickness to 2.0mm, this ensures that the board will fit snugly in the USB-A port.

Open **File -> Board Setup -> Board Stackup -> Physical Stackup**. Adjust the dielectric until the displayed total is 2.0mm. The exact value depends on your stackup.

![The Physical Stackup page with a total board thickness of 2 mm](https://cdn.hackclub.com/01a2b496-8914-7880-b3b6-4cf37402e8ae/Pasted-20image-2020260825202140.png)

Now, back to our layout! It's currently looking empty, so press "F8" (Update PCB from Schematic), then click **Update PCB** to bring the footprints into the editor.

![All the footprints in one pile after the import](https://cdn.hackclub.com/01a2b496-9281-72bc-94f3-b53c7cda44d6/Pasted-20image-2020260825181843.png)

Here is where you can go wild with your layout! I've seen everything from banana-shaped boards to multiple boards stacked atop one another.

But before you get started, **here are some rules of thumb**:

- Place your USB-A connector at the edge of your board with nothing on its left/right/front, so nothing blocks it from plugging into a port
- Place your decoupling capacitors as close to its subsequent pin on the MCU as possible
  - A larger distance adds additional resistance and inductance, meaning the capacitor cannot respond as quickly

While you layout components, it's useful to see what they would look like in real life. To do so, press Alt+3 to open the 3D viewer!

Here's my final layout:  
![The parts placed in the shape of a USB stick](https://cdn.hackclub.com/01a2b496-9af7-7eac-83da-f405aa97c5c6/Pasted-20image-2020260825191955.png)

The `Edge.Cuts` layer is where the board outline is defined!  
There are some minimal drawing tools on the right, but for more complex outlines it is *much* easier to create it in an alternative software (e.g. Figma) and upload it as DXF or SVG file.

Follow the outline for the USB-A footprint on the `F.Fab` layer **this is crucial to ensure your board fits within the port!**

![The outline of the board drawn around the parts](https://cdn.hackclub.com/01a2b496-a2b1-7f08-98a3-685236730292/Pasted-20image-2020260825192018.png)

### Routing

You may have noticed the thin blue lines linking items together, those are the ratsnest; Each line is a connection that needs to be made —these are what you designated in your schematic!

Make sure by the end of this project you have no ratsnests left!

Press "X" to begin routing (drawing connections). Click on a pad to start and draw a trace based on your ratsnest.

#### Power

For the VBUS net we need to increase the trace width to accommodate the higher current it carries compared to our signal traces (like D+/D- or the LED pins). You can set the trace width by pressing "q" while drawing a trace. Change the trace width from the default (0.2mm) to 0.5mm.

This isn't critical for such a short connection, but it is a good habit!

Rather than routing GND as a bunch of individual traces, you draw a zone using the zone tool on the right bar. Select the layers you want the pour to fill: F.Cu (top) and/or B.Cu (bottom), and pick `GND` as the zone's net. Draw the zone around your whole board, then press "b" to fill it.

![The board with copper zones on both layers](https://cdn.hackclub.com/01a2b496-a9c2-715b-87b2-275189d02fb4/Pasted-20image-2020260825200522.png)

#### Differential Pair

You may have noticed that I have two ratsnests left! Those are special, as they carry data to and from the device (often a laptop) it's connected to. Data is sent on both traces, and must arrive at the receiving end at the same time to avoid a mismatch; therefore, the length of the traces must be the same.

Select a D+/D- pad, and then press "6" (Route Differential Pair). It routes both traces at once, side by side, which keeps their lengths close.
![The board with all its traces and zones](https://cdn.hackclub.com/01a2b496-b370-7583-9464-95ca5a96cb53/Pasted-20image-2020260825201719.png)

### Final Checks!

Run `Design Rules Checker` to check for errors, it'll flag things like unrouted connections, components that are too close together, and much more.

Make sure you address them all!

![The Design Rules Checker without any errors](https://cdn.hackclub.com/01a2b496-bc73-7a5b-9eca-5be48c2669e9/Pasted-20image-2020260825201834.png)

## The Finished PCB!

You made it to the end of the PCB portion of this guide!

![A 3D view of the finished board](https://cdn.hackclub.com/01a2b496-c3d9-7fd3-8d22-97f6e19fe87d/Pasted-20image-2020260825211209.png)

Although... the board is looking a little bare. Let's give it a case!

## Adding a Case

Earlier, if you chose not to increase your PCB thickness to 2.0mm (which is the right decision, it's way overpriced) you'll be needing a case.

At the bare minimum it needs to be beneath the USB footprint section of the PCB to increase the overall thickness. We'll be adding a thin layer under the entire PCB for simplicity.

This guide uses Fusion 360 for 3D modelling. Feel free to use other software you're familiar with, just note that it may be harder to follow along.

To begin, create a new project, we'll be making a `Part Design`. Here's what it looks like:

![An empty Fusion project](https://cdn.hackclub.com/01a2b496-cc56-7817-baa6-7c0613545820/Pasted-20image-2020260826120030.png)

Make a new sketch. The plane you click is the one the sketch will be placed on.

In KiCAD's PCB editor we'll export our board outline **File --> Plot** with the following settings:

![KiCad's Plot window with the DXF format and the Edge.Cuts layer](https://cdn.hackclub.com/01a2b496-d45c-7632-89ec-8c1818c05568/Pasted-20image-2020260826165651.png)

We are exporting the Edge.Cuts layer in millimeters. Press "Plot" to export the DXF.

In Fusion 360, under `Insert` select `Insert DXF`  
![The board outline as a sketch in Fusion](https://cdn.hackclub.com/01a2b496-db41-7b37-8991-9c0182bf95c3/Pasted-20image-2020260826170839.png)

Press "e" to begin extruding and select your sketch. Here I've given the model a height of 0.4mm as my board is 1.6mm in total thickness. This may vary depending on your board thickness.

This model is the bare minimum! It's just enough so that the board fits snugly, and needs adhesive to be attached.

![A flat base in the shape of the board](https://cdn.hackclub.com/01a2b496-e58c-7e51-ac0e-f724b9df5915/Pasted-20image-2020260826173307.png)

**File --> Export --> Choose `STEP Files (*.step)` --> Export**, repeat this for `.f3d` and save both files with your project.

You can make something much cooler than the above, here's what I ended up with:  
![A case with raised walls around the board](https://cdn.hackclub.com/01a2b496-ef13-7a9d-9e92-9529e338fdce/Pasted-20image-2020260826172506.png)

## The Finished CAD

The last thing we need to do in terms of hardware is **create a final assembly!** This means a CAD file that contains all the components of your project, electronics included.

Let's start off by importing our PCB into Fusion 360! In KiCAD's PCB Editor go to **File --> Export --> STEP**. Then in Fusion 360, in a new `Part Design` under **File --> Upload your STEP file.**

![The board imported into Fusion as a 3D model](https://cdn.hackclub.com/01a2b496-f872-7351-9ca3-392b355865cc/image-12.png)

Looks good; However, as you can see from the left hand bar, there are tons of unpositioned individual components. Meaning when you move the PCB, the components won't move with it.

To solve this, we are going to make all the components' positions rigid relative to each other.

**Select everything --> Assemble --> Rigid Group**  
![Fusion's Assemble menu with Rigid Group](https://cdn.hackclub.com/01a2b496-ff64-73cb-92f3-561c8732a440/image-7.png)

Now let's assemble our project, we'll do so by creating a `New Project` and selecting `Assembly Design` (instead of Part Design like we did previously)

Open up the data panel and insert each model into the design.  
![Fusion's data panel with the board and the case](https://cdn.hackclub.com/01a2b497-06be-7924-a7c1-7de48cf23d5c/image-9.png)

> I had to rotate my PCB first by pressing "m" to enter "MOVE/COPY" mode. This board could have also been rotated while inserting it into the design. Otherwise the components would end up joined at a 90 degree angle.

Under relationships, choose `Constrain Components`. We'll be using the default constraint type, "Align".

![Aligning the board with the case in Fusion](https://cdn.hackclub.com/01a2b497-0e31-70ea-a6d4-3accef304e1a/image-10.png)

On each component, select a face/edge/point that sits flush with the corresponding face/edge point on the other component. This may take a few tries to get right!  
![The board placed inside its case](https://cdn.hackclub.com/01a2b497-181a-7187-880d-374be0a8f679/image-11.png)  
This is what it looks like with the PCB inside -- and **now we're done with the hardware design!**

![The board inside its 3D-printed case](https://cdn.hackclub.com/01a2b496-1a36-7694-be1f-95cc0be5bbb7/Pasted-20image-2020260826173235.png)

## Ordering and Soldering

Time to turn your design into a real board.

### Export the manufacturing files

A board factory needs Gerber files (the shapes on each layer) and drill files (where the holes go). In KiCad's PCB Editor:

1. Go back to **File -> Plot**, change the format from DXF to **Gerber** and choose an empty output folder.
2. Check that `F.Cu`, `B.Cu`, `F.Silkscreen`, `B.Silkscreen`, `F.Mask`, `B.Mask` and `Edge.Cuts` are ticked, then click **Plot**.
3. Click **Generate Drill Files**, then **Generate Drill File** to save the drill data in the same folder.
4. Open the layers and drills in KiCad’s Gerber Viewer. Check that the outline is closed, the four contacts are exposed and the holes line up, then zip the folder.

### Order the board and parts

Upload the zip to a board factory such as [JLCPCB](https://jlcpcb.com/). Choose a two-layer bare board and match **PCB Thickness** to your KiCad stackup. Check the preview, especially the plug, and confirm the finish is suitable for exposed contacts with the manufacturer. Check the total cost before ordering.

The board arrives empty, so also order the parts from an electronics supplier, with a few spares. For my design that's one CH552G, two 100nF capacitors, one 10k resistor, nine 330Ω resistors, nine LEDs and one button. Make sure each part's size matches the footprint you assigned.

### Solder the parts

You'll need a fine-tipped soldering iron, thin solder, flux and tweezers. If surface-mount soldering is new to you, watch a video on hand-soldering small parts first. There's nothing to solder on the USB plug: it's part of the board.

1. **CH552G first.** Line up the dot that marks pin 1 with pin 1 on the footprint. Solder one corner pin, check the chip is straight, then solder the rest. If two pins get joined by solder, add flux and drag the iron away from the chip.
2. **Capacitors and resistors.** Put solder on one pad, hold the part in place with tweezers while you melt it, then solder the other end.
3. **LEDs.** These only work one way round. Pad 1 of KiCad's footprint is the cathode (negative side), so check your LED's datasheet to find which end that is.
4. **The button.** Tack down one terminal, check the button sits flat and solder the other terminals. With the board unpowered, use a multimeter to check that the switch closes only while pressed.

Before plugging it in, set a multimeter to continuity mode and check that `VBUS` and `GND` are not connected to each other. A short there could upset your computer's USB port.

If you made a case, print it and attach it beneath the board, keeping adhesive off the contacts. Check the assembled thickness and orientation before inserting the plug. Never force it into the port.

## Programming Your Board

We'll be using the [CH55xduino](https://github.com/DeqingSun/ch55xduino/tree/ch55xduino) as it is one of the simplest ways to program our MCU. It simplifies the complicated set up for our MCU and lets us flash the chip (upload the code) with one click.

> If you want a seriously low level challenge, look into [Keil C51](http://www.keil.com/c51/) or [SDCC](https://sdcc.sourceforge.net/), both methods to program the CH552G. CH55xduino is actually bundling SDCC under the hood.

Install the [Arduino IDE](https://www.arduino.cc/en/software/). In **File --> Preferences --> Settings tab --> Additional Boards Manager URLs** enter:

`https://raw.githubusercontent.com/DeqingSun/ch55xduino/ch55xduino/package_ch55xduino_mcs51_index.json`

This is to add the CH55xduino as a Board Manager (board managers allow your computer to communicate with a board that doesn't come preinstalled), as it isn't one of Arduino's defaults.

![Arduino's Preferences window with the CH55xduino link under Additional Boards Manager URLs](https://cdn.hackclub.com/01a2b497-22b0-7d4a-9fac-440c87219e1a/image-1.png)

Go to **Tools --> Board:"" --> Boards Manager --> Find CH55xduino by typing "ch" --> Click Install**

Here we are installing the CH55xduino board manager.  
![Arduino's Boards Manager with CH55xDuino](https://cdn.hackclub.com/01a2b497-2ad2-7fe0-b856-b10ee911037c/image.png)

Now you should find a new entry CH55x Boards in the list at **Tools --> Board --> CH55x Boards**

Choose CH552 Board from the list  
![Arduino's Tools menu with the CH552 board selected](https://cdn.hackclub.com/01a2b497-334b-7342-82c3-c0a9a67f00c1/image-4.png)  
Open the standard Blink example from **File -->Examples -->01. Basics -->Blink.** This will give you some basic code to make an LED flash!  
![Arduino's File menu with Examples, 01.Basics and Blink](https://cdn.hackclub.com/01a2b497-39e3-7eb4-9a58-a97f4cbbbd75/image-2.png)

Change the pin number in Blink example. For example, if you have an LED you want to blink on P3.0, you will write pin 30. Here I'm using P1.1, pin 11.

```cpp
#define LED_BUILTIN 11 // pin P1.1
// the setup function runs once when you press reset or power the board
void setup() {
  // initialize digital pin LED_BUILTIN as an output.
  pinMode(LED_BUILTIN, OUTPUT);
}
// the loop function runs over and over again forever
void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}
```

With your board soldered:

1. Compile the sketch by hitting **Verify**.
2. Hold the button down, then plug the board into your computer while still holding it. Release the button once it's plugged in. This puts the board in bootloader (a.k.a. programming) mode.
3. Press **Upload** straight away. The chip only waits in bootloader mode for a short time, so if the upload can't find it, unplug the board and repeat step 2.

The LED on P1.1 should now blink for a second on and a second off. Try changing the delays to `250` and uploading again.

After the first upload, pressing **Upload** is usually enough, because CH55xduino puts the chip into bootloader mode for you. The CH552 uses the same USB connection for both running your program and uploading new code, so if your code has a bad bug it can crash the USB system and your computer loses the chip. If this happens, fix the code and upload it with the button again.

If your computer can't see the board at all, the [CH55xduino README](https://github.com/DeqingSun/ch55xduino/tree/ch55xduino) explains the Windows driver and the extra rule file Linux needs.

If you're not sure how to continue programming your board, check out the following resources:

- [CH55xduino](https://github.com/DeqingSun/ch55xduino/tree/ch55xduino)
- The CH55xduino examples under **File -> Examples**: we used "Blink", but there are plenty more!
- [Arduino Programming Language Docs](https://docs.arduino.cc/language-reference/)
- [Paul McWhorter's Arduino Lessons Playlist](https://www.youtube.com/watch?v=d8_xXNcGYgo&list=PLGs0VKk2DiYx6CMdOQR_hmJ2NbB4mZQn-)
