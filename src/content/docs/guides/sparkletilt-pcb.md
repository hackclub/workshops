---
title: "SparkleTilt: Design a Digital Level PCB"
description: "Build your own Arduino-compatible board that measures how far it is tilted and shows it with lights."
type: batch
authors:
  - { name: "karmanyaahm", github: "karmanyaahm" }
source: "https://jams.hackclub.com/batch/sparkletilt-pcb"
topics: ["PCB", "Hardware"]
category: "Boards to build"
tags: ["atmega"]
languages: ["C"]
difficulty: advanced
time: "8 hours"
thumbnail: "https://cdn.hackclub.com/01a28ff1-286f-7452-8bd0-b2313faef398/00001__1__50_50.webp"
imported: true
---



## Part 1: Microcontroller Circuit Design

Let's design an Arduino Nano-compatible microcontroller board using KiCAD!

If you follow through these 4 jams, your finished SparkleTilt will look something like this - but with your very own design customizations!

![A finished SparkleTilt board with its LEDs on](https://cdn.hackclub.com/01a28ff1-175a-736b-8db8-a9be39b3d998/031picture.jpg)


<details>

<summary>Video Demo</summary>

<iframe width="560" height="315" rel="0" src="https://www.youtube-nocookie.com/embed/px2V8bZMeLI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</details>

### Prerequisites

If you are not already familiar with the basics of using an ECAD tool like EasyEDA or KiCAD, check out another jam like [the PCB Hacker card](/guides/hacker-card/). The rest of this workshop will assume you know how to draw a schematic from pictures.

<!-- Ideally a better version of this video will be made by a Hack Clubber, but this is the best basic video we have now -->
[This YouTube video](https://www.youtube.com/watch?v=EPH23zhPg50) demonstrates the basics of navigating around KiCAD.

In addition, the rest of the workshop assumes you know basic electronics terms like:
1. Resistor: A resistor limits the electric current that flows through a circuit. Resistance is the restriction of current.
2. Capacitor: A capacitor stores charge, and thus energy. It's like a tiny battery that charges and discharges very quickly.
3. Diode: A diode only allows current to flow in one direction. It also drops a little bit of voltage, turning that energy into heat.
2. Microcontroller: A microcontroller (aka MCU) is a system on a chip that contains an integrated processor, memory, and input/output peripherals, which are used to interact with other electronic components.

### Part Selection

Step 0 of designing a board is to clearly define what problem you need the board to solve. Here, we are making a nice looking level. The primary goal is to demonstrate electronics and PCB concepts. A secondary goal is to have an attractive and fun level.

Step 1 of designing a board is selecting your core components:

1. Microcontroller: ATmega328P. The ATmega series is the most robust and common 8-bit MCUs, being used in many Arduinos since the beginning. Additionally, it requires very few external components and runs over a wide range of voltages (1.8V-5.5V). It's also one of the very few microcontrollers that is a *Basic Part* on JLCPCB. And, it's available in a QFP package so it can be hand-soldered. It doesn't have many fancy features, but it's simple and robust.

2. USB-Serial Interface: CH340N. Because the ATmega328P doesn't have a built-in USB interface, we need a USB-UART IC. The CH340C worked well for @Hugo[^1], and it's very cheap, so I'm using the CH340N. The CH340N is the cheapest IC from the CH340 series that has an integrated clock, meaning fewer components are needed.

3. Pinout: While not technically a component, we will follow the standard Arduino Nano pinout. This really doesn't matter— unless you value your future self's sanity when trying to wire up new components.

Now on to the actual circuit.
Make sure you have KiCAD downloaded, then set up a new project, and open the schematic editor.

### Core (Microcontroller)

First, we place the heart of our system, the ATmega328P-AU, in a TQFP package [Search: ATmega328P-A]. This is NOT the ATmega328PB, which is not backward compatible with the ATmega328P.

#### Power

![The ATmega328P with two capacitors on its power pins](https://cdn.hackclub.com/01a294f4-5dcb-7be5-b466-41b7290ca38a/21.webp)


Then, we need to connect the power pins to power *nets* and place *decoupling capacitors*.

**Nets**: Nets like VCC and GND serve as abstractions for actual connections in our schematic. If we connected every single chip to a central VCC and GND point in our schematic, it would be very messy. These symbols tell the PCB Designer that we need to connect those pins while keeping the schematic clean.

**Decoupling Capacitors**: AKA Bypass Capacitors. A decoupling capacitor is placed very close to the chip that needs or supplies power. When a chip suddenly demands power, it provides it while the battery and other components ramp up, essentially like a dam controls a river. When there are voltage spikes or noise, it absorbs them, while letting normal DC power pass along. So, these have to be as physically close to their parent IC as possible in the PCB layout (in Part 2).

In the KiCAD parts list, search `C` and after placing it change the *value* field to the correct number and units, 100nF in this case.

Your *reference designator* numbers for C may be different from the image (C1 and C2). VCC and GND are also parts that can be imported like any other parts. And feel free to delete the labels on GND to reduce clutter.

#### Clock

![A 16 MHz crystal with two 12 pF capacitors on the XTAL pins](https://cdn.hackclub.com/01a294f6-38a1-73e5-8a23-d3efcbf257a3/32.webp)

The datasheet for our crystal, C13738, shows that pins 2 and 4 are connected to ground [Search: Crystal_GND24].

Now that our MCU is powered, it needs a clock to tick to[^3]. We can configure the ATmega328P to use this 16MHz crystal rather than run at its default of 1MHz.

This crystal needs an accompanying capacitor connected to ground on each pin. 

<details>

<summary>How did I come up with the value of these capacitors?</summary>

```
C = 2 * CL - CS
```
Here, C is the capacitor we need, CL is the load capacitance specified by the crystal manufacturer, and CS is the stray capacitance of the microcontroller pin. In our case CL (of the crystal) is 9pF and CS (of XTAL1/2) is 6pF (as specified by the datasheet).

So, we use 12pF capacitors.
</details>

[^3]: Yes, while the ATmega328P does have an internal clock, it's kinda inaccurate and could cause issues with serial communications. The simple and safe choice is to use an external crystal which are typically accurate to 20 parts per million, a opposed to the 5% (5 parts per hundred) of the ATmega's intenal clock.

#### Reset

![The RESET pin with a 100k resistor to VCC and a switch to ground](https://cdn.hackclub.com/01a294f7-3620-7486-a0b9-4f30d115a740/43.webp)

The bar on top of RESET means that it is active low, GND (0V) will reset the MCU and it should be at VCC (5V) during normal operation. The SPST button here is JLCPCB's basic push button which connects RESET to ground when pressed [Search: SW_SPST]. 

The resistor R6 [Search: R] is a pull-up resistor, a high-resistance resistor that gently pulls the RESET pin HIGH without passing too much current through it. This allows the switch to pull the RESET pin down without causing a short circuit, while preventing random noise from pulling RESET down.

Labeling this wire as RESET connects it to the RESET *net*. If we place another RESET label somewhere else on this page, our ECAD tool will understand that these two points have to be connected, just like the GND and VCC nets. Press "L" to activate the label tool.


#### Label Pinout

![The ATmega328P with a label on every pin](https://cdn.hackclub.com/01a294f8-4d38-7341-b848-fd6dd63e903b/54.webp)


After this, we need labels telling us which MCU pin is which Arduino Nano pin.

These are global labels. Unlike the RESET label, these work on all pages of the schematic. You can press "CTRL+L" to create a gloabl label.

### Headers

![The Arduino Nano header and the ICSP header with their labels](https://cdn.hackclub.com/01a28ff1-198b-7485-8a15-9892a3700e6c/15.png)

First, we have the traditional Arduino Nano pinout [Search: Arduino_Nano_v3] connected to our labels, telling the ECAD software we want these headers connected to the prespecified microcontroller pins. Since this whole board is running at 5V, just mark 3V3 as NC (No Connect).

We also have the ICSP header [Search: Conn_02x03_Odd_Even], which is used for flashing the Arduino's bootloader. It has all the SPI pins in one neat package, MISO, MOSI, SCK, RESET, VCC, GND.

Once you have a label, you can press 'x' to flip it horizontally.

### USB

We start with the 16 Pin USB 2.0 Type C receptacle, C165948.

![The USB-C connector with its resistors and diode](https://cdn.hackclub.com/01a28ff1-1c24-7e22-a318-ce47f56e65d6/1usb.png)

NC: SBU1/2 and Shield/Shell (shield is only for hosts).

GND goes to our ground net.

Mark VBUS with a net, and then run it through a diode [Search: D] to the VCC net, which powers everything else on this board. 

Since we will be powering a bunch of LEDs, I picked a big diode JLCPCB had as a basic part, C35722. Set the *value* field to the part number so you can find it later. This diode prevents current from going back into your computer if both USB and 5V pins are plugged in.

Then, to tell the USB-C port that we are drawing power from it, CC1 and CC2 have to each be connected through separate 5.1k resistors to ground[^4]. That tells the USB-C power adapter that we can draw up to 5V 3A.

You can download the KiCAD CH340N footprint here: [ch340n.kicad_sym](https://cdn.hackclub.com/019c5a6b-59ff-72a5-96af-9ca92cb1ac99/ch340n.kicad_sym). Then, put it in your project folder and add it to your symbol library in Preferences > Manage Symbol Libraries > Project Specific Libraries.

![KiCad's Preferences menu with Manage Symbol Libraries selected](https://cdn.hackclub.com/01a294f9-70b7-7af3-aa66-17ac910348b6/87.1.webp)

![The Symbol Libraries window with the new library under Project Specific Libraries](https://cdn.hackclub.com/01a294fa-fe13-773d-9a5c-18d6c15c1a45/97.2.webp)


![The CH340N chip with its capacitors and two LEDs](https://cdn.hackclub.com/01a28ff1-1e33-7df6-9e61-cb1702f88c50/0ch.png)

Now, we can connect our UART chip, the CH340N. Both D+ and D- from the USB-C connector go to D+/- on the CH340N. As specified in its datasheet, both V3 and VCC get 100nF decoupling capacitors. RTS goes to RESET through another 100nF capacitor; this capacitor makes the RESET pin briefly pulse low instead of staying low forever (avoiding bootlooping the MCU).

RXD and TXD (USB directionality), are connected to their microcontroller pins D1 (MCU's TX) and D0 (MCU's RX) respectively with some status LEDs [Search: LED, Value: GREEN/YELLOW].

[^4]: 5k1 is just a concise and clear EE way of saying 5.1k. The units are context dependent, so here it means kilo - ohms.

### Done!

Now you have a simple Arduino Nano-compatible board schematic! Check out Part 2 to turn this into a PCB, or jump to Part 3 to add more features to this board[^2].

![The finished schematic, split into headers, USB connection and ATmega328P core components](https://cdn.hackclub.com/01a28ff1-2043-7d63-a01e-e6b59f3a0292/201full-kicad.svg)

<!-- footnotes -->

[^1]: Thanks to Hugo Hu for his instructable, this schematic is based on that design: https://www.instructables.com/ATmega328P-Corgi-Arduino/

[^2]: **WARNING**: You will need another microcontroller board to flash the bootloader on this ATmega328P before you can program this board. Ask in Slack if you have ANY questions about this.

## Part 2: Turn a KiCAD Schematic into a PCB

In this jam, we will turn our schematic from Part 1 into an actual PCB layout.

   
:::note[This Jam is in Beta]
We need your help and feedback on the clarity of this jam. [Open it](https://github.com/hackclub/jams/blob/main/jams/batches/sparkletilt-pcb/part-2/en-US.md)
:::


### Prerequisites

The rest of the workshop assumes you understand PCB Basics like:

1. Traces: A continuous stretch of copper that connects multiple parts.
2. Layers: Layers are parallel surfaces of *stuff* on your PCB. There are a bunch of different kinds of layers, like:


**KiCAD Layers:** [^4]

`F.Cu`/`B.Cu`: The layers of copper on your PCB. The conductive traces on your board should live on these layers. Separate conductive traces can not cross each other on the same layer, you must use a via to connect two layers and not cross traces on the same side of the board.

`F.Silkscreen`/`B.Silkscreen`: The printed (silkscreened) layers on your PCB. These are either white or black and must be monochrome (you can't have gradients, everything must be a clear line). Anything can go on these layers, they are simply printed.

`F.Paste`/`B.Paste`: Anything that will be soldered needs to have paste on it. You probably don't need to mess with this layer unless you know what you're doing, it should be automatically handled by your part footprints.

`F.Mask`/`B.Mask`: The soldermask is the colored coating that goes on the board. By default, it covers everything except pads and is what gets printed on. Removing soldermask can be used to expose copper for cool effects.

Objects > Ratlines: These have no impact on the final production of your board, they are simply guides to tell you where you still need to draw traces.

`Edge.Cuts`: This is the actual outline of how your board will be cut.

`User.Comments`: This layer has information that will not be printed on the board and is only visible in KiCAD. Think of it as comments in your code.


Reminders:
- Make sure you draw your traces! You shouldn't have any ratlines on your board when you send it for production.
- Remember separate conductive traces cannot touch each other.
- You can use a combination of layers to design the look of your board.
- You almost always want to have the traces of your board covered with soldermask, but it's typically ok to have other copper regions exposed, just remember it might tarnish.
- JLCPCB engineers will review manufacturing details of your design before production, if they spot any issues they'll send you an email to check it. However, don't rely on this to catch circuit issues.

### Footprint assignment

Footprints are the exposed copper pads on the PCB for each component. They represent the physical size and shape of the components.

First, click on 'Run footprint assignment tool'.

![The Run footprint assignment tool button in KiCad](https://cdn.hackclub.com/01a294f3-c2ab-703f-b43e-9e97a9746c4e/100.webp)


In the new window, under Footprint Filters, select the first one - "filters defined in symbol" - but deselect the other two.

![The first footprint filter button turned on](https://cdn.hackclub.com/01a294f5-3d53-7d23-8c01-453e8aa95fd3/10.1.webp)


Now, you should have a window like this with some footprints autofilled, others empty.

![The Assign Footprints window with some footprints filled in](https://cdn.hackclub.com/01a294f6-f13d-77f7-b07c-5ac61bef55cd/20.2.webp)


Some footprints, like the Arduino Nano outline, which is not a real component in this case, only have a few options. Double-click on `Module:Arduino_Nano_WithMountingHoles` to select it.

![The footprints for the Arduino Nano, with and without mounting holes](https://cdn.hackclub.com/01a294f7-be16-7f76-8574-f6cfa9a261d8/30.3.webp)


#### Generics

0402, 0603, 0805, and 1206 are common sizes of small two-terminal SMD components like resistors, capacitors, and diodes. 0805 is very common and somewhat convenient to place by hand, so we will use **0805** for all our components[^1].

<a href="https://commons.wikimedia.org/wiki/File:SMT_sizes,_based_on_original_by_Zureks.svg" title="Zerodamage, CC BY 3.0, via Wikimedia Commons"><img src="https://cdn.hackclub.com/01a2b5be-3cef-73a3-a495-5cdde4d26279/SMT_sizes-2C_based_on_original_by_Zureks.svg" width="256" alt="The common sizes of surface-mount parts drawn next to each other" style="background: #fff" /></a>

To find our first capacitor, go to [jlcpcb.com/parts](https://jlcpcb.com/parts). In this case, we will search for 100nF, our first capacitor.

![A search for 100nF on JLCPCB's parts page, with the Basic Parts checkbox](https://cdn.hackclub.com/01a294fa-2c84-7231-bd00-6e64d5a7b688/40.4.png.webp)


Then, scroll down and **select "Basic Parts"** to find the parts that don't have the extended fee and we see that they do have 0805 available. So, click on the component and search for 0805 in footprint selection. Do this for each component.

You should find that all of the components have 0805 parts available and in stock.

Specifically, all capacitors will be: `Capacitor_SMD:C_0805_2012Metric_Pad1.18x1.45mm_HandSolder`[^21]
all LEDs will be `LED_SMD:LED_0805_2012Metric_Pad1.15x1.40mm_HandSolder`, and all resistors will be `Resistor_SMD:R_0805_2012Metric_Pad1.20x1.40mm_HandSolder`.

[^21]: These HandSolder footprints do not mean that you have to hand solder them. JLCPCB will still assemble these components for you. HandSolder footprints simply give you more space under component - just in case you need it to fix stuff. Picking the non-handsolder versions of these footprints is perfectly fine.

#### Specific Components

If you look up the Diode `C35722`, you will get its LCSC page, which says the package is `SMC(DO-214AB)`.

![The LCSC page of a diode with the package SMC(DO-214AB)](https://cdn.hackclub.com/01a294fb-74d6-7de7-90d2-db836c523035/50.5.webp)


Going to the Datasheet also confirms this.

![The diode's datasheet with the package DO-214AB (SMC)](https://cdn.hackclub.com/01a294fc-3628-7fe3-8b9a-a2eeb6abdf27/60.6.webp)


Then, in KiCAD, after selecting the diode, we can search for the package. While there are no results for DO-214, SMC shows up and we can select `Diode_SMD:D_SMC_Handsoldering`.

![A search for SMC with the hand-soldering footprint selected](https://cdn.hackclub.com/01a294fc-c84a-7096-a12b-3b634a96bd05/70.7.webp)


Do the same reseach with the Crystal to get the footprint/package.

<details>

<summary>Did you try it yourself? Click here for the Crystal's footprint.</summary>

Looking up the part number, C13738, for the crystal on [jlcpcb.com/parts](https://jlcpcb.com/parts) should give the package, `SMD3225`, which is the KiCAD footprint `Crystal:Crystal_SMD_3225-4Pin_3.2x2.5mm_HandSoldering`.

</details>

Similarly, for the ICSP header, you will get the right result by searching for `2.54mm` (i.e. 0.1 inch pin spacing), and `2x03` (6 pins arranged in 2x3): `Connector_PinHeader_2.54mm:PinHeader_2x03_P2.54mm_Vertical`.

![A search for 2.54mm with a 2x03 pin header selected](https://cdn.hackclub.com/01a294fe-42b7-74ea-b730-e4d7f94a2c43/80.8.webp)



#### Other components

You might've noticed that my original footprint assignment window had some components filled out already. This is because chips like the ATmega328P-AU only have one footprint - that's what the `AU` designates.

Others, like the switch, were found by searching for their part number, `1187A`, in the footprint window.

Lastly, some components like the USB-C Receptacle can be weird. While there are hundreds of different manufacturers of USB-C ports and receptacles, there are only a few common designs. However, there is no way to confirm which part uses which design without manually checking each dimension, so I just used the popular `HRO_TYPE-C-31-M-12`.

---

Now that our footprints are all selected, we can move on to the PCB!

![The full list of parts with their footprints](https://cdn.hackclub.com/01a294ff-3b08-7526-ad24-2ae287b1e8c7/90.9.webp)


### PCB

#### Setup

![The Open PCB in board editor button in KiCad](https://cdn.hackclub.com/01a29500-142a-7d37-a14a-5e28747d2402/231.webp)


Click 'Open PCB in board editor' in the schematic view.

![The Edit board setup button in the PCB Editor](https://cdn.hackclub.com/01a29500-9ebb-79e7-a540-77be3f86276d/342.webp)


In the PCB editor, click on 'Edit board setup'. This is where we will set the constraints of our design.

![The Pre-defined Sizes page of the board setup, with track widths of 0.5 and 0.3 mm](https://cdn.hackclub.com/01a28ff1-22ea-7fa6-8bbd-fa62161a4dad/06.png)

Then, in Design Rules > Pre-defined Sizes, specify how wide you want your traces, vias, and differential pairs will be. KiCAD will let you pick between the options here when designing your board. We will set a track width of 0.3mm for signal traces, 0.5mm for power traces, and 0.7mm diameter vias with a 0.3mm hole[^6]. 

Then, press OK to save and exit board setup.

[^6]: These sizes are just arbritary sane defaults. The point I'm illustrating is that your power traces should be big to reduce their resistance, and signal traces can be smaller. Things get more complicated if you're doing AC power, RF or audio signals, but that's way beyond the scope of this jam (and my knowlege :)).

#### Set Up Components

![The Update PCB with changes made to schematic button](https://cdn.hackclub.com/01a29501-c0e3-71b0-a4ab-b4c7e60d60ff/617.webp)


Now, in the board editor window, clicking on 'Update PCB with schematic' brings in all your components to the PCB page. If you make schematic changes, you can click on this to bring in your new parts. In the Update PCB window options, check Delete footprints and Replace footprints and click on Update PCB.

![All the parts placed next to each other on the empty board](https://cdn.hackclub.com/01a29502-03cc-7092-bc57-bf1983bc4fa5/628.webp)


Place them off to the side for now.


#### Board Edges

![The layer list with the pointer at Edge.Cuts](https://cdn.hackclub.com/01a29502-90e9-7bc0-b2db-bce4c45ee3ed/639.webp)


Now, to define the edges of our board, select the `Edge.Cuts` layer in the layer menu.

![The Draw a circle button in the PCB Editor](https://cdn.hackclub.com/01a29503-e6db-7936-8252-1da6ea10865b/1110.webp)


You can use the shape tools to draw the outline of the board, or...

![The Import Vector Graphics File window with an SVG file and the User.Drawings layer](https://cdn.hackclub.com/01a29504-dcc1-7f18-87c5-ab199fea156e/1211.webp)


you can go to File > Import > Graphics to import a custom **SVG**. You can **pick whatever shape you like here**.

> *Note*: In part 3 of this jam, we will be adding more features such as an LED strip and accelerometer to make a level. Make sure your design will support the physical realities of being a level, such as having two points to balance on, which do not have any ports. Also, consider how your LEDs will physically and aesthetically fit.  Make a rough paper sketch if that helps.
> Of course, none of this applies to you if you have different plans for your board.

![A white longhorn silhouette placed over the Arduino Nano footprint](https://cdn.hackclub.com/01a29505-91fc-7a60-8eda-ecd9c79caa69/1312.webp)


By default, your drawing probably won't fit the Arduino Nano template.

Delete the first import and go back to File > Import > Graphics. Play with the scale setting until your design snugly fits the Arduino Nano template (while leaving space for other components).

> This step will take some trial and error.

![The silhouette made larger, so it covers the footprint](https://cdn.hackclub.com/01a29505-e138-7014-a8cb-bb43a4705c29/1413.webp)


Clean up the drawing to only leave one continuous board shape.

![Selecting a small registered trademark sign, to delete it](https://cdn.hackclub.com/01a29506-1fb8-766e-9456-3bf0363a93c2/1615.webp)

![The Polygon Properties window with the Edge.Cuts layer and Filled shape turned off](https://cdn.hackclub.com/01a29506-72f9-7376-a573-c09a2637326b/1514.webp)



Double-click the shape and set it up like the image above.
- Not Locked
- Not Filled
- Line width: 0.6mm
- Line Style: Solid
- Layer: Edge.Cuts

> In case you don't have a nice SVG, but do have a solid shape image, try KiCAD's Bitmap to Component converter. Paste the Footprint into your PCB design, Right Click > Edit Footprint, and follow the above steps.

#### Components

> Note: Many of the choices in this section will depend upon your outline. Feel free to ask for help on the Hack Club Slack.

![The outline of the board, with the Arduino Nano footprint inside it](https://cdn.hackclub.com/01a29506-bf2c-77ff-88c6-7deacaf043e9/1817.a.webp)


After you position the Board Edge and Arduino Template, lock them in place (Select Both > Right Click > Locking > Lock) to avoid accidentally moving them.

Then, start placing the major components: USB Port, ICs, Microcontroller, buttons, etc. 

**Have your schematic split screened with the PCB layout**. Whenever you click on a component in one, it will be focused in the other. This way, you see what passives[^20] go with which major components and you can place them logically near each other. The decoupling capacitors for an IC must be right next to it.

[^20]: Resistors, capacitors, diodes, etc. In this context, equivalent to minor/support components.

Rotate them to a position that'll make running traces convenient. For example, you want the D+ and D- pins of the USB controller to be facing the port, and the TX, RX pins to be facing your microcontroller. You can rotate things 90 degrees by pressing 'R' on your keyboard, or set a 45 degree offset for the MCU by going to properties.

![The Footprint Properties window with an orientation of 45 degrees](https://cdn.hackclub.com/01a29507-8cde-76be-a4ce-e61f291967a9/1917.webp)


This is how I roughly laid out the core components within the Arduino Nano footprint. Some large components like the reset switch and diode are outside the main nano footprint. The red pads indicate that these are all on the `F.Cu` layer. This is the front of the PCB. While a typical Nano design needs to be two-sided (have components on both the front and back) to fit within that footprint, here, we will make a larger, one-sided board to keep assembly costs down.

> You have to be clever and very deliberate with the placement for your components so minimize the amount of wiring going around other things. Spending a little bit more time on this step will make your routing life sooo much easier. Take inspiration from my layout, but you can't just copy it becase my reference numbers are different. Look at the schematic and see which component connects to what.

![All the parts placed inside the board outline](https://cdn.hackclub.com/01a29507-d6b6-77da-957d-fff6e5af40c1/2018.webp)

![The USB connector and the parts around the CH340N chip up close](https://cdn.hackclub.com/01a29508-61da-71b8-810a-930cedbc32ce/2219.webp)

![The microcontroller at a 45 degree angle, with its parts around it](https://cdn.hackclub.com/01a29508-d9f6-7347-9adb-41aad568b475/2119.5.webp)





> Note: This layout took several rounds of iteration between layout and trace routing to generate. It's absolutely fine, and in fact, necessary to come back to rearrange your components if you find your layout doesn't work when routing traces. If this is your first complex board, you'll quickly find that learning routing is the most tedious part of your board, but obviously necessary to get your board working.

![KiCad's View menu with 3D Viewer selected](https://cdn.hackclub.com/01a29509-5ebd-78ce-aaf5-c51eebee6b42/2420.webp)


While laying out your board, the 3D viewer is a very useful tool. Use "Alt+3" to open it.

![The 3D viewer with the red board and its USB-C connector](https://cdn.hackclub.com/01a29509-dec6-702e-8acc-0a020ad35cb0/2521.webp)


If some components are not visible, go back to your board design and double-click the part to open properties.

![The 3D Models tab of the Footprint Properties window, with a preview of a chip](https://cdn.hackclub.com/01a2950a-17bf-7c90-905e-9eaf7ee8e150/2622.webp)


Make sure you're in properties for the whole component, not just one pad or silkscreen, and then open the '3D Models' tab. Click on the file browser for the 3D model line. These are the correct models:

- USB Connector: `${KICAD7_3DMODEL_DIR}/Connector_USB.3dshapes/USB_C_Receptacle_GCT_USB4105-xx-A_16P_TopMnt_Horizontal.wrl`
- CH340N: `${KICAD7_3DMODEL_DIR}/Package_SO.3dshapes/SOIC-8_3.9x4.9mm_P1.27mm.wrl`
- SW1: `${KICAD7_3DMODEL_DIR}/Button_Switch_SMD.3dshapes/SW_SPST_TL3342.wrl`

These may vary based on your version of KiCAD.

#### Routing

To route tracks, follow the Ratsnest (thin blue lines connecting matching nets), and connect the pads. Look at the schematic to see which parts should go where. **Start with data signals, and do power and ground later**. An efficient layout, one that uses less wires, is often the mostly aesthetically pleasing too.

Try to use the higher thickness 0.5mm trace for sensitive applications like the decoupling capacitors, clock, power lines, etc if you can fit it, and 0.3mm for regular data lines[^6].

![The track width menu in the PCB Editor](https://cdn.hackclub.com/01a28ff1-2592-7fbd-9359-330fe797834f/4screenshot_20230921_041203.png)

The following images are how router the traces:

Note: You can press "x" when hovering over a pad to start a trace.

In the Appearance sidebar go to Objects > Locked Item Shadow, and hide it to clean up your layout a little bit. Feel free to play with the opacities of other elements to get to a point that you are comfortable with.

![The traces between the USB connector and the CH340N chip](https://cdn.hackclub.com/01a294f3-026e-702e-907a-73aba82dc3ff/023.webp)

![The first traces between the microcontroller and its parts](https://cdn.hackclub.com/01a2950a-a71f-7c52-8edf-96fdd135e222/2824.webp)



The purple lines are the 'Courtyard' - they show you how close two components can be without physically interfering, so, you keep the decoupling capacitor and IC's courtyards very close to each other.

![All the traces that fit on the front of the board](https://cdn.hackclub.com/01a2950a-e1a9-76bd-b0a0-738734e9ef5c/2925.webp)


And then, connect the microcontroller pins. In my layout A0-A5, D0, D1, D5-D13 can be routed on the top layer as shown above.

> I have to emphasize, this is just what I came up with. This is not the right layout, this is not the best layout. It's one out of the infinite possible arrangements of these traces.


#### Two-layer routing

Now because there is no way to connect D4 of the microcontroller to the header pin, we will have to jump layers. A via is a tiny hole in your board that connects traces on two sides. It's drilled into the PCB and filled (or plated) with copper to connect the two sides.

First, press 'X' to start running a trace away from D4, towards the inside of the microcontroller.

![A short trace from the D4 pin that ends in a via](https://cdn.hackclub.com/01a2950b-1ce8-782f-94dd-eb730b87efc4/3026.webp)


Move to some empty space then press 'v' to create a via.

![A blue trace that starts at the via](https://cdn.hackclub.com/01a2950b-57cc-7403-98d5-707b003e59ee/3127.webp)


Click to place the via, and now you can drag a blue trace - on the back side of the board.

![The finished blue trace from the via to the D4 header pin](https://cdn.hackclub.com/01a2950b-a144-7343-b5d5-565554cc9058/3228.webp)


Click on D4. Since D4 and other pins are through holes, you can connect traces from either layer to them.

![More pins connected with blue traces on the back](https://cdn.hackclub.com/01a2950b-dca1-7b08-83a6-a3691d31deb8/3329.webp)


Just like D4, use vias on A6, A7, D2, and D3 to reach their respective header pins. 
- If your via is too close to a pad, solder might flow into it and prevent the pad from being properly attached. So, even though KiCAD doesn't stop you from doing that, stay a safe distance away from pads.
- Note how this uses vias to cross A6 and A7. This prevents us from having to run A7 all the way outside the headers to loop around.

You can click on the blue `B.Cu` layer in the Layers sidebar to visually bring the back layer traces to the front.

![All the data pins connected to the headers](https://cdn.hackclub.com/01a294f4-1dd7-7d24-b4e9-f91e26a82a74/130.webp)


Just like that, use vias and thoughtful crossings to connect D0/D1 to the USB chip and D11/12/13 to the ICSP header. However try to minimize the length of traces on the back, because of the [ground plane](#ground-plane) we will later put in.


#### The other tracks

![The Reset trace highlighted, from the switch to the microcontroller](https://cdn.hackclub.com/01a2950c-1835-74da-94c8-55140f885c0d/3631.webp)


And then you can run the Reset track.

![The VCC trace highlighted along the edge of the board](https://cdn.hackclub.com/01a2950c-643a-738b-a2ee-fa31ee51e6fc/3732.webp)


And VCC.

![The VBUS trace highlighted, from the USB connector to the bottom of the board](https://cdn.hackclub.com/01a2950c-a6fd-7797-863b-1b89ba44f582/3833.webp)


And then a little bit of finagling with the A6, A7, and D13 vias lets us run VBUS under the Microcontroller, straight up to the USB port.

Now, we only have ground pins left, and for that, we'll do something special.

#### Ground Plane

A ground plane is a large continuous chunk of copper on a layer. It creates a low impedance i.e. clean and easy path for ground current to return. (Because physics) Having an adjacent ground plane also reduces the interference between parallel traces.  More complex 4 layer boards might even have a plane for VCC power. In this board, the ground plane will take up all the unoccupied space on the `B.Cu` layer.

![The Add a filled zone button in the PCB Editor](https://cdn.hackclub.com/01a2950c-e479-7357-b592-9ed9bec992e9/3934.webp)



First, click on 'Add a filled zone'.

![The Copper Zone Properties window with the B.Cu layer and the GND net selected](https://cdn.hackclub.com/01a2950d-208d-7b4b-a9b3-b8990a338269/4035.webp)


Then, click on a point far outside the edge of the board and set up the Copper Zone to be connected to ground, and to remove islands below 10mm^2.

![A shape drawn around the whole board for the ground plane](https://cdn.hackclub.com/01a2950d-7712-7667-a0bc-6c8955813a32/4136.webp)


Then, draw a shape encompassing the whole board and press 'B' to build the plane.

![The Objects sidebar with a slider for the opacity of zones](https://cdn.hackclub.com/01a2950d-ac6f-7369-85dc-1e053a773444/4237.webp)


You should play with Zone opacity in the Objects sidebar to find something good for you.

![A trace from a GND pad that is about to end in a via](https://cdn.hackclub.com/01a2950d-ecbb-71be-b3f1-73aefeac7b43/4338.webp)

![The GND pad connected to a via](https://cdn.hackclub.com/01a2950e-2823-7f9c-a2dd-566a6ba3cac1/4439.webp)


Then, start dropping vias from ground pads. Press escape when it draws a blue trace, you only need the via here.

![All the ground pads highlighted with their vias](https://cdn.hackclub.com/01a2950e-627d-731a-8405-091b81b23f66/4640.webp)



The through-holes should connect themselves to the ground plane.
This is what all the grounds look like.


### (Optional) Header Pins
<details>

<summary>If you want your PCB manufacturer to install Arduino Header Pins on your board.</summary>

This could be useful if you want to mount your board onto a breadboard but don't have soldering equipment.

Go back to your schematic and add these two `Conn_01x15_Pin` symbols and connect them to the correct nets.

![Two 15-pin connectors with the pins of an Arduino Nano](https://cdn.hackclub.com/01a2950e-b195-7d0b-9b02-cad27077f157/5653.webp)

> Note how D0/D1 are flipped relative to the rest of the pins.

In the footprint selection window, select `PinHeader_1x15_P2.54mm_Vertical` for both.

![The two connectors with the 1x15 pin header footprint](https://cdn.hackclub.com/01a2950e-f233-78e5-b8be-a776e596214d/5754.webp)

Update your board to sync it with the schematic and then position the new pins on top of the old ones.

![The new pin headers placed on top of the old ones](https://cdn.hackclub.com/01a2950f-26b4-70d6-b276-af88138fc238/5855.webp)

You might have to zoom in to get the holes perfectly concentric.

Lock the new pins in place (Right Click > Locking > Lock) and delete the old Arduino layout.

Additionally, you might want to add pin labels on the back silkscreen layer (where there is more space).
</details>

### Design Rules Checker

> Note: This section will vary a lot for you based on your design and layout.

The Design Rules Checker (DRC) looks at the constraints we set the board up with and finds problems in the design.

![The Show the design rules checker window button](https://cdn.hackclub.com/01a2950f-5d7b-7b3f-8fff-cae806b97e7d/4741.webp)



After you run the DRC with Refilling and Parity checks, you should see a bunch of errors.

![The Design Rules Checker with a list of clearance errors](https://cdn.hackclub.com/01a2950f-a371-7dab-aff0-88e748df23a2/4842.webp)


Sooo, there's 90 issues. That's not good. Luckily, the vast majority of them are inconsequential.

The most important issues are in the Unconnected Items tab:

- All 3 unconnected SHIELD errors can be Right Click > Excluded. Microcontrollers and complex ICs might have multiple pins that serve the same function, so KiCAD expects identically named pins to be interconnected. In this case, it's meaningless and can be ignored because it's just the USB housing.
- GND on the ICSP header is disconnected. That's a big problem.

> Note: while this solution is presented straightforwardly - coming up with it really wasn't. I spent way more than 30 mins comparing approaches before I decided on this. 


Turned out, the part of the ground plane that connected to this GND pin was disconnected from the rest [^2], so make it like this:

![A GND pin of the ICSP header connected with an extra trace and via](https://cdn.hackclub.com/01a2950f-f90e-7bd8-b33a-af70e8e66883/4944.webp)


The ground plane island highlighted another issue with this design. If you follow the current flow from the USB port to the bottom plane, it turns out the whole thing relies on one .3mm connection under the clock.

![The ground plane split up by the traces under the microcontroller](https://cdn.hackclub.com/01a29510-470c-78da-9d2c-3e0f0b62ab40/5045.webp)


Fortunately, there's an easy solution: double-click the ground plane to open properties and change its clearance and minimum width to .3mm.

![The clearance and minimum width both set to 0.3 mm](https://cdn.hackclub.com/01a29510-7dd5-7b28-b653-f9b4b6c93747/5146.webp)


Then, the ground plane goes in between the planes and it's a continuous chunk again.

![The ground plane now runs between the header pins](https://cdn.hackclub.com/01a29510-bb69-7e94-a813-f4b518842bd1/5247.webp)


And now our board is electrically done!

You can solve other DRC issues pretty easily.
- For trace clearance issues, just move the trace away from the specified component. These sometimes pop up when rearranging components.
- You can ignore/exclude all the Courtyard Overlaps with A1. That just points out that there are components inside the Arduino template [^3].
- Through-hole has 'Thermal relief connection incomplete': if the connection looks good enough, it's good enough.
- Ignore most 'Footprint doesn't match copy' and Silkscreen warnings. Manually fix the silkscreens that you want to see.


### Finished Board

![The front of the finished board](https://cdn.hackclub.com/01a294f3-43ba-706c-861f-8e02840bb75d/11longhorn_leds-brd.svg)

![The back of the finished board with its ground plane](https://cdn.hackclub.com/01a294f4-a9e2-7543-8cd1-4d42f54eaa57/0longhorn_leds-B_Cu.svg)

![The 3D view of the finished board: a red longhorn](https://cdn.hackclub.com/01a29511-04a3-78d8-97fc-55aa88fd7e58/5552.webp)


<!-- will automatically have footnotes header -->
[^1]: More info at https://eepower.com/resistor-guide/resistor-standards-and-codes/resistor-sizes-and-packages/#
      Also, we're only using 0805 in Part 2, not Part 3.

[^2]: Ideally, the ground plane would be a continuous, mostly unobstructed chunk, but that would require either spreading out the components or more layers. Both would result in more complexity and cost, which is not good for this workshop.

[^3]: If you're obsessed with details like me and want to fix it, right-click A1 > Open in Footprint Editor; delete the purple courtyard. This only affects this one instance of the Arduino footprint, and won't affect future PCBs you make with KiCAD. This tells KiCAD that the Arduino is not an exclusive component, and other things can overlap it.

[^4]: Tips in prerequisites by [@camdan.me](https://hackclub.slack.com/team/U04J96SRS5B).

## Part 3: Adding Peripherals

In this jam, we will add an accelerometer, battery charger, and LEDs to our microcontroller board. Because we're adding a lot of complicated components here, this could be a litle confusing. Especially for the terminology, Google is your friend. If you're confused about any concepts, asking questions on Slack is highly encouraged, we all learn better together! Asking questions will also help me make this jam better for future jammers.

   
:::note[This Jam is in Beta]
We need your help and feedback on the clarity of this jam. [Open it](https://github.com/hackclub/jams/blob/main/jams/batches/sparkletilt-pcb/part-3/en-US.md)
:::


### Part selection

1. Battery Charger - TP4057 - It's a basic part on JLCPCB, fairly small (SOT-23), and has two separate LEDs for charging and battery full.
2. LEDs - WS2812 or SK6812 - There are several addressable options in the WS2812 and SK6812 series. Most of them are rated for 3.7V-5.3V and require 70% of VDD to read a logic high. Your main deciding factor here will be physical and assembly constraints. In my design, I wanted the LEDs on the opposite side of the rest of the circuit which further increased complications (getting both sides assembled is super expensive). 
   
    I ended up installing a combination of the `SK6812SIDE-A-RVS` which shines at a right angle from JLCPCB, and the `WS2812D-F5` for the back of my board, that I could solder myself[^13]. Honorable mentions go to the `SK6812MINI-E`, a reverse-mounted LED that I would've totally used if my board was wide enough. There is no right answer here; everyone's design and aesthetic preferences will differ.
3. Accelerometer - LIS3DHTR - We don't need anything too fancy as we're just measuring the orientation of 1G relative to the board. Unfortunately, there are no popular and cheap 5V-compatible accelerometers. The LIS3DHTR is 1.8V to 3.6V and Arduino libraries from Adafruit and Sparkfun exist for it.



#### The voltage dilemma

Now you might be noticing a problem. The accelerometer wants 1.8V - 3.6V, while the LED wants to be driven at 3.7V - 5.3V, and wants 70% of its driving voltage for signals. 
Adding to the confusion, Li-ion batteries run from 4.2V to 3.5V (for 80% discharge)[^1].

So we need a voltage regulator for the accelerometer, which leaves us with two options:
1. We can level shift between the microcontroller and accelerometer.
2. Run the microcontroller, USB chip, and accelerometer at 3.3V, and level shift to the LEDs.

With option 2, what do we need to shift? If we keep driving the LEDs at 5V, they need 70% of 5V = 3.5V to (officially[^2]) count a logic high. 
**Neat hack #1**: However, if we drop the LED's voltage by .5V or more (4.5V * 70% = 3.15V), we will be in spec. It can be lower, just not higher.

So, to sum up, we want the LEDs driven at 4.5V or less, and the microcontroller and chips to be at 3.3V.

So, our power net requirements:

1. USB_P - 4.75V - 5.25V. Raw USB.
2. VBAT - 3.0V - 4.2V. Current should only go into this through the charger, and it's connected to VDrive if and only if USB is unplugged. Connecting a Lithium Battery directly to 5V would be a recipe for disaster[^3].
3. VBUS - slightly under 5V. USB with just one diode to prevent reverse current flow.
4. VDrive - 3.5V (battery min) to 4.5V (USB Max). This will power the LEDs, smartly switching over to the batteries when USB is unplugged.
5. VCC - 3.3V. Regulated, stable power for the microcontroller, accelerometer, and USB chip.

This may seem very complicated, but it'll be clear once we start working on the schematics.

---

The rest of the parts are:

4. Voltage Regulator - XC6206P332MR. A small (SOT-23) basic LDO (Low DropOut) voltage regulator on JLCPCB Basic Parts that outputs 3.3V. This has a 250mV dropout, so it needs 3.55V in to output 3.3V, and it can take in up to 6V.
5. Switches - C40737. Just a nice small DIP switch[^4] to set different modes on our MCU.
5. P-Channel MOSFET - AO3401A. This will switch the battery onto VDrive when USB is disconnected. Same story, the best of the three available basic parts of JLCPCB; adequate current capacity and low resistance.
6. Diodes - C8678. So, we want to drop our ~5V USB input to `<4.5V`. While they are not perfectly linear like Ohmic resistors, diodes do vary the voltage they drop based on the current going through them. To stay in spec with both the LDO and the LEDs, we want the lowest voltage on VDrive to be `>3.7V`. So, our drop ranges from .5V to 1.3V (varying based on current draw). We will use two diodes (explained later), so each should have a current drop between 0.25V to 0.65V. This SS34 Diode fits the bill and can dissipate all that heat.

### Modifications

There are 3 modifications you need to make to the old design to suit the new power layout.

1. Connect the new power rails to the right pins.  

![The power pins with VCC on 3V3 and VBUS on +5V](https://cdn.hackclub.com/01a294f3-7fbb-78f3-845f-03b203e881ec/192.webp)
2. The USB chip now runs off 3.3V VCC, and according to [the datasheet](https://cdn.sparkfun.com/datasheets/Dev/Arduino/Other/CH340DS1.PDF), V3 and VCC need to be connected together to 3.3V. Also, lower the resistance for the LEDs because of the lower voltage. 
3. Change the Diode to our new one, and USB is now powering VBUS and USB_P (5V rail). 


### Other peripherals

First, create a new sheet called "Devices" to store everything else and place it on your schematic.

![The Add a hierarchical sheet button in KiCad](https://cdn.hackclub.com/01a294f5-bcd4-7be7-9d5e-a6609c80649e/255.webp)


Now, you have a whole new page to store your components.

#### Accelerometer

In 'Section 4: Application Hints' of the [LIS3DH datasheet](https://www.st.com/resource/en/datasheet/lis3dh.pdf), you'll see an example circuit and descriptions for what you're supposed to do to each pin. You can also look at other OSHW circuits (ex. Adafruit, Sparkfun) to understand the application of such an IC.

![The LIS3DHTR accelerometer with its resistors and capacitors](https://cdn.hackclub.com/01a294f6-ab97-72b2-8ec8-c0ec0c3fbc19/266.webp)


Here, everything is powered from the 3.3V VCC. There are two decoupling capacitors (100nF and 10uF) as required by the datasheet. The two 4.7K resistors pull the I2C line high when it's not being used. CS is tied high to enable I2C communication at all times. The interrupts are not being used here since we don't need data immediately[^5].

#### Configuration Switch

This is a simple set of switches that can be read with the microcontroller's internal pullup pins and will let us define aspects of the LEDs and Level in software. Consider using something that has protruding switches and is (significantly) bigger than the C40737 if you want to control it by hand.

![A six-way DIP switch connected to pins D4 to D9](https://cdn.hackclub.com/01a294f9-3004-74e6-8fc5-5c756a453a3b/277.webp)


#### Battery Charging

[The datasheet](https://cdn.hackclub.com/019c5a6b-5def-7da9-9dcf-a954b33893ca/tp4057-google-translated-datasheet.pdf) for the TP4057 recommends this circuit if we want the Red LED to light up when it's charging, the Green LED when it's charged, and both lights off if no battery is connected.

![The example circuit from the TP4057 datasheet, with a green and a red LED](https://cdn.hackclub.com/01a294f9-e67c-7c02-b9e5-a8267b235aad/010.webp)


The PROG resistor determines how fast to charge the battery based on a formula, some common values are in the datasheet:

![A table of resistor values and charging currents, from 20k for 50 mA to 1.6k for 500 mA](https://cdn.hackclub.com/01a294fa-b255-7fb5-8e77-749975ecf436/299.webp)


Lithium batteries should typically only be charged with up to 1C of current[^8]. For example, if you have a 300mAh battery, 1C = 300mA of charge or discharge current. Since this is an LED project, it'll require big batteries (> 500mAh), so we'll select 500mA as the charging current with a 1.6k resistor[^7].

This is the final schematic:

![The finished battery charging circuit with the TP4057](https://cdn.hackclub.com/01a294fb-f42b-720c-a59f-2e1c7a87b346/288.webp)


#### Power Processing

![The power circuit: USB and battery go through a MOSFET and a diode to a 3.3V regulator](https://cdn.hackclub.com/01a294fd-08e1-736b-9c53-ded92b9731f7/212.webp)


> KiCAD doesn't have a TP4057 symbol by default, see the [Component Listing](#component-listing) to download it.

As covered in [the voltage dilemma](#the-voltage-dilemma), we need several voltage rails for different applications.

The accelerometer, USB interface, and microcontroller all run off of 3.3V VCC from the voltage regulator.

The voltage regulator and LEDs are powered from VDrive, which may be powered by VBUS or VBat[^9].

The battery charger runs exclusively off of VBUS.

<details>

<summary>How does the MOSFET switch VBat onto VDrive?</summary>

This is called a Power ORing circuit.

So, I have a battery (say +3V min) and USB (nominally +5V). I want to drive VDrive from the USB when it's connected, else the battery. This is the simplest way to do that:

![Two diodes that join the battery and USB power into Vdrive](https://cdn.hackclub.com/01a294fd-c946-79b9-a0c2-030a24ee0c42/314.webp)


Here, the VBat Diode has one job: Protect the battery from charging directly through USB. This is because when VDrive (the junction point) is at 5V due to USB (maybe 4.6V due to the diodes), the potential at VDrive is higher than the potential at VBat. Since current flows from higher to lower potential (voltage), it won't flow from the battery (`<4.2V`) to VDrive (`>4.5V`). The diode (being a one-way valve) won't allow USB current into the battery.

The VBUS Diode prevents the battery from powering the charger, possible power LEDs or any other USB-only components.

Now, why is our MOSFET design better? It seems far more complicated. But, the trick is that instead of a fixed voltage drop, turning the MOSFET on causes the drop to be ~40 mOhms. At 1A, that is a .04V drop - significantly better than the diode's ~.3V. Not only does this save energy, it allows you to use the battery down to a lower voltage.

![The same circuit with a P-channel MOSFET in place of the battery's diode](https://cdn.hackclub.com/01a294ff-0474-7d6a-a308-1e545b6973e6/415.webp)


There are 3 states to this MOSFET arrangement[^10]:
1. VBUS is 5V, VBAT is 4V. `(G - S) > -1`. MOSFET does not conduct. Additionally, since `S > D`, no potential gets applied backward onto the battery.
2. VBUS is 0V (stable because of the pull-down), VBAT (D) is 4V. G = S = 0. Now, since `S < D`, current can flow across the body diode. This brings S up to 3V.
3. Now, S = 3V, G = 0V, `(G - S) < -1V` and the MOSFET is enabled.
4. If VUSB is enabled again now, go back to step 1.

</details>

Additionally, the USB interface should already be protected in case VBUS is powered by the header pin.

![A diode between USB_P and VBUS](https://cdn.hackclub.com/01a294ff-c166-7809-ae11-6efd4f524833/244.webp)


This design is why current coming from USB to VDrive has two diodes, and thus we picked diodes with a 0.25V to 0.65V drop (ideally a constant .3V). 

#### LEDs

This is a chain of NeoPixels:

![A chain of three NeoPixels with a capacitor and a resistor](https://cdn.hackclub.com/01a29500-5ed3-72f4-9378-a88f102cee65/516.webp)


The WS2812B symbol works for any WS2812 or SK6812 LED that has 4 pins (+, -, DIN, DOUT). Since they are all logically the same, different NeoPixel form factors use the same symbol with different PCB footprints. Although they are not required, we have a capacitor to aid with sudden bursts of energy and a resistor to stop too much current from going to the LED's data pin in case of a short[^11]. There's also a debug connector to test the LEDs from an external microcontroller, again, not required, just helpful in development.

As I said in Part Selection, your NeoPixel choice will vary hugely based on your physical design and assembly technique. Feel free to ask for help on the Hack Club Slack.

> Note: Each Neopixel uses up to 60mA at max brightness. While this circuit is prepared to deal with 3A, make sure your power supply and battery are too. Even though you may not be planning to set them to full birghtness (because they are insanely bright), don't go way over the limit (50 LEDs) so software bugs or electrical glitches don't burn your house down.
> Your battery MUST be at least 1000mAh (ideally more) if you have 50 LEDs = 3A. This will prevent it from triggering its overcurrent protection in case of accidental max brightness. If you're *planning* to run 50 LEDs at max brightness, I'd recommend going with at least 3000mAh battery to discharge at 1C[^12].


<details>
<summary>How to group LEDs?</summary>

From a circuit standpoint, putting LEDs in parallel is easy: you just connect their DIN pins and leave out all but one of their DOUTs.

> **Note**: Carefully compare the datasheets if you're putting two different LEDs in parallel. Some LEDs are GRB, others are RGB, so won't be the same color if connected in parallel[^13].

![Two chains of NeoPixels in parallel](https://cdn.hackclub.com/01a29501-7582-7b06-bad2-3e5c99e09f88/1122.webp)


But, as you can see, it quickly turns into a mess. If you want to block sets of LEDs that will be together repeatedly (in series or in parallel) do this:

First, add a hierarchical sheet called `LED_BLOCK`. Then, put something like this in it (for parallel). Since the power symbols are globally the same, you can put them inside this drawing rather than having to connect it to every single LED group.

![Two LEDs of different sizes that share power and data](https://cdn.hackclub.com/01a29502-4f5a-7e23-90da-20cf0813b723/617.webp)

Then, add hierarchical labels from the right sidebar called "DIN" and "DOUT".

![The Add a hierarchical label button in KiCad](https://cdn.hackclub.com/01a29502-d98b-7d8e-a75d-13401665caf9/718.webp)


Then, connect them to the right points. Notice how we're not connecting both the LEDs outputs; they would interfere with each other. One LED is doing the talking on DOUT, while the other is a passive listener.

![The two LEDs with DIN and DOUT labels](https://cdn.hackclub.com/01a29503-6514-7439-bb96-b0bfa484d72a/819.webp)

Go back to the DEVICES sheet. Then, click on 'Import a hierarchical sheet pin' to put the DIN and DOUT we defined in the last step to the outside of the block. You can delete the 'File' label.

![The LED_BLOCK sheet with the pins DOUT and DIN](https://cdn.hackclub.com/01a29504-64f7-7106-a731-b210811f139b/920.webp)

Then, copy-paste this sheet and connect it in a chain.

![Many LED blocks connected in two long chains](https://cdn.hackclub.com/01a29504-9e23-7698-8d23-51a13116e8bb/1021.webp)

If you copy and paste them, the blocks will be linked and making a change to one will propagate throughout the rest, making iteration easier.
</details>

### Component Listing

To add symbols, see the [CH340N from Part 1](#usb). Just like that, in the PCB view, you can add custom footprint libraries. My custom symbols (TP4057) and footprints (LEDs) are in [custom-leds.pretty.zip](https://cdn.hackclub.com/019c5a6b-5fc7-7763-af8b-321f198997a5/custom-leds.pretty.zip), which you need can extract into your KiCAD project folder. You could also find such footprints elsewhere on the internet, or create them from the datasheet.

![The Symbol Libraries window with a new project library](https://cdn.hackclub.com/01a29505-5714-7aba-bd81-bcd378bd858c/2131.webp)

![The Footprint Libraries window with the custom LEDs library](https://cdn.hackclub.com/01a2b5bf-87f5-7110-b941-33f4ef7dee5b/2232.webp)




| Name                                                       | Footprint              | LCSC Number | Reasoning                                                                                                                                                                                                                           |
| ---------------------------------------------------------- | ---------------------- | ----------- | --- |
| TP4057                                                     | TSOT-23-6              | C12044      |                                                                                                                                                                                                                                     |
| Battery Cell (Connector, not actual batery)                | jst ph-k 1x02 vertical | C131337     | You can also pick SMD connectors to trade a bit of strength for a clean back surface                                                                                                                                                |
| 100uF Capacitor                                            | 1206                   | C15008      | Such a big capacitor is only available in 1206                                                                                                                                                                                      |
| Resistors/Capacitors around battery charger, accelerometer | 0402                   |             | I tend to avoid tiny components because they're difficult to rework in case of an error, but these chips have such small pin spacing that it's only convinient to use matching components + I was running out of space on my board |
| Power Diode                                                | SMA                    | C8678       |                                                                                                                                                                                                                                     |
| DIP Switch                                                 | x06 1.27 7.62 kingtek  | C40737      | Matched w/ datasheet of chip                                                                                                                                                                                                        |
| SK6812SIDE                                                 | SK6812-SIDE            | C2890037    | Custom made footprint, download above                                                                                                                                                                                               |
| WS2812D-F5                                                 | WS2812 F5              | C5149201    | same                                                                                                                                                                                                                                |
| AO3401A                                                    | SOT-23                 | C15127      |                                                                                                                                                                                                                                     |

### PCB Design

Since your board design will be very different from mine - with a different physical shape, perhaps even different components, the following images are just for inspiration. Try arranging the components yourself.


I replaced the one big diode with the accelerometer near the MCU, to make routing easier, since they both talk I2C and use 3.3V VCC. It's using 0402 components and .2mm traces to reasonably be able to route around the incredibly tiny pins.

![The traces around the accelerometer](https://cdn.hackclub.com/01a294f5-82c5-7264-8f32-6781bdb52816/1123.png)

![The accelerometer and voltage regulator next to the Arduino pins](https://cdn.hackclub.com/01a29507-0883-77d0-af45-ab2d6f4c8329/1425.webp)


I also put the voltage regulator in that vicinity because everything that needs 3.3V VCC is inside the Arduino footprint.

![The voltage regulator with its two capacitors](https://cdn.hackclub.com/01a29507-4308-7b89-aec4-080782370d9c/1324.webp)

The two power diodes are off to one side, where I found some free space. That header pin is the only thing connected to VBUS, so centering the diodes approximately there reduces trace length.

![The two diodes next to each other near the VBUS pin](https://cdn.hackclub.com/01a29508-187b-721c-bc2b-6c13fe0a063b/1526.webp)

![The power parts along the left edge of the board](https://cdn.hackclub.com/01a29508-985a-7c11-b8bd-8d375fd3e371/1627.webp)



Then, the battery charger and connector are placed right next to the rest of the power management. 

> I'd recommend flipping the connector compared to how I placed it in the image because the ICSP header is obstructing my clips.

![The battery connector with the charging circuit above it](https://cdn.hackclub.com/01a29509-1578-7090-b312-8dfb3ad9f9ce/1728.webp)

The switch is oriented (and wired in the schematic) in such a way that the switch pads and header pins are in a line.

![The DIP switch lined up with the header pins](https://cdn.hackclub.com/01a29509-9c59-74e3-863f-24574728e3a1/1829.webp)


And my overly complicated parallel LEDs were laid out as shown. Of course, you can't use both at the same time due to color encoding differences (see the [LEDs section on grouping](#leds)). The through-holes provide a free via to run VDrive on the other side and access the ground plane. If you have a peninsula like this, double-check that the ground plane isn't constricted through a bottleneck. There's no harm in running traces on top of the plane to ensure there's enough capacity.

![A row of LEDs along the curved edge of the board](https://cdn.hackclub.com/01a2950a-6c5d-7b94-9289-48dfc1523bb7/2030.webp)


### Final Design
And that's it, you have a completed SparkleTilt!
Full Board:

![The front copper layer of the finished board](https://cdn.hackclub.com/01a294f6-71fd-7643-8807-0516c104490c/6longhorn_leds-F_Cu.svg)

![The back copper layer of the finished board](https://cdn.hackclub.com/01a294f7-820e-760a-baad-e5b644c73879/2longhorn_leds-B_Cu.svg)

![The silkscreen of the finished board](https://cdn.hackclub.com/01a294f8-9852-710f-aa76-6e9314bd03bc/7longhorn_leds-F_Fab.svg)

![All the layers of the finished board together](https://cdn.hackclub.com/01a294f9-b274-79e5-921e-1b823e731fe2/3longhorn_leds-brd.svg)

This is the full schematic:

![The first sheet of the schematic: headers, USB connection and ATmega328P](https://cdn.hackclub.com/01a294fb-3b27-713c-9eed-9b8372f8c738/8longhorn_leds.svg)

![The second sheet of the schematic: LEDs, peripherals, battery charging and power](https://cdn.hackclub.com/01a294fc-7764-73b8-89f4-4b17fa92c734/5longhorn_leds-DEVICES_PAGE.svg)

![The third sheet of the schematic: one LED block](https://cdn.hackclub.com/01a294fd-9607-7d5b-9035-14df3869bd57/4longhorn_leds-DEVICES_PAGE-LED-stick0.svg)

This is what my board looks like (the CH340N is missing because I messed up the traces in v1):
![A finished SparkleTilt board with its LEDs on](https://cdn.hackclub.com/01a28ff1-175a-736b-8db8-a9be39b3d998/031picture.jpg)

I can't wait to see how you remix this. You can share your designs and get feedback on the Hack Club Slack. We'll discuss programming this board in Part 5 of this jam! (Coming Soon)

<!-- the markdown renderer for GFM ought to automatically add a "Footnotes" header right around here -->
[^1]: https://learn.adafruit.com/li-ion-and-lipoly-batteries/voltages
[^2]: In practice, you may see Neopixels running happily from 3.3V microcontrollers, but can't rely on that. The MCU's voltage might be on the lower end and output slightly under 3.3V, your USB line might be outputting 5.2V and now the limit is at 3.65V, etc. It's best to keep a margin of error.
[^3]: https://youtu.be/osfgkFyq7lA?t=127
[^4]: A DIP switch is a package with multiple individual switches like this: <img alt="A black DIP switch with six small sliders" src="https://cdn.hackclub.com/01a29052-cb72-770c-bbe8-8f52aad00dc6/301.jpg" width="50%" />
[^5]: These interrupts would be useful if you needed an event notification from the IC (is acceleration > *n*?), or you wanted every single value immediately after it was measured (integrate acceleration to velocity) (AKA Pushing data). In our case, we'll just ask the chip for the acceleration every few hundred milliseconds (AKA Polling data).
[^6]: See table on page 8 for more info.
[^7]: I used 1.5k because 1.6ks were unavailable in my size on JLCPCB, anything around that ought to work. Similarly, I used a 4.7k instead of a 5k on the battery pin pull-up.
[^8]: Slower charging is fine, it'll just take more time, whereas faster could overheat the battery, reducing capacity.
[^9]: This ORing design was inspired by [Unexpected Maker's Feather S3](https://github.com/UnexpectedMaker/esp32s3/blob/4aa7ebb8e56a60362dc5455193b5c223e020a28b/schematics/schematic-feathers3_p7.pdf). Open Source Hardware FTW!
[^10]: This video on reverse voltage protection might help understand these states: [YouTube](https://youtu.be/IrB-FPcv1Dc?t=116). We are doing practically the same thing, just checking another power supply instead of the direction of the one battery.
[^11]: It's unlikely to have a disconnected power supply but active data pin on a PCB, but the cost of adding the resistor is negligible, so might as well. It's not a big deal if you remove it.
[^12]: https://electronics.stackexchange.com/a/466498/344964 
[^13]: You can't connect the SK6812SIDE-A-RVS and WS2812D-F5 in parallel, because the data encoding for one is RGB, the other is GRB. I learned that the hard way.

## Part 4: Ordering a KiCAD board from JLCPCB

In this jam, we will take a KiCAD PCB and order it through JLCPCB with assembly[^2].

If you're just jumping in, make sure you have your [DRC checked](#design-rules-checker) from Part 2 of this jam series.


Here are some component notes[^3]:
- The grant allows you to purchase anything from one of the allowed suppliers, including JLCPCB.
- One of JLCPCB's sister/partner companies, LCSC, stocks virtually every generic component you'd ever need, and all of them can be assembled.
- Keep in mind that JLCPCB charges a $3 fee for every "extended component" type that they assemble.
- You will not be able to get specialized components from Adafruit or similar companies through the grant.
- A complete library of JLCPCB/LCSC components is available at [jlcpcb.com/parts](https://jlcpcb.com/parts).
- If following the ATMega328P workshop, you will need an Arduino, FTDI board, or any other AVR programmer to flash the bootloader before you can use the board's USB port. Verify what you need for your chip. ESP32s and RP2040s typically work out of the box.

### Install the Extension

Click on Plugin Manager on the KiCAD home page.

![The KiCad start window with an arrow to Plugin and Content Manager](https://cdn.hackclub.com/01a294f4-fe27-737c-8847-71a3115b44f3/111.webp)


Search for 'JLC'.

![The Fabrication Toolkit in the Plugin and Content Manager](https://cdn.hackclub.com/01a294f5-f84a-7695-a58a-01ab5c584d0b/122.webp)


Install 'Fabrication Toolkit' and apply changes.


### Assign Part Numbers

Open your schematic. Go to Bulk Edit fields.

![The Bulk-edit fields of all symbols button in KiCad](https://cdn.hackclub.com/01a294f7-f4c6-7df2-b611-38c3f7131125/135.webp)


In the Field Editor window, click on 'Add Field' and add the field `LCSC`. It doesn't matter whether you have `Sim.*` or `Datasheet` fields or not.

![The Symbol Fields Table with the Add Field button](https://cdn.hackclub.com/01a294f8-db40-7e6c-b4eb-970fff46df89/146.webp)


Then, search for your components at [jlcpcb.com/parts](https://jlcpcb.com/parts) and fill in the LCSC id.

For generic components, search for the Value and Footprint - `100nF 0805` - and check basic parts. You'll see a couple of different voltages, pick the lower (cheaper) one since we are only at 5V.

You don't *have* to necessarily specify the part number for generic components like 0805 resistors or capacitors, but I prefer to manually select it rather than leave it up to JLCPCB to decide.

The LCSC Part number (aka JLCPCB Part #) looks like `Cxxxx`.

![JLCPCB's parts page with a search for a capacitor](https://cdn.hackclub.com/01a294fa-7299-7a5e-898c-5b79fc22fe82/157.webp)


For more specific components, like the Atmega328P-AU, you should only have a couple of options and just pick the most popular one (Basic Part if possible).

![JLCPCB's parts page with a search for the ATmega328P-AU](https://cdn.hackclub.com/01a294fb-b301-77de-8328-251a1ac8356f/168.webp)



Try doing this yourself before you look at my version below.

<details>

<summary>This is what your table should look like, and then Apply and Save.</summary>

![The Symbol Fields Table with an LCSC number for every part](https://cdn.hackclub.com/01a294fd-519f-771c-92d0-76f9a33a3533/179.webp)


Because A1 and J2 aren't real components - we only need their footprint and pin layout, not the component itself - they don't need an LCSC part number.
</details>
  
### Export files

Now, go back to the PCB view and sync it.

![The Update PCB with changes made to schematic button](https://cdn.hackclub.com/01a294fd-ffaf-70c5-88e0-c1f8ea65fad5/110.webp)


Then, click on Tools > External Plugins > Fabrication Toolkit.

![KiCad's Tools menu with External Plugins and Fabrication Toolkit](https://cdn.hackclub.com/01a294fe-98c6-7aaa-a832-9250576fc751/211.webp)



Everything you need to order your board will now be in `your_kicad_project/production/`.

![The production folder with positions.csv, netlist.ipc, gerber.zip, designators.csv and bom.csv](https://cdn.hackclub.com/01a294ff-78d1-7b65-a8e1-805db1645524/312.webp)


Now, log in to [jlcpcb.com](https://jlcpcb.com). Go to [cart.jlcpcb.com/quote](https://cart.jlcpcb.com/quote) and upload `gerber.zip` into "Add Gerber file".

You should see something like this:

![JLCPCB's order page with the longhorn board](https://cdn.hackclub.com/01a29500-ecc1-7399-aa07-eb622380b1bf/413.webp)

Tips:
- 5 is the minimum number of PCBs you can order.
- You can change your shipping option on the right 'Shipping Estimate' sidebar.
- Sometimes, reducing the PCB thickness from 1.6 to ~1.0 will reduce the weight of the package, and thus the shipping price without increasing manufacturing price.
- If your PCB will be handled a lot consider selecting 'LeadFree HASL' for its surface; excessive exposure to lead can be toxic.

Leave the 'High-spec options' at their defaults, and then, enable assembly. 
- You can choose to only assemble 2 boards out of 5, in which case the other 3 bare boards will be shipped to you. If you only want one PCB, this can save money on parts.
- You can only assemble one side in Economic PCB assembly.
- Standard PCB assembly with both sides is very expensive  (~$65) and will use up most of your grant money. Try to design PCBs that have components on one side and don't use any 'Standard Only' components. Or, solder the other side by hand.

![JLCPCB's PCB Assembly options with the top side selected](https://cdn.hackclub.com/01a29501-249a-74f7-80db-522d0e91ae72/514.webp)


Then, on the Bill of Materials page, upload bom.csv and positions.csv from your production folder. 

![JLCPCB's Bill of Materials page with bom.csv and positions.csv uploaded](https://cdn.hackclub.com/01a29503-1c7c-7bc9-83f1-ac87b58848cd/716.webp)


- You can save a lot of money on Extended Parts in the long run (if you plan on making many PCBs) by buying them directly and soldering them yourself [^1]. For example, basically every project has a USB-C connector and header pins, so it makes sense to buy a bunch yourself and avoid the $3 extended part fee every time you buy a board from JLCPCB.
- Virtual Components (only used for their through holes) like the Arduino Nano and ICSP header can be ignored.

![JLCPCB's list of matched parts](https://cdn.hackclub.com/01a29503-a2e9-7a9b-acb4-a673d3e95aac/817.webp)

When it prompts you about unselected parts, just click 'Do not place'.

Zoom into your components on the 'Component Placements' screen and rotate them to the correct orientation if they're wrong.

If you get all parts assembled, this board (from part 2)[^4] ends up being around $33.

![JLCPCB's shopping cart with the board and its assembly](https://cdn.hackclub.com/01a29504-2d41-7609-9141-754617634073/918.webp)


With shipping, that's $45 for me.

![JLCPCB's checkout page](https://cdn.hackclub.com/01a29505-2036-7a7c-bc51-3ef8bea5f7df/1019.webp)


[^1]: You might want to edit the footprints of components you are hand-soldering. For example, to hand solder the USB-C connector, make the pads longer and remove unused ones like SBUS.
[^2]: There are a million different ways to export your files and order with different manufacturers, but for simplicity, this jam only focuses on one.
[^3]: by [@camdan.me](https://hackclub.slack.com/team/U04J96SRS5B)
[^4]: This is just the microcontroller board from parts 1 and 2. It does not include any of the peripherals such as th LEDs and accelerometer.
