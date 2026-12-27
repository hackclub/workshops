---
title: "Build a USB hub (jam)"
description: "Design your own USB hub from scratch and learn how one works."
type: batch
authors:
  - { name: "maxwofford", github: "maxwofford" }
source: "https://jams.hackclub.com/batch/usb-hub"
topics: [Hardware]
category: "USB hub"
order: 10
difficulty: intermediate
time: "4-6 hours"
thumbnail: "https://cdn.hackclub.com/01a28ff2-e2b7-7a80-8e39-cdfd5e286081/0usb_hub_jam_thumbnail.png"
imported: true
---

For a separate, more detailed EasyEDA Pro project, see the [USB Hub guide series](/guides/macondo-docs-en-usb-hub-index/).

This two-port design uses a CoreChips SL2.1A USB hub IC and has no programmable MCU or firmware.



## Part 1: Get familiar with PCBs + Make a blueprint!

_Want to just see the result? See the [Schematic](https://cdn.hackclub.com/019c5905-46a2-79fb-afbc-eedd81da4e38/schematic_schematic-usb-hub-2-port-jam_2023-08-10.pdf) and the [EasyEDA source](https://cdn.hackclub.com/019c5905-431c-7e64-9fb7-3f92de721486/sch_schematic-usb-hub-2-port-jam_2023-08-10.json)._

# Putting the "scheme" in schematic

![A sad dinosaur surrounded by USB plugs: a dinosaur that really needs a USB hub](https://cdn.hackclub.com/01a28ff2-66b6-7c25-9152-bb451f69b105/1usb_hub_needed.png)

_Has this ever happened to you? You really need a USB hub!_

Today we're going to make a USB splitter. It'll have 1 USB-A on one side, and 2 USB-A ports on the other side. It can transmit power as well as data.

We're starting with a schematic. They're like the blueprint for a PCB. It's a good way to figure out what's connected to what before you actually lay out the parts on your board.

![The SL2.1A as a symbol in the schematic, and as a real chip on the board](https://cdn.hackclub.com/01a28ff2-6912-7ca8-b512-242e8e06c272/0schematic_to_pcb.png)

> Schematics correspond to the parts of your PCB.

### Start a new project

Go to [EasyEDA](https://easyeda.com/editor) and create a new project (File > New > Project...). Name it `usb-hub`.

### Add the parts

For our design, we're going to need a USB-A connector that plugs into our computer. Click the `Libraries` button on the left toolbar, and search for `C98125`.

![EasyEDA's Library window with a search for C98125](https://cdn.hackclub.com/01a294f2-b2d7-7365-86d2-1d1c3615ec03/52e27925-0a72-4a68-a602-4311b9e291ee.png)

Once you select it, click the `Place` button to add the part to our project. It might look a little different than the images in this tutorial, but that's okay.

![The first part in the empty schematic, with the text TA-DA](https://cdn.hackclub.com/01a28ff2-6bc6-7084-af98-81ff5b2e6938/00screenshot_2023-08-08_at_12.20.04.png)

Yeah! You did it. Now let's add the other parts we'll need!

We'll need another USB-A connector, but this time a female connector for the devices we charge / plug in. Do another search for `usb-a`. A bunch of options will show up with options like price, stock, and mounting type. You won't understand all the options yet & <b>that's ok</b>! I ended up using part number [`C46407`](https://www.lcsc.com/product-detail/USB-Connectors_Jing-Extension-of-the-Electronic-Co-903-131A1011D10100_C46407.html). This time, place 2 of them on the board.

Next up we need a main board to connect everything together. There are a bunch out there, but I ended up using the CoreChips SL2.1A with part number [`C192893`](https://www.lcsc.com/product-detail/USB-ICs_CoreChips-SL2-1A_C192893.html).

Now that we've got a great big pile of parts in our sandbox, the next step is to connect them together!

### Connect it together

We've got a whole list of parts to hook up now. Let's start with the USB-A male connector to the CoreChips SL2.1A. But what do we need to wire together?

### ~~Connect it together~~ Read the spec!

Let's find the spec for the CoreChips SL2.1A. A spec is kinda like a README for a part. Every part has one, and it's a great place to start when you're trying to figure out how to use a part.

Go to [lcsc.com](https://lcsc.com) and search for `C192893`. Click on the part and scroll down to the `Datasheet` section. Click on the link to download the datasheet.

_Just in case, [here's a link to the spec sheet for the SL2.1A](https://cdn.hackclub.com/019c5a65-fd43-7f16-8478-818b02df6e51/1811151645_corechips-sl2-1a_c192893.pdf)._

Now let's open it up and just start reading through the table of contents to find where <i>whoops</i> wait it's all in Chinese.

![The table of contents of the SL2.1A's datasheet, in Chinese](https://cdn.hackclub.com/01a28ff2-6e2a-71fe-a234-8a4784e00a2c/0screenshot_2023-08-08_at_19.05.22.png)

That's fine! Many specs are in other languages and guessing/translating is part of the skill! The important part is in here, the list of pins and what they do. It looks like this:

![The pin table of the SL2.1A's datasheet, in Chinese](https://cdn.hackclub.com/01a28ff2-70aa-7f1f-80ae-9f2979da3a6c/0screenshot_2023-08-08_at_12.37.30.png)

Printed Circuit Board (PCB) part-makers really like to use acronymns, which are the same in every language! We can use the acronymns to figure out what the pins do. Here's a list of the ones we'll need:

- VDD5: 5V power (also called VCC or VBUS)
- GND: ground
- DP: data positive (also called D+)
- DM: data negative (also called D-)

Great, now we know what we need to do on the chip side, let's find the spec for the USB-A!

The part I chose also had a spec in chinese, but it's a common part so I found [this by googling "USB-A pinout spec"](https://components101.com/connectors/usb-type-a-male-connector). It's a bit different than our pin numbers, but the names are the same. The only difference is that our ports HM1 & HM2 are also `GND` ports. You don't need to know why right now, but for the curious, google "grounded USB shield".

### Connect it together, for real this time!

Move the parts around so they're facing eachother (you can rotate them with the `R` key), the go ahead and connect `GND` on the usb to `GND` on the chip.

![The GND pins of the USB connector and the chip joined with a wire](https://cdn.hackclub.com/01a28ff2-734c-704f-ae8c-4b8db538be36/0screenshot_2023-08-08_at_12.48.41.png)

Now you can connect `VCC` on the usb to `VDD5` on the chip. They aren't labelled the same thing, but `VCC` just means a voltage source, and USB-A is a 5V source.

Next up, connect `D+` on the usb to `DP` on the chip, and `D-` on the usb to `DM` on the chip.

![All four USB pins wired to the chip, with crossing wires](https://cdn.hackclub.com/01a28ff2-768a-78e9-9694-56572e941d36/0screenshot_2023-08-08_at_12.54.13.png)

Hmmmm, this is looking a little like a bowl of spaghetti. Let's clean it up with nets!

![A dinosaur in a chef's hat stirring a pot of schematic spaghetti](https://cdn.hackclub.com/01a28ff2-789e-7c5d-a097-54cf0dedb3d5/2spaghetti.png)

#### Nets

Nets are a way to group together wires that are connected to eachother. They're a great way to make your schematic look cleaner and easier to read. Go ahead and remove the VCC & GND lines, then choose the GND net from the toolbar on the right.

![EasyEDA's Wiring Tools with arrows to the GND and +5V net flags](https://cdn.hackclub.com/01a28ff2-7b1c-72de-ac2e-29788f1032db/0screenshot_2023-08-08_at_12.56.40.png)

Connect the GND net to the GND pins on the USB-A and the CoreChips SL2.1A. See how clean that new wiring is?

![The same wiring with net flags in place of long wires](https://cdn.hackclub.com/01a28ff2-7da2-7fb1-8473-a5995da3bd8f/0screenshot_2023-08-08_at_13.04.24.png)

Nets are kinda like portals– you can connect them from a distance as a way to keep from crossing your wires on your schematic. They're also good for connecting lots of things together– we're going to need to wire a lot of things to `GND` in a sec, and nets are a great way to do that.

Keep in mind though with nets, there are a lot of ways to write things. All the following are a way to say PIN 4 and PIN 5 are connected to `GND`:

![Three ways to connect pins 4 and 5 to GND that all mean the same](https://cdn.hackclub.com/01a28ff2-7ffc-7b1d-a7fa-65ee33782a45/0gnd_net_types.png)

To prevent mistakes, try to keep your nets looking like mine for this tutorial, but in general everyone has their own style and that's ok.

![A stressed dinosaur trying to keep track of GND nets](https://cdn.hackclub.com/01a28ff2-8240-7454-837c-0e9096dff21f/0gnd_nets.png)

### Ground the Shield

Go ahead and connect MH1 & MH2 to GND also. These aren't really ports- they're just the parts where the metal cover of the USB sticks into the board. We'll connect them to ground in case there's any static electricity.

![The USB connector with both shield pins connected to GND](https://cdn.hackclub.com/01a28ff2-84e3-7d8a-a26b-9a03a6127e09/0screenshot_2023-10-11_at_13.27.24.png)

![A USB plug with an arrow to the metal tab that goes into the board](https://cdn.hackclub.com/01a28ff2-8754-7e80-bb58-dc0cfe734380/0screenshot_2023-10-11_at_13.30.41.png)

### Add the other USBs

Next up let's connect the other USB-A connectors!

I'll position my USB-A female ports and hook them up to the main chip's `DP` and `DM` pins. `DP1` goes to USB-1's `D+`. After getting the data lines wired, we'll connect the power using nets!

On these USBs, ports 5 & 6 are the same as ports MH1 & MH2. They're just the metal shield, so we'll connect them to `GND` as well.

![Two USB ports connected to the chip](https://cdn.hackclub.com/01a28ff2-89ef-7952-a974-64701e024f01/0screenshot_2023-08-08_at_15.16.16.png)

_Remember, with nets you can connect from a distance!_

### Power surges

The design is almost complete, and in a perfect world it would work just fine. But we aren't in a perfect world- we live in a world with static electricty and power surges. We'll need to now protect our circuit. If we don't, we could fry our hub or even our computer's USB port!

Knowing where these protective components go can be an art and hotly debated on many stackoverflow forms. Fortunately, the spec sheets we're using contain some example circuits for us to use. Let's take a look at the CoreChips SL2.1A spec sheet again:

![The example circuit from the SL2.1A's datasheet](https://cdn.hackclub.com/01a28ff2-8c83-7a12-87df-db2b22f7e8ef/0screenshot_2023-08-08_at_17.32.45.png)

_This is a little hard to see, so we'll go through it step by step. For now, just know we're getting the following instructions from reading this image & adapting it a little for our own design._

First up we'll add a diode to protect from a surge coming _from the laptop_. That's a case where the laptop sends too much power and goes beyond the 5V we want. The Schottky (pronounced "shot-key") diode with part number [`C48192`](https://www.lcsc.com/product-detail/Schottky-Barrier-Diodes-SBD_onsemi-NSR0320MW2T1G_C48192.html) is perfect for this. Let's drop it in right after we take on the 5V power from the USB-A male.

_Diodes ensure power flows in 1 direction. We don't want an accidental spike to flow back into our laptop! This Schottky diode will also slightly resist the flow of electricity, which is good for protecting against power surges._

Now let's protect from power surges that make it past the diode. We'll use a capacitor for this– it's kinda like a resevior for power. It can store up power and then release it when it's needed. If there's a power fluctuation, this capacitor will let the extra power blead out to `GND` harmlessly. We'll use a 10uF capacitor with part number [`C19702`](https://www.lcsc.com/product-detail/Multilayer-Ceramic-Capacitors-MLCC-SMD-SMT_Samsung-Electro-Mechanics-CL10A106KP8NNNC_C19702.html). Let's drop it in right after the diode, and connect it to `GND`.

![An arrow to the 10 uF capacitor after the diode](https://cdn.hackclub.com/01a28ff2-8ea6-77ba-a662-4ae131f912f3/0screenshot_2023-08-08_at_17.37.55.png)

_When using a capacitor to prevent overflows like this it's called a ["decoupling capacitor"](https://components101.com/articles/decoupling-capacitor-vs-bypass-capacitors-working-and-applications). I'll admit I don't 100% understand why, but this won't short 5V to GND._

Go ahead and use the same capacitors to protect the other USB-A ports. You can copy & paste the components, and then move them into place.

![Arrows to the capacitors on the two USB ports](https://cdn.hackclub.com/01a28ff2-913e-7994-8e15-220b8dad656c/0screenshot_2023-08-08_at_17.44.21.png)

### Unused ports

The SL2.1A chip we're using supports up to 4 USB ports, but we're making a smaller board for the tutorial so we won't be using the ports for "3" or "4". Go ahead and use the "no connection" tool to show in the schematic that these pins aren't being used.

_Making a 4-port USB hub is left as a challenge for you to do if you want to!_

![EasyEDA's No Connect Flag tool](https://cdn.hackclub.com/01a28ff2-9388-72be-9829-11943d66fcc7/0screenshot_2023-08-08_at_17.51.45.png)

All finished should have pins connected to some label or wire, even if it's just a "no connection" symbol. Your PCB will error if you try to send it to the manufacturer with any pins unlabeled.

![An arrow to the four unused pins with a green cross](https://cdn.hackclub.com/01a28ff2-95bc-78f6-b2d3-b841cea084b8/0screenshot_2023-08-08_at_17.51.54.png)

Next up are pins `VDD33` and `VDD18`. Sometimes components will have these to provide lower voltages for their internal circuitry. We don't need to worry about them for this design, but the spec shows that we need to bleed off the power to `GND` using another 10uF capacitor.

![The schematic with capacitors on the VDD18 and VDD33 pins](https://cdn.hackclub.com/01a28ff2-983d-7c9f-a6bf-6aa4e9293a3b/0screenshot_2023-08-08_at_17.58.13.png)

Lastly, our chip provides clock circuitry through `XIN` and `XOUT` for advanced use if we wanted to overclock our USB ports. We aren't trying to do that, so we'll opt-out of it by connecting `XIN` to `GND` and marking `XOUT` as disconnected.

![The schematic with XIN connected to GND](https://cdn.hackclub.com/01a28ff2-9ac6-7850-9c96-6d76013b8b95/0screenshot_2023-08-08_at_18.02.06.png)

Now, let's check if all the pins are connected. Try converting the schematic to a PCB. If you see a warning pop up that means a net is missing or not connected. ![EasyEDA's Design menu with Convert Schematic to PCB](https://cdn.hackclub.com/01a28ff2-9d44-7d74-86ce-1fd129efa905/0screenshot_2023-08-08_at_18.36.08.png)

### Finished!

If all the schematic is connected you've done it!

![A cheering dinosaur between two letters Y](https://cdn.hackclub.com/01a28ff2-9f9d-7c0d-91de-daf2e3d54ee8/0yay.gif)

   

Now let's move into the PCB editor to make our board.

## Part 2: Turn your blueprint into a board and order it!

_If you haven't built a schematic yet, do so in Part 1 above. You can also start with the [schematic PDF](https://cdn.hackclub.com/019c5905-46a2-79fb-afbc-eedd81da4e38/schematic_schematic-usb-hub-2-port-jam_2023-08-10.pdf) and download the [EasyEDA schematic source JSON](https://cdn.hackclub.com/019c5905-431c-7e64-9fb7-3f92de721486/sch_schematic-usb-hub-2-port-jam_2023-08-10.json)._ 

# Building the board!

Now that we have our schematic, let's turn it into a board!

Our starting schematic should look like this: ![The finished schematic of the USB hub](https://cdn.hackclub.com/01a28ff2-a255-7187-b8cf-445f029007a6/2screenshot_2023-08-11_at_12.52.40.png)

This is what we're going to make: ![The finished board layout with a pink outline](https://cdn.hackclub.com/01a28ff2-a4c6-743d-b6c8-658f2d3df5a6/0screenshot_2023-08-11_at_13.11.34.png)

Once it's ordered, it'll look like this: ![A 3D view of the USB hub with one plug and two ports](https://cdn.hackclub.com/01a28ff2-a753-75c6-8cd1-994fc739b87c/1screenshot_2023-08-11_at_13.11.20.png)

### Step 1: Convert the schematic to a board

Click "Design > Convert to PCB" in the top right corner of EasyEDA. This will open up the board editor.

![EasyEDA's Design menu with Convert Schematic to PCB at the top](https://cdn.hackclub.com/01a28ff2-a9bb-7dcf-912b-e7e17ea0f095/0screenshot_2023-08-11_at_13.15.22.png)

Next, confirm all the settings are exactly the same as– JK! these settings don't matter, just hit "apply" and move on:

![EasyEDA's New PCB window with its default settings](https://cdn.hackclub.com/01a28ff2-ac52-7bb0-b6da-ca386f10a5e7/0screenshot_2023-08-11_at_13.14.34.png)

We'll be confronted with our parts laying out in the editor kinda like when we started out with the schematic. We'll need to move them around to make them fit on the board.

![All the parts under an empty board outline](https://cdn.hackclub.com/01a28ff2-ae75-7e2c-8f5a-ad1fcece1124/1screenshot_2023-08-11_at_13.14.44.png)

### Step 2: Move the parts around

We want our parts to be generally close to what they should be connected to before connecting everything all together. This will make it easier to route the traces (fancy phrase for "wire it all up") later.

We've got a handy little tool to help us figure out our positions though! Rat lines! These are the little blue lines that connect the pins of our parts together. We can use these to figure out where to put our parts.

_This is generated from our schematic, and is why we built our schematic first! If one of the blue lines ends up looking wrong it's usually because we're missing something in our schematics._

I moved the parts around a bit and ended up with this. A few things still overlap, but for the most part the lines have a clear route:

![The parts moved to their places, with thin lines between them](https://cdn.hackclub.com/01a28ff2-b0d5-77ba-af05-8f74f35a9294/0screenshot_2023-08-11_at_13.20.04.png)

_Keep in mind you might need to rotate your parts. Go ahead and do it with the "R" key. You can also rotate by degrees in the "Rotation" field on the right toolbar._

### Step 3: Route the traces (wire up the dots)

Next up comes the fun part! Let's wire up our parts. This is more of an art than a science, but I recommend a couple tips:

- Do `GND` last. It's very important, but the easiest to do.
- You don't have to finish everything in one go. It usually takes a couple passes to get everything right & you'll end up with a better design if you don't force it all in one go.
- Don't be afraid to move your parts around if you need to.

First I'll select the "Track" tool on the toolbar:

![The Track tool in EasyEDA's PCB Tools](https://cdn.hackclub.com/01a28ff2-b358-758b-b700-79e1151075d9/1screenshot_2023-08-11_at_13.26.54.png)

I'm starting with the +5V trace in this example:

![An arrow to a thin +5V trace between the chip and the diode](https://cdn.hackclub.com/01a28ff2-b5b3-7969-8922-ceb371ec8bd9/0screenshot_2023-08-11_at_13.27.39.png)

Lastly, this wire is a little thin for us, so let's <b>embiggen</b> it. Too small and the wire might burn out, but too big and it's hard to fit all your wires. There are a whole set of tables online that you can use to figure out the right width, but I usually just go with 0.8mm for my traces at +5V.

![The Track Properties with a width of 0.800 mm](https://cdn.hackclub.com/01a28ff2-b811-7ed0-aaad-8717cd8aa660/2screenshot_2023-08-11_at_13.27.10.png)

![An arrow to the same trace, now much wider](https://cdn.hackclub.com/01a28ff2-bae2-71ea-8e90-f2d5a5ee12d0/0screenshot_2023-08-11_at_13.31.56.png)

_Technically, you can add an extra "c" to "thicc" for every 0.4mm of width._

Take your time and route the traces you can. Here's how far I got after a couple passes:

![The board with most of its traces on the top side](https://cdn.hackclub.com/01a28ff2-bd82-7866-8881-b9c915a11435/0screenshot_2023-08-11_at_13.38.20.png)

Notice that the +5V traces are still ratlined. I couldn't connect them without overlapping other traces, so I've left them unrouted for now. There's also part of the `GND` line that isn't connected yet.

### Step 4: Oh, how the turn tables!

Now we need more space to route our stuff! Let's break out our superpower– the other side of the board!

![The back of the board in 3D](https://cdn.hackclub.com/01a28ff2-c005-7598-a875-7caf19ae2a81/0ezgif.com-video-to-gif_1_.gif)

That's right- the other side of the board can have a trace too! Some boards are pancaked together and have 4, 6, even 16 layers of traces! We're not going to be that fancy with this though– we can get away with just 2 layers for this project. Good for simplicity and keeping our costs down.

Let's use this tool to route the `D-` (for some reason showing up as `U3_9` in my screenshot) pin for the USB-A male.

![The D- pin that still has to reach the USB plug](https://cdn.hackclub.com/01a28ff2-c327-7cd3-8081-b0c547b06db0/0screenshot_2023-08-11_at_13.48.30.png)

Add some traces to get the `U3_9` line as close as it can without overlapping anything.

![A trace from the D- pin that stops just before the plug's pins](https://cdn.hackclub.com/01a28ff2-c5db-7fcc-8486-80c5c51b6686/0screenshot_2023-08-11_at_13.50.20.png)

Switch to the "Via" tool and click the tip of the traces to add them to the tips. A "Via" is just a fancy way to say we're poking a whole through the board to the other side that's coated in copper so the current travels through it.

![The Via tool in EasyEDA's PCB Tools](https://cdn.hackclub.com/01a28ff2-c85b-791d-9960-477e90d188eb/0screenshot_2023-08-11_at_13.50.39.png)

![Arrows to the two vias](https://cdn.hackclub.com/01a28ff2-cadc-7f26-a12c-1e8125dc00a5/0screenshot_2023-08-11_at_13.51.55.png)

To switch to the other side of the board, click the "edit" icon next to "BottomLayer" on the layer toolbar. It should look like a pencil

![EasyEDA's Layers and Objects panel with a pencil next to BottomLayer](https://cdn.hackclub.com/01a28ff2-cd48-7968-93af-a3e29c65347e/1screenshot_2023-08-11_at_13.46.16.png)

Now we can route our traces on the bottom layer. Go ahead and connect the 2 vias we just made:

![A blue trace on the bottom layer between the two vias](https://cdn.hackclub.com/01a28ff2-cfd4-7e74-a888-d45e96502f99/0screenshot_2023-08-11_at_13.56.55.png)

Nice! Now the ratline has disappeared- that means we're all done with those pins!

Try doing the rest of them on your own before continuing. Or don't... I'm just text on a website, I can't stop you from scrolling down to see the finished version.

![The board with its blue traces on the bottom layer](https://cdn.hackclub.com/01a28ff2-d23e-710e-be77-d2061528a990/0screenshot_2023-08-11_at_14.00.12.png)
![The board with all its traces on both layers](https://cdn.hackclub.com/01a28ff2-d4a5-7884-ba43-7f1607cd2812/1screenshot_2023-08-11_at_14.00.24.png)

_I had to add some more traces on the "TopLayer" to get all my "BackLayer" pins to connect._

### Step 5: Cut that out!

Next up we'll need to cut out our board and give it a shape! We'll use the "BoardOutline" layer to do this. Weirdly enough, we'll still be using the route tool like before.

![The Layers and Objects panel with a pencil next to BoardOutLine](https://cdn.hackclub.com/01a28ff2-d711-7354-a346-ebff333373a8/0screenshot_2023-08-11_at_14.02.31.png)

_You might already have a pink rectangle lying around from when you first imported your board from your schematic. Go ahead and delete that, we're making our own outline. A better outline!_

![A pink outline drawn around the board](https://cdn.hackclub.com/01a28ff2-d993-7e8a-a336-0c07e01f4f15/1screenshot_2023-08-11_at_14.06.12.png)


If your male USB port has a pink line in the footprint, make sure it's **outside** of the board outline. Some USB ports are "sink components," which means that they go below the board. This makes sure to give them ample room.

![OK: the USB plug sticks out past the board outline](https://cdn.hackclub.com/01a294f2-b376-7d3d-9476-1091cfdf6187/ab60dfac-8d52-4314-9388-d7945c2770b0.png)
![Bad: the board outline cuts through the pins of the USB plug](https://cdn.hackclub.com/01a294f2-b611-71f2-8774-174712328195/d746092d-cd29-41b9-9dc7-de4a335959eb.png)



I made my trace look like this, but yours can look different! Just make sure that it's a closed shape and has enough padding around the edges that we don't trim of anything important. Sometimes the cutting machine will be a little off, so it's good to have a little extra space on the sides.

Also, don't forget to even out your corners!

![A corner of the outline with an even, slanted edge](https://cdn.hackclub.com/01a28ff2-dbcc-7ecf-8f99-112d9f7321a1/0ezgif.com-video-to-gif_2_.gif)

Now that we have the borders cut out, let's see the results! Click "View > 3D View" in the top toolbar.

![EasyEDA's View menu with 3D View selected](https://cdn.hackclub.com/01a28ff2-de15-7a3d-8813-bc8c6a93429c/0screenshot_2023-08-11_at_14.10.51.png)

![The finished USB hub in 3D](https://cdn.hackclub.com/01a28ff2-e018-77ac-be18-01b0e23ce966/1screenshot_2023-08-11_at_14.11.06.png)

Done! That's it. You don't have to go home, but you can't stay here.
