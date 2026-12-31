---
title: "Blinky Board: solder it together"
description: "Learn how to correctly assemble a Blinky Board, step by step."
topics: ["PCB", "Hardware"]
category: "Boards to build"
order: 3
tags: ["555 timer"]
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/twisted-docs/blob/main/content/Hardware/Resources/blinky-assembly.md
license: none
ysws: twisted
changed: improved
---

This is for the 9 V Blinky Board kit pictured below with a 555 timer and a 4017 counter. Check that the labels on your board match the pictures and the kit schematic. Leave the battery disconnected until the final test.

### Step 1: Lay Out Components
- Lay out the components in your kit.
- Match them to the components in your schematic.

### Step 2: Learn to Solder
- If you’re new to soldering, please check out some of the ‘how to solder’ guides like this one before you start.
- Refer to [Adafruit’s Guide to Excellent Soldering](https://learn.adafruit.com/adafruit-guide-excellent-soldering).
- The iron is hot enough to burn you badly, so put it back in its stand whenever you aren't using it. Wear safety glasses, also when you trim leads, and work somewhere with fresh air. Wash your hands when you're done.

### Step 3: Insert Chips
- Start by adding the chips into the board. Both the 555 (U2) and the 4017 (U4) have indications of where the top of the chip is.
- Look for either a notch on the top edge or a dot next to pin 1, which is at the top left when you look down on the chip with the notch at the top.
- Carefully insert those chips one at a time into the board paying attention to the drawing on the PCB which indicates where the top should be.
- As each chip is inserted, turn it over and carefully solder all pins in place.
- Make sure that the chip is completely seated on the board before soldering.
- Note that chips are sensitive to overheating so try not to keep the soldering iron on the pin you're soldering for any longer than it takes to melt the solder and let it flow around the pin.
- A well soldered pin will have a smooth coating of solder, with no parts of the pin’s hole visible.

![The two chips on the board, with their dot and notch pointed out](https://cdn.hackclub.com/01a2b495-f9d7-77d1-8fc8-600eb95a3ce3/ecfad937e5afccde3361afeec1f442a290bbba64_image_1.webp)

### Step 4: Install LEDs
- Next put in your LED1-LED10 LEDs.
- Choose any colors that you wish: all one color or a mix.
- Install them by orienting the flat side of the LED with the flat side of the outline.
- Note that the flat side of the LED corresponds to the short lead of the LEDs which marks its cathode (negative) side.
- Again, solder carefully making sure you don’t overheat the LEDs.

![The LEDs on the board: the flat side of each LED matches the flat side of its outline](https://cdn.hackclub.com/01a2b496-0df3-76a5-a509-551d0c71cfa7/a6bee3823ca490db121e9bd595f2aa76a1896fd6_image_2.webp)

### Step 5: Mount Capacitor C1
- Mount C1, the 1 microfarad electrolytic capacitor.
- Note that its negative side is marked.
- The unmarked side opposite the minus is the positive side.
- Insert that in the hole on the C1 outline marked with a ‘+’.
- Solder the capacitor in place.

![The capacitor on the board: its minus side is marked, the plus side is opposite](https://cdn.hackclub.com/01a2b496-1823-7af2-a1b3-cc6eba1ed06e/dc714e4689acd4bddea5bdeea3caa9582c38e7d9_image_3.webp)

### Step 6: Install Potentiometer
- Install and solder the potentiometer.
- Make sure you can reach the adjustment screw with a small screwdriver.

![The potentiometer on the board, with its adjustment screw at the edge](https://cdn.hackclub.com/01a2b496-22bc-79fc-b62f-21cca7265723/983f17254765ec883f62937f0f8612bf19068ca9_image_4.webp)

### Step 7: Mount Resistors and Capacitor C2
- Match R1 and R2 to the schematic. The pictures show positions only. Use the markings below or measure each loose resistor with a multimeter before soldering.
- These are the value bands, read with the final tolerance band on the right. The tolerance band is omitted from the table.

| Part | Four-band resistor | Five-band resistor |
| --- | --- | --- |
| R1, 470 Ω | yellow, violet, brown | yellow, violet, black, black |
| R2, 1 kΩ | brown, black, red | brown, black, black, brown |

Solder both resistors and the kit's non-polarized C2 in their marked positions. Trim the excess leads.

### Step 8: Install Headers
- Mount the two pin and 1 pin headers.
- The two pin header will be used to power the circuit.
- The one pin header is optional and can be used to see the clock on an oscilloscope or drive another project.

![The headers on the board, with an arrow to the two power pins](https://cdn.hackclub.com/01a2b496-3928-75f6-83c2-56697442b822/f388ebbee86f8d944eb1d85bf6070f9faec4ae7f_image_6.webp)

### Step 9: Connect Battery Clip
- Connect the two pins of the battery clip to the 2 pin header.
- Make sure that the positive (red) side of the battery clip pins connects to the positive voltage on your card.
- Use the schematic to identify the positive header pin. With power disconnected, check continuity to pin 8 of U2 and pin 16 of U4. Don't rely on which side looks like the top in a picture.

### Step 10: Test Your Circuit
- Check the chip orientation, capacitor polarity and solder joints for bridges before connecting a fresh 9 V battery.
- Look for the LEDs lighting in sequence. Try turning the adjustment screw a little and watch the speed change.
- If nothing lights up, disconnect the battery before checking the clip, LED orientation and solder joints. Disconnect it again before doing any more soldering.
