---
title: "Blinky Board: design it in KiCad"
description: "Design a 9 V LED chaser in KiCad using a 555 timer and a CD4017 counter."
type: guide
authors:
  - { name: "Tanishq Goyal" }
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/blinky/guide.md"
license: none
ysws: forge
topics: ["PCB", "Hardware"]
category: "Boards to build"
order: 1
thumbnail: "https://cdn.hackclub.com/01a2b487-5cf7-7520-98d6-20c974ee024e/766c5aee15a8c57b1bd57467f3382fc68c0a627c_unnamed.gif"
tags: ["555 timer"]
difficulty: beginner
time: "2 hours"
build_next: [twisted-docs-blinky-assembly]
imported: true
changed: rewritten
---

Made by @Tanishq Goyal

Hi there! This is a tutorial on how to make a 555 LED Chaser board otherwise known as a “Blinky Board”. You can follow this tutorial, customize your design and then order it and solder it together.

Rather use EasyEDA? The same board is in [Blinky Board: design it in EasyEDA](/guides/blinky-board-easyeda/). When your board arrives, [Blinky Board: solder it together](/guides/twisted-docs-blinky-assembly/) shows how to assemble it.

## What We Will Build

We will all build this LED chaser which blinks 10 LEDs in a variable speed sequence.

![Ten LEDs on a Blinky Board lighting up one after another](https://cdn.hackclub.com/01a2b487-5cf7-7520-98d6-20c974ee024e/766c5aee15a8c57b1bd57467f3382fc68c0a627c_unnamed.gif)

Here’s the schematic. **Use `+9V` throughout this battery build.** The screenshots show the same connections with an older `+5V` label.

![The whole KiCad schematic: two headers, the NE555 timer and its parts, and the CD4017 driving ten LEDs](https://cdn.hackclub.com/01a2b487-5afa-7f19-b44c-e56c6134fade/t02j8o.png)

## What We’ll Be Doing

- Set up [KiCad](https://www.kicad.org/)
- Design a Schematic
- Create a Printed Circuit Board (PCB)
- Check the board and export files for a manufacturer

Install [KiCad](https://www.kicad.org/) before you start. You'll only need a manufacturer if you want to make a physical board.

## Create Your Project on KiCad

Create a new KiCad project by going:
`File -> new project, and choosing your name/folder for the project`

After that, double click your schematic to start working on your PCB. PCBs essentially have 2 main parts, the schematic, and the actual PCB.

The schematic is basically a wiring diagram, that shows how everything will connect, but isn't like exactly where the components are placed or how thick your traces are, it's solely to show how everything is wired, not where.

## Create Your Schematic

You should see something like the image below. That is the schematic editor where you will be making your circuit diagram.

![The empty KiCad schematic editor](https://cdn.hackclub.com/01a2b48f-26d4-7ac7-bb46-84d841b6b0da/425d3c50977a13ebf74772212c11d5481555b481_image.webp)

Here are the components we will be using: (IC stands for Integrated Circuit)

![The parts and what they do: resistors, timer IC, LED control IC, capacitors, LED and potentiometer](https://cdn.hackclub.com/01a2b487-dc5a-7909-bc65-8d6ca7e8e212/d91b426a709588e2ab5803427c3624a753450f45__771DD54A-39E4-4922-9E2C-BAE6DBCC179B_.webp)

In schematic, things are represented as symbols. Here are the symbols for the components above:

![KiCad symbols for the resistor, NE555, 4017 counter, capacitor, LED and potentiometer](https://cdn.hackclub.com/01a2b48f-2f92-74eb-86ff-3c1c11f9dade/c75477351563114ae06c0dc00b2fa508cf611273_image.webp)

In order to place components (aka symbols), you need to press `a` and search for a component such as “NE555P”.

![KiCad's Choose Symbol window with NE555P found](https://cdn.hackclub.com/01a2b48f-722d-7230-bb2e-a5bdf616b578/3e3b36d04734d421554efa639702cfa84b241388_image.webp)

You will now need to go through and find all of your components. Luckily, we already compiled a list of everything you need to place:

- **[NE555P](https://www.ti.com/lit/ds/symlink/ne555.pdf)** (this is your 555 IC which is famous in circuitry)
- **4017** (the CD4017, your other main IC. It lights the LEDs one at a time, moving on each time the 555 pulses)
- **Conn_01x02_Socket** and **Conn_01x01_Socket** (these are headers, or little pins. The 2-pin one powers your circuit, and the 1-pin one lets you probe the clock signal while debugging)
- **C_Polarized**, 1 µF (an electrolytic capacitor, it is directional so be careful!)
- **C**, one 0.01 µF capacitor and two 0.1 µF ceramic supply bypass capacitors
- **R**, two of them: 1 kΩ and 470 Ω
- **R_Potentiometer**, 50 kΩ (a variable resistor. You will use it to control the speed of the flashes)
- **LED**, ten of them. The colour does not matter for the design, so pick whatever you like when you buy them

> To change the value of a resistor or capacitor, double click it, change the value, then click OK.

If you ever need help, ask on the Hack Club Slack.

## How Do the Components Work and How Do I Connect Them?

Press **W** to draw a wire and **L** to add a net label. Two wires on the same sheet with the same label are connected, even if you can't see a line between them.

This board runs from a 9 V battery. The NE555 and the CD4017 are both happy at 9 V, so no regulator is needed.

**The pictures below label the positive rail `+5V`, but you should place the `+9V` power symbol wherever a picture shows `+5V`.** The label only tells KiCad which pins are joined, so what matters is that every positive connection uses the same symbol. Press `p` to find the power symbols.

Connect pin 1 of the 2-pin header to +9V and pin 2 to GND (the battery’s negative terminal). Mark the polarity beside the header on the board.

So, I press `W` (for wire) and connect the header like this:

![A two-pin connector wired to +5V and GND in KiCad](https://cdn.hackclub.com/01a2b487-672d-7041-aa9b-018cfbffd75b/doppuk.png)

**Now, let's take a look at the [555 timer](https://www.ti.com/lit/ds/symlink/ne555.pdf).** There are three different modes:

- Monostable Mode, or One Shot, is great for creating time delays. This is almost used as a stopwatch; you press a button (trigger), and the timer turns ON for a set amount of time, then automatically turns OFF.

- **Astable Mode produces a continuous oscillating signal. In this configuration, the 555 timer repeatedly toggles its output between high and low states, with both the frequency and pulse width adjustable. Essentially, this mode makes the timer act like a blinking light. It keeps switching ON and OFF again and again, without needing you to press anything. We will be using this mode, as it lets the LED blink at a speed we can adjust.**

- Bistable Mode causes the 555 timer to toggle its output between high and low states depending on the state of two inputs. Essentially, it acts like a toggle switch. For example, you can press button A to turn the LED ON, then press button B to turn the LED off.

This is the general schematic for Astable Mode:

![F55UTLKH78T8OJF](https://cdn.hackclub.com/01a294f2-3e5d-73b4-8ff5-7c0d4e0fe043/ca7259a8-c5da-4e9a-b017-76e3486fff61.webp)

Here is how it works on this board. The 1 µF capacitor charges through R1 and the potentiometer. Pins 2 and 6 watch its voltage, and when it gets to about two thirds of the supply, pin 7 starts draining it back through the potentiometer. At about one third, pin 7 lets go and the capacitor charges again. Each round is one pulse on pin 3. Turning the potentiometer changes how long a round takes: at most resistance it is about 14 pulses a second, and near zero it is so fast that all the LEDs look lit at once.

Build it like this:

- Pin 8 (VCC) and pin 4 (reset) to +9V, pin 1 to GND
- 1 kΩ resistor from +9V to pin 7
- Potentiometer between pin 7 and pin 6, with its middle pin (pin 2 of the symbol) also joined to the pin 7 side
- Pin 6 and pin 2 joined together (the `TR` labels)
- 1 µF capacitor from pin 2 to GND, with its `+` side on pin 2
- 0.01 µF capacitor from pin 5 to GND, which keeps noise off the timer's internal reference
- A label called `OUT` on pin 3, and the same label on the 1-pin header

At the end, this is what it should look like:

![Astable Diagram](https://cdn.hackclub.com/01a2b48f-c0ce-7451-8bf0-8e832bcf6192/f4258af8a265de6744357ac62db79e3c35fcb055_image.webp)

Next, let's take a look at the [4017 decade counter](https://www.ti.com/lit/ds/symlink/cd4017b.pdf). The 555 has only one output, so we need a way to run ten LEDs from it. The 4017 has ten outputs, Q0 to Q9, and only one is on at a time. Each pulse from the 555 moves the "on" to the next one, which is what makes the chasing effect. We will connect it as follows:
- VDD to +9V
- VSS to GND
- CLK to the `OUT` label (the clock input, fed by pin 3 of the 555)
- CKEN to GND (clock enable, also called clock inhibit. It is active low, so holding it at GND lets the counter count)
- Reset to GND (when set HIGH, the counter immediately goes back to Q0)
- Cout not connected (press `Q` and put the no-connect flag on it. It is for chaining a second counter, which we do not need)

Next, connect outputs Q0–Q9 to the anodes of the ten LEDs, and tie all of their cathodes together through a single 470 Ω resistor to ground. One resistor is enough because only one LED is on at a time. Estimate the upper bound on the current with this formula.

I = (V_supply − V_f) / R

where:
- V_supply = supply voltage (9 V here)
- V_f = LED forward voltage (about 2 V for red, about 3 V for blue or white)
- R = the resistor (470 Ω)

For a red LED that is (9 − 2) / 470, or about 15 mA at most. The 4017's outputs cannot push much current, so in practice it is lower. Check the drive current in the counter datasheet before changing the resistor.

At the end, it should look something like this:

![4017](https://cdn.hackclub.com/01a2b48f-d07e-7951-818b-d9285fef5592/939f70e5de76b8bb28e6daf54a036b9cbc0bb3bd_image.webp)

Add the two 0.1 µF capacitors left out of the pictures. Wire one between the timer's pins 8 and 1 and the other between the counter's pins 16 and 8. Place each right next to its chip on the PCB.

Since a passive header brings power onto this board, add a `PWR_FLAG` to each incoming net, `+9V` and `GND`. Run **Inspect → Electrical Rules Checker** and fix any unconnected pins or power errors.

## Assigning Footprints in KiCad

A symbol only says how a part is wired. A footprint is the set of pads and holes it needs on the board, so every physical part needs one before you can lay out the PCB.

In the schematic editor, open **Tools → Assign Footprints**. Click a part in the middle column, then double click a footprint to assign it (the search box helps). Use these, which all come with KiCad:

| Part | Footprint |
| --- | --- |
| NE555P | `Package_DIP:DIP-8_W7.62mm` |
| 4017 | `Package_DIP:DIP-16_W7.62mm` |
| 1 kΩ and 470 Ω resistors | `Resistor_THT:R_Axial_DIN0207_L6.3mm_D2.5mm_P7.62mm_Horizontal` |
| 1 µF capacitor | `Capacitor_THT:CP_Radial_D5.0mm_P2.00mm` |
| 0.01 µF and 0.1 µF ceramic capacitors | `Capacitor_THT:C_Disc_D7.5mm_W2.5mm_P5.00mm` |
| LEDs | `LED_THT:LED_D3.0mm` |
| Potentiometer | `Potentiometer_THT:Potentiometer_Vishay_T93YA_Vertical` |
| 2-pin header | `Connector_PinHeader_2.54mm:PinHeader_1x02_P2.54mm_Vertical` |
| 1-pin header | `Connector_PinHeader_2.54mm:PinHeader_1x01_P2.54mm_Vertical` |

The CD4017BE comes in a standard 16-pin DIP package, so the ordinary DIP-16 footprint fits it. (In the picture below, a custom imported footprint called `N16` was used for the 4017 instead. You do not need it.)

Your footprints should look something like this:

![The list of footprints assigned to every part of the schematic](https://cdn.hackclub.com/01a2b487-722d-78b7-b3bd-dadb2165ffc4/b4llal.png)

Before ordering parts, check that their size and pin spacing match these footprints, especially the potentiometer, which comes in many shapes. If yours is different, pick the footprint that matches the part you will buy. Then click **OK** to save.

## Create a Printed Circuit Board (PCB)

To synchronize changes between your schematic and PCB layout in KiCad:

- Press **F8**
  *or*
- Click the **Update PCB from Schematic** button

You can do this anytime you want to refresh the PCB with the latest schematic updates.

First, create a board outline. You can make it any shape you like, so this is a good place to make the board your own.

This is done by drawing on the `Edge.Cuts` layer, which you pick in the list on the right side. The outline must be one closed shape.

There are many ways to do this. You can draw it by hand with the drawing tools.

I found the default outline options limiting and wanted to create something more complex.
To do this, I:

1. Started with a simple silhouette.
2. Converted the image into a DXF file using an image-to-DXF converter.
3. Imported the DXF file into KiCad.
4. Created a 100x100 mm box as a reference.
5. Used the measuring tool to determine the correct scale.
6. Scaled the outline down so it fit within 100 mm.

At the end, it may look something like this:

![A bat-shaped board outline in KiCad](https://cdn.hackclub.com/01a2b491-c974-7352-8111-94014482a02e/06ae2032f870f668a088dafecf0d36b64cacef1e_image.webp)

Pick dimensions that fit your components and check your board maker’s pricing. The 100 mm square was just my reference.

## PCB Routing

A PCB is made out of multiple layers. Our boards are “two layer” meaning that they have two layers of copper wire.

The layers include:

- **Silkscreen** is the ink used for labels and art.
- **Solder mask** is the protective coating over copper, with openings at the pads.
- **Copper layers** carry the traces.
- **Substrate** is the insulating material between layers.
- **Vias** are plated holes that connect copper on different layers.

Place all of your components inside the Board Outline. Move components to shorten ratlines, which are the straight blue lines.

- You can use ‘r’ to rotate them
- Remember to save (Control-S or  ⌘-S) often !!!!

Now it's time to route the PCB! Hit X on your keyboard and hit anything with a thin blue line poking out of it. It should dim the entire screen, show you which direction you need to go with a thin blue line and highlight the destination:

![example here](https://cdn.hackclub.com/01a2b491-d668-7148-ad25-123e563b295a/e56026795ef53593ec7e75e329f0bc7c9c9d71b6_image.webp)

Join the highlighted points together. If there isn't enough space on the front side, or there is a trace already present that is blocking you, you can route on the back side by clicking B.Cu on the right toolbar. At the same time, if you want to change sides during routing, press V and a via shall be added, which will transfer your trace to the other side of the board. You can also change layers at a plated through-hole pad on the same net.

![Close-up of traces in KiCad, with a via that takes a blue trace to the red layer](https://cdn.hackclub.com/01a2b491-e556-7ebe-b37d-f97d7c84702d/94a3f8fd9531b47e0f5322ea7bf1c76724ad1c82_image.webp)

Your routing is complete!

> Tip: place everything based on what shortens the blue lines, and what makes them not cross!

To add a ground plane, use **Add Filled Zone**, select **GND** and draw around the board on a copper layer. Press **B** to fill the zone. Check that every ground pad has a connection.

![The bat-shaped board with filled ground planes](https://cdn.hackclub.com/01a2b487-7a82-7ee6-ad5f-2825cddb59a9/cvtxud.png)

## Customization

You may have already added some text and art to customize your board. If not, you can click “F.Silkscreen” and use the text tool.

![sample text](https://cdn.hackclub.com/01a2b492-af10-7bce-9b26-8447737fe6bc/40af4f6bb85a2aadc2e3791e28f2e6e84ed8eb56_image.webp)

To add art, just select the “Top Silkscreen Layer” or “Bottom Silkscreen Layer” in the sidebars. Then you use the kicad image converter to add custom art.

![The KiCad start window with Image Converter circled](https://cdn.hackclub.com/01a2b487-5c42-71d9-bc88-896b38e0c026/a3b5fba9b9455697b0d861d48a028c571ec44403.png)

Your board is now beautiful

![The bat-shaped board with a bat logo added to its silkscreen](https://cdn.hackclub.com/01a2b487-8824-7363-8ebf-c7060cb334c6/hycsid.png)

## Run Design Rules Check

**DRC** stands for Design Rules Check. This runs a script which makes sure that your board has no interference errors, no components are off the board, and no wires are intersecting. It does not however confirm that your board works.

![The Design Rules Checker button in the KiCad toolbar](https://cdn.hackclub.com/01a2b494-a6b2-799b-9e84-16e14ef6610a/27ae0765082623ea2988bbe01ce8cb8a4012b0b8_image.webp)

Using the output, correct any errors. This can be confusing, so remember: you can always ask for help!

Here are some common errors:

- Track and copper errors (clearance violations, track width, annular rings)
- Via errors (diameter, micro vias, blind/buried vias)
- Pad and footprint errors (pad-to-pad, hole clearances)
- Edge and board outline errors (copper edge clearance, silkscreen issues)
- Zone errors (copper slivers, starved thermals, unconnected items)
- Net and connection errors (missing connections, net conflicts)
- Courtyard errors (overlaps, missing courtyards)

Once your PCB passes the DRC, it is finished!

In PCB editor click View > 3D Viewer to see your finished work!

![3D render of the bat-shaped board with red LEDs around its edge](https://cdn.hackclub.com/01a2b487-93de-736b-976c-1728a69738a2/8a6auv.png)

## Get Your Files Ready

Save the project, schematic and PCB files so you can edit them later. Now let's make the files the factory will read.

1. In the PCB Editor choose **File → Plot**. Select Gerber and an empty output folder.
2. Include both copper layers, both solder masks, your silkscreen and `Edge.Cuts`. Click **Plot**.
3. Click **Generate Drill Files** and generate Excellon files in that same folder.
4. Inspect the layers and drills together in Gerber Viewer. Make sure the holes line up with the pads and the outline is closed. Zip those files together. Your board design is ready!

## Optional build

Go to [JLCPCB](https://jlcpcb.com/) and make an account. Then add your Gerber zip file for the instant quote.

![The JLCPCB home page with its instant quote box](https://cdn.hackclub.com/01a2b489-1f41-7842-a9d4-6b1ad9f8a26f/baaa0ca887d51110c30cba9d862968acbef618f8_image.webp)

Check that the preview shows your outline and that the size is right.

Check the layer count, board thickness and finish. You can change the PCB color. I did black as seen below:

![JLCPCB's order settings with black chosen as the PCB colour](https://cdn.hackclub.com/01a2b489-29a5-7b30-8843-dda197d7f10c/2b2ea8e606d05ddff382fdcc7934da4bff70615c_image.webp)

Leave PCB Assembly off if you will solder the board yourself.

![JLCPCB's high-spec options left at their defaults, with PCB Assembly turned off](https://cdn.hackclub.com/01a2b489-3590-738d-aa0a-98cdd2235a69/053061912ca84c66c46323ccef5b12cb71c7d721_image.webp)

Compare the total cost with your budget before ordering.

## Buy the Parts

While the board is being made, order these from any electronics shop:

- 1 × NE555P timer (DIP-8)
- 1 × CD4017BE counter (DIP-16)
- 1 × 1 kΩ and 1 × 470 Ω resistor
- 1 × 50 kΩ potentiometer matching your footprint
- 1 × 1 µF electrolytic capacitor, rated 16 V or more
- 1 × 0.01 µF and 2 × 0.1 µF ceramic capacitors rated for the supply
- 10 × 3 mm LEDs
- 1 × 2-pin and 1 × 1-pin 2.54 mm headers
- 1 × 9 V battery and a battery clip whose plug fits your 2-pin header

You also need a soldering iron and solder. The [Blinky assembly guide](/guides/twisted-docs-blinky-assembly/) shows a kit version. Match components to your own silkscreen and schematic, including the added bypass capacitors. Check polarity and look for solder bridges before connecting the 9 V battery. The LEDs should light in sequence, and turning the potentiometer should change their speed.
