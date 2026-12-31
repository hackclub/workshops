---
title: "Design an RP2040 devboard"
description: "Design your own RP2040 devboard, from the schematic to the finished PCB."
type: guide
authors:
  - { name: "Kai Pereira" }
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/devboard/guide.md"
license: none
ysws: forge
topics: ["PCB", "Hardware"]
category: "Boards to build"
tags: ["rp2040"]
difficulty: intermediate
time: "8 hours"
imported: true
last_checked: 2026-12-18
changed: improved
---

Made by @Kai Pereira


Today, we're going to be designing our own dev board, using one of the most popular and beginner friendly SoC's, the RP2040. This guide doesn't serve as just a tutorial, but also as an opportunity to learn what everything on the PCB fundamentally does, and what every single component on your PCB is actually for!

This tutorial is brought to you by [KaiPereira™](https://github.com/KaiPereira). All the source files for this tutorial can be [found here](https://github.com/KaiPereira/build-a-devboard), so if you need any help, feel free to resort to the repository, and give it a star if you want to see more like it :D

![3D render of a finished green RP2040 devboard](https://cdn.hackclub.com/01a2b494-b0bd-7485-8c14-ee7180f45a29/4aa981745bdc07db1128bace017adfc69241c2ee_render.webp)

Now let's start off with the basic question, what's an SoC! An SoC or system on chip, basically has all the basic components like SRAM, processors, USB controllers, and other peripherals you'll break out onto your board. The RP2040 is a good SoC to start with, because the datasheets are simple, it's low-cost, has good on-chip memory and is really flexible with plenty of IO's.

Now let's get right into it, we'll be using KiCad for this tutorial, and I would suggest completing the [hackpad tutorial](/guides/hackpad/) and maybe a keyboard before trying to make your own devboard, not because you won't be able to make it, but you'll understand how it works a bit better.

So create a new KiCad project by going:
`File -> new project, and choosing your name/folder for the project`

After that, double click your schematic to start working on your PCB. PCBs essentially have 2 main parts, the schematic, and the actual PCB.

The schematic is basically a wiring diagram, that shows how everything will connect, but isn't like exactly where the components are placed or how thick your traces are, it's solely to show how everything is wired, not where.

*This is how our schematic will look when the tutorial is done*

![The finished devboard schematic in KiCad](https://cdn.hackclub.com/01a2b494-b97d-7e66-818a-69e013d47ba3/974d59efb5d3c2ff7823f00115ae539b8b26d5d3_Pasted_image_20250930162101.webp)

The PCB editor is where you'll place down all your components and route everything for when you get it actually manufactured.

![The finished devboard layout in KiCad's PCB editor](https://cdn.hackclub.com/01a2b494-c322-7870-87cf-4ff48651e074/9972ee2ac43ec9f9a984e2b0729b7783fc4b5ab7_Pasted_image_20250930162139.webp)

## Starting the schematic

So enter in your schematic, and then tap "a", this will open up the symbol library, which is the place where you can find component blocks that you'll wire together to form the schematic for your project. Search for the RP2040, and just place it down in the center of your schematic.

![KiCad's Choose Symbol window with the RP2040 selected](https://cdn.hackclub.com/01a2b494-cbf8-763c-b94c-da318ff3002a/9d8c2564cfe263eda024a691b6df86eb6864fe15_Pasted_image_20250925070320.webp)
![The RP2040 symbol in the middle of an empty schematic](https://cdn.hackclub.com/01a2b494-d81a-7002-b348-c9a1dcebc66f/12eac90a30da318848545853bd66d466da3c0137_Pasted_image_20250925070335.webp)
You'll notice the symbol and actual component are 2 different things if you look at the first screenshot. The symbol just tells you all the pins on the component, and how they'll be wired to what. The actual component has the physical pads where traces will actually connect to on your PCB!

Our entire schematic will consist of 5 main elements: power, flash storage, the crystal oscillator, I/O (input/outputs), and your SoC, the RP2040! [Raspberry Pi's hardware design guide](https://datasheets.raspberrypi.com/rp2040/hardware-design-with-rp2040.pdf) explains how all of this will pretty much be wired, and I'm kind of just here to explain exactly how it all works too.

So first let's talk about power and some schematic good practices!

![The reference RP2040 schematic from Raspberry Pi's hardware design guide](https://cdn.hackclub.com/01a2b494-e2e5-7fd2-80ee-57ee6c8cb8d8/29dfef205c7dd4b3665adcf486a31f48971f62f0_Pasted_image_20250925071047.webp)

You'll notice that the RP2040 has capacitors, these are called decoupling capacitors. These capacitors are used for 2 main things, filtering out power supply noise and giving a local power supply if components need it at short notice. You can think of it like a stream of water, without the capacitors it can be jittery and unpredictable, but with the capacitors, the stream smooths out, making your PCB function more reliable.

You usually want to put one 0.1uF (or 100nF, the F stands for Farads) decoupling capacitor per power pin, but it's fine to deviate a bit from that, but that's the most optimal way of doing it and what we're going to do.

We're also going to put a 1uF decoupling capacitor on each power line. You'll notice that the RP2040 has a +1V1 (1.1V) and a +3V3 (3.3V) line, we want to put a 1uF decoupling capacitor per line, to act as a larger reservoir and to smoothen out *larger* ripples that could occur. With the RP2040, these 1uF capacitors are mostly to help provide a stable 1.1V supply. With this combination, we'll filter out nearly all the noise and have a smooth functioning PCB.

So go back into your schematic and then tap on the "Draw Wires" icon to connect the VREG_VOUT and DVDD, and then separately connect the IO_VDD, USB_VDD, ADC_AVDD and VREG_IN, because these pins have different voltages.

**Now before we go further, remember that all power labels face UPWARDS, and all ground labels face DOWNWARDS, this isn't necessary for the schematic to work, but it's good schematic practices that you should always follow**

![The RP2040's power pins joined into two groups with wires](https://cdn.hackclub.com/01a2b494-ed13-7268-8099-3af7aeab3985/89c2ad7d29e779582b7c86802e17e587539271c9_Pasted_image_20250925072335.webp)

Then tap "p" to open up the POWER symbol library (you can also tap a, but searching in p will be faster because there's less symbols), and search for "1V1" and "3V3" and place the 1.1V on the VREG_VOUT and DVDD, and 3.3V on the IOVDD and those other pins.

![The RP2040 with a +1V1 label and a +3V3 label on its power pins](https://cdn.hackclub.com/01a2b494-f734-7328-87eb-0ca811674025/d9647df2715c00074e43d3fdec6c93178f81a6c2_Pasted_image_20250925072502.webp)

**Now schematic good practices is to always put at least a small wire between symbols like this for clarity.** 

Now that we have our power symbols in, we're going to add the decoupling. You could technically wire them like the screenshot I showed before, but I prefer to separate them because you use less wire which I find looks cleaner, but it's up to personal preference, and readability.

You'll also notice that the symbol contains less pins than the symbol the RP2040 datasheet has, this is because symbols in KiCad tend to not repeat the same pins, so they just merge like all the same VDD pins into one.

But using the RP2040 datasheet as reference, we know that there are eight 3.3V supply pins that each need their own capacitor (six IOVDD pins, plus USB_VDD and ADC_AVDD), so that's eight 0.1uF capacitors, and one 1uF cap for the VREG_IN pin and the line as a whole, to smooth out the larger ripples. So let's just place all those in!

Again type "a" and search for "c" (the shorthand for capacitor). Make sure to double tap the capacitors to add a value, and make eight of them 0.1uF, and one of them 1uF.

![A row of capacitors on the 3.3V line, with the value of one being edited](https://cdn.hackclub.com/01a2b495-020f-7174-87dc-edb36fcb111f/2009d7d514b07a2fb777dd999a696c20c0f97fe6_Pasted_image_20250925102628.webp)

These are the decoupling capacitors for the 3.3V line, now we need to do the caps for the 1.1V line. There are 2 DVDD pins, so two 0.1uF caps, and we need one for the line too, so a 1uF cap aswell:

![Two groups of decoupling capacitors, for the 1.1V line and the 3.3V line](https://cdn.hackclub.com/01a2b495-0bde-7c66-8839-4c084540dc25/797d137221a655fc531580d26af05ca611ade4fe_Pasted_image_20250925103109.webp)

Now we have all of our power decoupling. We also need to connect GND to the SoC, this is pretty self-explanatory, but it allows power to actually flow properly in our PCB.

![The RP2040 with its capacitors and a ground symbol](https://cdn.hackclub.com/01a2b495-1701-7a69-becd-e8b47c9f15c3/08f2c653f2524aaab7ecf7832f7704338369ef64_Pasted_image_20250925103224.webp)

## Working on USB-C

We have our power decoupling, but we don't actually have a power source yet or a way to program our devboard yet, so let's do that now. I'm going to be using USB-C because it's standard and fast!

So tap "a", type in whatever receptacle you want, and add it in. Make sure you pick "receptacle" and not plug because a plug would plug into your laptop instead of having a cable plug into it.

![KiCad's Choose Symbol window with a USB-C receptacle selected](https://cdn.hackclub.com/01a2b495-2324-756c-980c-0a70677471eb/75dcd7a988dbbb9ec2cc577bf96eb404c280ad57_Pasted_image_20250925103733.webp)

Now let's explain each of these pins:
- SHIELD/GND will both go to ground, shield is conductive material wrapped around the data pins on the receptacle, and this just improves EMI by grounding it.
- D+/D- are the data pins, these transfer data to/from the USB-C receptacle. Connect the two D+ contacts to each other and the two D− contacts to each other. Keep D+ separate from D−.
- CC1 and CC2 are how the charger or computer on the other end of the cable notices that a device is plugged in, so that it switches 5V on. The USB-C standard says a device pulls each of them down (connects them to GND) through its own 5.1K resistor.
- VBUS is the 5V input, this will need to be stepped down to 3.3V to power our MCU (microcontroller)

Now that we know what everything does, let's wire it up. Shield/GND go to GND:

![The USB-C receptacle with its shield and GND pins connected to ground](https://cdn.hackclub.com/01a2b495-30b7-7024-a323-92c46addff3a/6931d064fd06585fac7bc6c9dd4b2d37e6dc91e6_Pasted_image_20250925105339.webp)

D+ and D- are attached to their relative pair, and then will go into the MCU, but for now, we'll just have a global label going out of them. Global labels are basically like little teleporters, that allow you to say that two points are wired together, without manually putting a wire between them.

Technically global labels are meant to be used between different schematic sheets and net labels would be the correct thing to use here, but I find global labels are cleaner if you only have one schematic for your PCB.

To do this, tap global label in the right hand toolbar, type in the name for your label (USB_D+ and USB_D-), and add them to the pins:

![Adding the global labels USB_D- and USB_D+ to the USB-C receptacle](https://cdn.hackclub.com/01a2b495-3d1c-799c-a1f2-9c01bd690ce7/f43a2d60222245cec9bc291cdce947b44ed6b704_Pasted_image_20250925164006.webp)
Give CC1 and CC2 a separate 5.1 kΩ resistor each to GND. Open up the symbol library, and then type "r" the shorthand for resistors, and then place it down and edit the value to be 5.1K:

![Two 5.1K resistors between the CC pins and ground](https://cdn.hackclub.com/01a2b495-4660-74a2-83fd-550eb735b0ba/e5e697f79c48d57a0b24b3b5bf9883d6f3a79250_Pasted_image_20250925163923.webp)

**Remember to follow proper schematic good practices, and to have clearly visible values, and labels for your components**. Feel free to edit the text of stuff to make your schematic cleaner, just don't make stuff *too* small.

Now we just need to wire in the input voltage, but the thing is, the voltage of USB-C is 5V, while the voltage that the RP2040 uses as input, needs to be 3.3V so you don't cook it. To achieve this, we'll use what's called an LDO, or a Low-Dropout Regulator to take the voltage down.

I started with an NCP1117, but the finished board uses the smaller [MCP1700](https://www.microchip.com/en-us/product/MCP1700). Start with the **MCP1700x-330xxTT** symbol for the 3.3 V SOT-23 version so you only need to wire it once. Connect VIN to VBUS, VOUT to +3V3 and GND to ground. This is a USB-powered design. Don't feed another supply into the VBUS header.

Place a ceramic capacitor from VIN to GND and another from VOUT to GND, close to the regulator. Follow the MCP1700 datasheet for capacitance after voltage derating. Use at least 1 µF effective capacitance at the output. Keep the total directly on USB VBUS within 10 µF. Check the current and heat budget before adding peripherals. The regulator's 250 mA rating includes the board's own load.

![The USB-C circuit with the smaller MCP1700 regulator](https://cdn.hackclub.com/01a2b496-c77c-7480-9515-df4595db4e8d/1bd8fa38aa09636e094b3d12e1419bac5de8de6e_Pasted_image_20250929111310.webp)

Now to finish off the USB-C wiring, we need to make sure the MCU receives the data lines. It's standard to have these going through 27 ohm resistors into the MCU to prevent distortions of the signals at high speeds, these are called *termination resistors*.

So wire the USB D+ and D- pairs into the MCU USB_DP and USB_DM (the P is for + and the M is for -) through 27 ohm resistors:

![27 ohm resistors between the USB data labels and the RP2040's USB pins](https://cdn.hackclub.com/01a2b495-6f85-77a1-94ed-ad1aee44297d/8af56e5431d4503ac2081b09638c557d76da18fc_Pasted_image_20250925164239.webp)

Now USB D+ and D- are actually what's called "bidirectional", this means that they work both ways. You don't actually need to specify this, but good schematic practices is to make sure your global labels reflect that. Currently they're just set as "inputs" because the triangle is facing inwards, so double click on all the D+ and D- labels and set them to bidirectional:

![The USB data labels set to bidirectional on both sides](https://cdn.hackclub.com/01a2b495-797e-7792-ba0f-a55bed0cf2c3/bd5b0fa1ee4858f1338b05376509e3601dda1498_Pasted_image_20250926064330.webp)

## The crystal oscillator

Now to make our USB and other peripherals actually work properly, we need to have what's called a crystal oscillator. This is a little piezoelectric quartz crystal that vibrates very precisely, and then it's amplified and fed into the MCU to act as a clock signal that controls the digital peripherals.

For example, you definitely want a crystal oscillator if you're using USB-C, because the data needs to come in at specific times, so it makes sure no data is incorrectly received. Because the clock is such a precise component, you want to wire it really carefully. That means it should be as close to the MCU as possible on the PCB (schematic doesn't matter, it's just a reference), and the load capacitors need to match the crystal.

First add the global labels to the MCU XIN and XOUT, just called their relative name. The names are from the RP2040's point of view. XIN is the input: it's where the RP2040 reads the crystal's signal. XOUT is the output: the RP2040 drives the crystal through it to keep it vibrating:

![XIN and XOUT labels on the RP2040's crystal pins](https://cdn.hackclub.com/01a2b495-8531-72bc-8b2e-c6627d4882ce/c297dcea868cf65750d889eafabb2d36091b7d72_Pasted_image_20250926064501.webp)

If you want the label shapes to match, set XIN to input and XOUT to output (in the pictures they are the other way round). This doesn't change anything electrically, it's only for whoever is reading it!

I'll use Raspberry Pi's reference circuit for the 12 MHz **ABM8-272-T3** crystal. Its load capacitance is 10 pF. Use the four-pad crystal symbol with terminals 1 and 3 for the active pins and 2 and 4 for ground.

![Crystal symbol](https://cdn.hackclub.com/01a2b495-8fa0-7443-b81c-94f081ba0b2c/15c2e7d28c599697a0524d9ebb3b053540ddeec1_image.webp)

![The symbol of a 12 MHz crystal with four pins](https://cdn.hackclub.com/01a2b495-98ed-79f9-935f-40bc2b785e78/1bd342474c73912b631ad764fc710f442f8ed0d8_Pasted_image_20250926063705.webp)

Connect XIN directly to one active pin. Connect XOUT through a 1 kΩ damping resistor to the other. Add one 15 pF capacitor from **each crystal terminal to ground**, on the crystal side of the resistor. Ground pins 2 and 4.

![The crystal circuit with two load capacitors and a 1K resistor on XOUT](https://cdn.hackclub.com/01a2b495-a242-744f-a548-611b587e0385/137504cf788372f091d4dfbbc41a1fd7e6ba4fc2_Pasted_image_20250926064920.webp)

Remember all your schematic good practices and make sure everything looks clean.

We haven't actually seen these types of caps yet. These are called external load capacitors, and each one connects a crystal pin to ground (not in series with the signal). A crystal is made to run at its exact frequency only when it sees a certain capacitance, called its load capacitance, and these two caps provide it.

## Flash storage

Now lot's of SoC's include flash storage, but the RP2040 actually doesn't, so we need to add on our own flash storage! You can think of flash storage as like a faster version of an HDD, with less power consumption, more reliability but is usually a bit more expensive.

Here I'm using the 2 MB **W25Q16JVUXIQ** flash in the final layout. The early pictures show a larger W25Q128JVS. Check the package and pinout for the 2 MB part before making a PCB.

Now before we actually add it to our schematic, let's talk about what SPI is. If you continue to build PCB's, you'll see this communication interface very often, it's basically just a standardized way of transferring data. The signal comes out of the master, and then goes into slave devices. The master is our MCU in this case, and the slave, is our flash memory.

![SPI wiring: one master shares MOSI, MISO and SCLK with three slaves, and each slave has its own select line](https://cdn.hackclub.com/01a2b495-abec-7e8d-8234-863b80d5acd1/a18e8da8d430c8c1ac5548a38eda33b907b1f85d_Pasted_image_20250926085431.webp)
It has 4 major pins you need to understand:
- MOSI - Master output, slave input
- MISO - Master input, slave output
- SCLK - Clock signal (remember that oscillator we added to our board, this will basically do that for other devices)
- SS/CS - Slave select, lets you choose what device you're communicating with

So you usually need to have all 4 of those, and then you can add SS pins as you wish if you want to communicate with more and more devices.

**But we're actually using quad SPI in this case.** 

![Quad SPI wiring between a controller and flash memory, with four data lines](https://cdn.hackclub.com/01a2b495-b494-7801-b850-5e1f6103c653/fcaa7b6ec0bbf12ef977b915e32e6d786e1d5f6a_Pasted_image_20250926090037.webp)

Quad SPI uses the same CLK and CS pin, but has 4 IO pins, so it can transfer data, 4x as fast as SPI, which is ideal for flash memory, but it does take up more pins, so that's why it's not always used. 

Now the flash chip can't go on any GPIO. The RP2040 has a hardware controller, which you can imagine as a little block on the SoC with one specific job, just for the boot flash. It has its own pins, the ones starting with QSPI_, and it's separate from the two general-purpose SPI controllers you might use for sensors later.

So add a global label to the QSPI pins with their relative name, IO's are bidirectional, and CLK and CS/SS are inputs to the slave (the flash memory) or outputs from the MCU.

![QSPI labels on the RP2040's flash pins](https://cdn.hackclub.com/01a2b495-bf60-7f38-97cc-def0e8fe2c5c/355b1d38defa497df4e25365f1c52e331e8ee111_Pasted_image_20250926091004.webp)

Add the flash symbol, matching its IO0–IO3 pins to QSPI_SD0–QSPI_SD3, CLK to QSPI_SCLK and CS to QSPI_SS. Connect VCC to 3.3 V and GND to ground. Check the pin numbers against the Winbond package drawing.

![The W25Q128JVS flash chip with its QSPI labels, 3.3V and ground](https://cdn.hackclub.com/01a2b495-c9bd-7459-a8f5-11db87617fe0/946e327232f1a636b4a0e1d5785ca2f7663679d8_Pasted_image_20250926091609.webp)

Next, we need to add our 100nF/0.1uF decoupling capacitor to our VCC line to filter high-frequency noise. And then, we're going to add a button to the CS line, so that we can enter what's called BOOTSEL mode.

Based off of the RP2040 datasheet, if the QSPI SS pin sees a 0 or GND when it's booting up, it'll go into BOOTSEL, where it will appear as a USB device on our computer so that we can copy code onto it to set it up.

![The flash chip with a BOOTSEL button, a resistor and a capacitor](https://cdn.hackclub.com/01a2b495-d371-7456-a549-aeeff56c59c0/a80021d9320c4cdfe873106e22c7cb54887e958b_Pasted_image_20250926093017.webp)

Now there's 2 resistors you're probably wondering about here, the pullup to 3.3V, and the one in series with the button.

The pullup to 3.3V is important, because usually the QSPI pin will show up as 3.3V to the flash memory, but during bootup, you can't guarantee that it will, because the pin isn't active, so you might have some weird thing that happens with your board. The 10K resistor is just standard that the RP2040 datasheet wants us to use (and is also pretty commonly used to filter noise and stuff).

The 1K resistor in series limits the amount of current that can flow in this part of the circuit to prevent damage to the CS pin.

And just like that, we have our button and decoupling in, and our flash memory is completed!

## Breaking out I/O Headers

Now we have all the components for our board to actually work, so we just need to breakout all the GPIO's on the RP2040, onto header pins so that we can use them in our circuit and whatnot!

But before we do this, let's just make sure we attach TESTEN to GND on the RP2040, this pin is just meant for factories to make sure that the RP2040 SoC actually works before sending them out.

Next, we'll label all the other pins we haven't broken out (all the GPIO's, SWCLK and SWD), with their relative name on the RP2040. These are all bidirectional pins except SWCLK, which is the clock that a debugger sends into the RP2040, so it's an input:

![The RP2040 with labels on all of its GPIO pins](https://cdn.hackclub.com/01a2b495-dffd-7dc3-b68f-07b9c3c749bb/71a88d61fcf3c2dbcbb831a11f9c9d0ce054ad08_Pasted_image_20250928011101.webp)

*I actually labelled mine the wrong direction for the rest of this tutorial, but it's purely cosmetic and won't actually impact my PCB, this is how it should actually look:*

![SWCLK and SWD labels that point the correct way](https://cdn.hackclub.com/01a2b495-e963-795b-9604-50202bfdac02/613ca7ae854ce6c432252887eaee5615680089f8_Pasted_image_20251001072358.webp)

Next, we're going to add the actual header pin symbols into our schematic. You can technically do this however you want, but I'm going to adhere to the raspberry Pi Pico pinout:

![The pinout of the Raspberry Pi Pico](https://cdn.hackclub.com/01a2b495-f3c1-7ecb-aab7-672a76bd41b9/a034b480bc7610bd858bad26a734ee0b6b408f19_Pasted_image_20250928145822.webp)

So add in two 1x20 header pin symbols, and one 1x3 header pin symbol, I just used generic symbols, but you could use pin header symbols if you want, it's just up to preference:

![Two 1x20 pin headers and one 1x3 header in the schematic](https://cdn.hackclub.com/01a2b495-ff5f-7a1d-b159-07d5e1d582ec/4c31fba52bd8edb624d3794f917660b501c3cfc8_Pasted_image_20250928150705.webp)

Usually you don't want to make your symbol layout look exactly like your PCB, but I think it makes it more obvious so that we don't mess up our pinout!

Next, we'll just add in all the pins, and we'll just leave out the ones we don't know yet like VSYS, 3V3_EN and ADC_VREF, I'll explain those after:

![The headers with labels for the GPIO, power and ground pins](https://cdn.hackclub.com/01a2b496-0a81-7047-8a67-d9f7d9282406/7a2f27dfde301b8a6f192a724f4047bd477fd297_Pasted_image_20250928205318.webp)

Now the Pi Pico can actually be powered by a battery, but we're not implementing a battery (if you want to, check out the Pi Pico datasheet), so there's a diode on the VBUS power line, so they have a VSYS line after the diode and a VBUS line before it, but because we don't need a diode, we don't need VSYS.

This also means we don't need 3V3_EN, and then ADC_VREF is kind of just another thing to give a reference voltage to ADC, but it isn't really necessary, and we're just making a simple devboard so we won't use it.

Because we have these free pins, and also some GPIO's still left, let's just fill these pins with some GPIO's. I'm going to move the ADC pins up, and then fill the other pins with GPIO's. I also want to use GPIO29 which is an ADC pin and replace GPIO25 with that so we get the added ADC pin. This changes the pinout. Label the new pins clearly and check them before connecting any Pico accessory.

![The finished headers with every pin labelled](https://cdn.hackclub.com/01a2b496-15cb-73b1-950b-35a7e1cc72ba/1bc3da4d9869b5294514f97f313c810643a7d4e8_Pasted_image_20250928210525.webp)

Because of this, you'll want to just no-connect GPIO25 on the MCU, just to tell KiCad and others that we're not using that pin:

![A no-connect mark on GPIO25 of the RP2040](https://cdn.hackclub.com/01a2b496-2067-70e3-8562-027b8be86c10/65d9f27b0168c91dd5c840089293b678d6e919b1_Pasted_image_20250928210731.webp)

If you want to add battery support, you can do so yourself, but I'm keeping to a minimum framework. And just like that, we have all of our header pins in!
## Finishing up the schematic

Now that we have our I/O headers in, we're actually finished with all the symbols in our schematic, this is how your schematic should look:

![The full schematic before it is organised](https://cdn.hackclub.com/01a2b496-2c58-7447-96fa-edbf7780b26f/24383f4bbae0556615dd090dff2b8c47b50b92d6_Pasted_image_20250928210917.webp)

Now to organize our schematic, even more, let's separate our design into different blocks using the text boxes in the schematic editor. When doing this, you usually want to place your component blocks by flow of your PCB. So if you can imagine, power flows in through the USB, so we'll put that in the corner, the MCU should be center because it's the fundamental of the PCB, and then the other stuff can just be organized around:

![The schematic organised into boxes: USB-C and power, headers, flash memory and crystal](https://cdn.hackclub.com/01a2b496-38ed-7d38-934f-1e8ccbc6940e/3ab7f228e18ad1dc09a0de16344e7ea4750ce994_Pasted_image_20250928211031.webp)

You don't have to do this, but I feel like it keeps everything nice and clean!

Next, run ERC to just make sure you don't have any unconnected or weird stuff happening in your schematic. The one error you might get is **Input Power pin not driven by any Output Power pins**. Power for VBUS and GND comes in through the USB connector, which KiCad doesn't see as a power source. To fix it, tap "p", search for `PWR_FLAG`, and connect one to VBUS and one to GND. The flag tells KiCad that these nets really are powered. If the error points at a different net, check that net's wiring instead.

![KiCad's Electrical Rules Checker with a few warnings](https://cdn.hackclub.com/01a2b496-436f-7600-adb8-5715c9f3d7e8/8776aac54d592bb7b4fb8beb645943b3459d1aa0_Pasted_image_20250928211106.webp)

## Footprint time!

Now that we've finished our schematic, we need to start working on the actual PCB. The first thing you need to do for the actual PCB, is to add in all the footprints for your components.

A footprint on a PCB basically just defines its pads, outline, etc, that your component needs in order to be solderable on a PCB. So just tap on the **assign footprints** tab in the top toolbar to open up the footprints tab:

![KiCad's Assign Footprints window](https://cdn.hackclub.com/01a2b496-4e76-7c53-aa74-39582bb4f324/15cc3a3c3d300595c837b9d115f1332af4cdb803_Pasted_image_20250928211235.webp)

Now before we add in our footprints, let's talk about standard imperial sizes of SMD components, and SMD vs THT components.

So if you don't know, there's SMD components, which are surface mount, which means that the components are attached to the surface of the PCB like caps, and then there's THT components, which are soldered *through* the board, these are things like the headers.

0402, 0603 and 0805 refer to the physical size of the parts here. I used 0402 for many small capacitors and resistors, and 0603 for larger capacitors. Check actual capacitance at the working voltage, voltage rating and resistor power rating as well as package size before you choose a part.

![Capacitors and resistors with their 0402 and 0603 footprints assigned](https://cdn.hackclub.com/01a2b496-581c-7ca5-a398-27fa7f748f7f/50c7f4e8cd0de5b03f552830cf6bd48c4e814600_Pasted_image_20250928211327.webp)

Now these other components need to usually be found on LCSC and then you go into the datasheet to find the footprint, and then add it in, but I'm decently experienced and know what footprints to use already, so you can just copy what ones I'm using or [find your own](https://jlcpcb.com/parts) if you want and add them in:

![The Assign Footprints window with a footprint for every part](https://cdn.hackclub.com/01a2b496-61fa-7b3a-9a19-be2b94ea0534/84cca8295aaed87a35fcf2bbaa81cbc88c50760f_Pasted_image_20250928211526.webp)

Here's how I'd choose the other parts.

- **USB-C**. For the [TYPE-C-31-M-12](https://jlcpcb.com/partdetail/Korean_HropartsElec-TYPE_C_31_M12/C165948), check the connector footprint against the pin and locating-hole drawing.
- **Headers**. Use two `PinHeader_1x20_P2.54mm_Vertical` footprints and a matching 1×3 for debug.
- **BOOTSEL**. Check the internal contact pairs and land pattern of the normally open pushbutton. If the [switch you select](https://jlcpcb.com/partdetail/XUNPU-TS_1088AR02016/C720477) doesn't match an installed footprint, import or draw it before routing.
- **Crystal**. Check the pin numbering and dimensions against the ABM8-272-T3 drawing. Keep the two 15 pF load capacitors with that reference design. Some later screenshots show a different crystal and 33 pF parts. Don't mix the two designs.

For another crystal, estimate `CL ≈ (C1 × C2) / (C1 + C2) + Cstray`. For two equal 15 pF capacitors the first term is 7.5 pF, plus the capacitance of the pins and board. Check the crystal's ESR, drive limit and startup requirements as well.

And just like that, our schematic and footprint selection is finished, so we can actually get to the real fun stuff.. the PCB!

## Let's design a PCB

Now that all that stuffs done, tap the switch to PCB editor button on the far right of the top toolbar!

This will bring you into a new editor you haven't seen yet, this is where we'll actually place down the components on our PCB, and route everything.

So in the top toolbar, tap the **update PCB from schematic or F8**, and then tap the **update PCB** button that shows up, to bring in all the components into your PCB, and just put them all in the top left corner of your PCB:

![All the parts dropped into the PCB editor in a pile](https://cdn.hackclub.com/01a2b496-757c-7372-b347-9f2de1fa8b38/92d30bd3ef15e83368a7e652245405381f8127c9_Pasted_image_20250928211730.webp)

Review warnings, especially any pins missing matching pads. Fix mismatches in the schematic or footprint before updating again.

Now you'll see our actual components on the PCB, our USB-C, the RP2040, the button, crystal, LDO, flash, headers and our caps/resistors!

## PCB Layout

Now before we actually lay out all of our components, we need to define our PCB outline, holes, etc. So using the datasheet as a reference, we'll place down everything accordingly. Start with the board outline, and then do holes and stuff.

![The sizes of the Raspberry Pi Pico in millimetres: 21 by 51](https://cdn.hackclub.com/01a2b496-80b7-725e-be6c-569ec4bcb076/16fc00dc4a73429ae5cd5188f473b027a2d0e6a5_Pasted_image_20250928214035.webp)

To add in a board outline, **tap on the Edge.Cuts layer** and then tap on **Draw Rectangles**, and then just put whatever size rectangle you want. After that, we'll add in the proper size from the datasheet, which is 21x51mm, so tap on the rectangle, then tap **"e"** and use the **By Center and Size** tab to do this:

![A board outline rectangle with its size set to 21 by 51 mm](https://cdn.hackclub.com/01a2b496-8ac9-71ab-9f32-293a5ab533e3/30208464a7005cbb13413fb735230f139ac2c36f_Pasted_image_20250928214259.webp)

Next, we'll align the header pins onto our PCB by using the position tool. So right click on one of the header pins, go **Positioning Tools -> Position Relative To**, and then go **Select Point** and tap one of the top corners of the board outline. And then using the datasheet, align the X to **1.61/-1.61** based off of the side, and the Y to **1.37**:

![The two long pin headers lined up inside the board outline](https://cdn.hackclub.com/01a2b496-9478-7624-9a0b-3c6febed4f13/4ae12c2451eabae6612d85bc5e1f471d73705991_Pasted_image_20250928225148.webp)

(I actually misaligned my header pins in this screenshot which I fix later, but just put J2 as the first header, and J3 as the second one, so it's easier to route)

Next, we need to put our bottom header in, these are aligned to Y **-1.61** and the X should be centered so **7.96** (10.5 is the center, minus 2.54 the pin spacing), and use the bottom left/right as reference (make sure it's flipped horizontally when aligning):

![The 1x3 header placed between the two long headers](https://cdn.hackclub.com/01a2b496-9df8-7ac9-b20b-15717ed771a9/675a55bc1c8cc01680af42b909f70c1aea22e379_Pasted_image_20250928225551.webp)

Next, I'm going to put in the RP2040 dead center, but with the Y slightly farther down, because there's more components above the Pico than below, so I want a bit more space for signals, I'm going to put it down an extra 4mm, but you can do how much you want. 

![The RP2040 in the middle of the board, a little below the centre](https://cdn.hackclub.com/01a2b496-a8f1-70c7-92e8-4355e39133ae/f985dc399cba043f427bb13316bf9062fda0293b_Pasted_image_20250928230231.webp)

Then, I'm going to center the USB-C, down a bit to the top of the devboard:

![The USB-C port centred at the top edge of the board](https://cdn.hackclub.com/01a2b496-b327-7a86-94e1-570fa6905a9a/701d0a163e87b369817ef03166f4d6eb17f6b300_Pasted_image_20250928230453.webp)

The early screenshot has a different LDO and flash package. With the MCP1700 and W25Q16JVUXIQ, you'll have a bit more room. For the flash, check `Package_SON:Winbond_USON-8-1EP_3x2mm_P0.5mm_EP0.2x1.6mm` against the exact USON drawing, including the exposed pad. Use a project symbol that accounts for the exposed pad according to the package datasheet. Never assume a different package with the same memory size will fit.

Now your footprints should be much better:

![The smaller regulator and flash memory footprints next to the board](https://cdn.hackclub.com/01a2b496-dad8-7406-9a67-9aa42066db8c/c4bc7757f0d9b66aab8c48e56962e2eab72a6dcb_Pasted_image_20250929112732.webp)

Anyways next, we're going to organize our parts onto the PCB (I also fixed my header pins and MCU orientation in this step). The LDO is going to go really close to the USB-C VBUS, and the flash storage will go close to the RP2040's QSPI pins:

![The regulator near the USB-C port and the flash memory near the RP2040](https://cdn.hackclub.com/01a2b496-e45e-7996-b1d4-d7f6d33a43cb/9e73763c55d47514887fac9adeb09280ebc12f31_Pasted_image_20250929113626.webp)

I use exact positioning when doing things like this, but you can just draw them on if you want, I just like everything to be nicely symmetrical.

Next, I'm going to put the crystal on. The crystal should be very close to the RP2040 XIN/XOUT pins because it's a very precise signal, and the load capacitors should be RIGHT next to the pins too. You can then just put the resistor right by the XOUT pin of the RP2040:

![The crystal, its capacitors and its resistor right below the RP2040](https://cdn.hackclub.com/01a2b496-ed84-7884-bffe-4ab35cbe313d/1a76dce6026e1ce8d1a8641616128ec262c886a7_Pasted_image_20250929114427.webp)

Now I'm going to put all the decoupling capacitors on my board. **Decoupling capacitors should be as close as possible to the pins they're decoupling**, the larger the cap is, the farther it can be, but try to keep them close to their pins.

Also feel free to mess with layout a bit during this step just so everything fits in efficiently! Try to use whatever capacitor you used in your schematic for organization purposes.

First I usually group all the caps that go together, and then I usually either start with the SoC caps, or components caps, I'm going to start with the components caps:

![Capacitors sorted into groups next to the board](https://cdn.hackclub.com/01a2b496-f77f-78b0-955b-360ab0a81393/9e3a5d9438a533f2f232f7b107f2138e1d88bcda_Pasted_image_20250929120135.webp)

**Remember, caps go by whatever they're decoupling**. Now all the RP2040 caps are grouped together, and this is because it's just a general rule to have one cap per VDD pin, and then the larger cap/bulk cap near the group of them:

![Capacitors placed around the RP2040](https://cdn.hackclub.com/01a2b497-00ee-7a43-bc39-7f8d8a3ac2dd/59465aec900072bdb0342845efdf17d128bc27a8_Pasted_image_20250929121131.webp)

This is the layout I decided on, some of my thought process for this layout was:
- Leave enough space to route the USB differential pair
- Be able to route QSPI without via's for fast signals
- Leave enough space by the crystal to be able to route those traces

And I'll still definitely actively update it while I route my traces, but this is a good starting point.

Now all that's left to add in, is our resistors, but I'm going to actually put these to the side, and start routing a couple things! This is because it's going to be easier to place components not in the way of where traces are going to go.

**Now before we start routing, remember a couple key things about routing:**
- Never have a trace at a 90 degree angle, these mess with your signals, and also sometimes get manufactured weirdly
- Think about what you're going to route next, so that you don't route where that trace needs to go
- Know what you're routing, things like decoupling caps need to have short, small traces, etc.
- Never put via's on pads, this makes it hard to solder them, and makes the component unstable
- Try to route front signals vertically, and back signals horizontally, this isn't a fixed rule, but just try to do it in most spots to have efficient routing

So, the first thing I'm going to route is my flash memory, I'm going to move the capacitors away temporarily while I do this and then add them back on later. So tap on the **route single track** in the right hand toolbar, and then route all the signals like so:

![The flash memory's traces routed to the RP2040](https://cdn.hackclub.com/01a2b497-0b3f-73d3-a646-8fcb796b0595/619ee1dd6bd13eb182f6b049e954ad4f773a3a7f_Pasted_image_20250929134312.webp)

I usually start my route from the RP2040, and then put it into the component just because I find it's easier. I always start with routing my higher speed signals, and then do the lower ones.

Next, I'm going to route the USB-C data lines. Now these lines are actually special on our PCB, these need to be routed as differential pairs, basically perfectly even traces, next to each other. This is because they're carrying high speed data, so the traces need to be the same length so that data arrives at the same time.

The termination resistors for these data lines also need to be right by the RP2040 pins to smooth the signals. These also need to be placed perfectly evenly apart, centered on the pins so it's easy to route our differential pairs:

![The two 27 ohm resistors placed evenly above the RP2040's USB pins](https://cdn.hackclub.com/01a2b497-1487-777d-8979-17c7dfe833e1/71ff928a17b9d49a152af42688375860466a4220_Pasted_image_20250929134841.webp)

At the USB-C connector, join the two D+ pads together, then separately join the two D− pads. Keep each stub short.

![The USB data pins joined together at the USB-C port](https://cdn.hackclub.com/01a2b497-1f51-7941-b02c-06f03de6300b/c072781be7fa3ec69b330b6e205fd07d5e0ba88e_Pasted_image_20250929163018.webp)

Then, **hold** the route tracks button, and go over to the symbol with 2 traces on it, or just tap 6. Then, go over to your USB-C, and tap on one of the D+/D- pins to start the trace, and route it down to your resistors. If the traces won't go into your resistors pads, that means that your resistors aren't evenly positioned, you can just use the relative positioning tool to fix this.

And then you can just route the resistors nets into the RP2040 nets (Make sure they're centered so the traces are the same length, you could technically do this as a differential pair if you change your schematic slightly, but it's fine if you just position properly):

![The pair of USB data traces from the USB-C port to the RP2040](https://cdn.hackclub.com/01a2b497-27da-7730-a6fa-cc00fd5c98a6/a2cf7d5075d41adaab56051f26b8a1c1c3ac4955_Pasted_image_20250929163304.webp)

Keep the USB pair close together over continuous ground. Avoid putting parts between the two traces.

Now we need to make sure all these traces are the same sizes, you can check the resistor traces by using the **Tune length of a single track** tool on the right toolbar, they should be the same length if you did it right:

![Checking the length of the traces between the resistors and the RP2040](https://cdn.hackclub.com/01a2b497-324a-774e-95be-612d0b557c9a/d995821e4de2f8ef962e26bc4a9c89e6f243842a_Pasted_image_20250929155154.webp)

And then, your USB-C lines, are probably not the same length, so we need to fix that. You can do that by going to **route -> Tune skew of a differential pair** in the top menu, and then selecting the trace with a negative skew, and just tapping it, and then tapping **ok**, and it should make it slightly longer:

![A small bend added to one USB trace so both are the same length](https://cdn.hackclub.com/01a2b497-3afe-7ba0-9496-a5e6effb5504/f0fa7097b092f8484d4c9155364ff0da4a22f22c_Pasted_image_20250929163336.webp)

Check the whole D+ path against the D− path. Keep the pair short and avoid adding unnecessary detours.

Now that we have our fast signals on the PCB, the other signals are fine to go through via's, so we can put in our decoupling caps now:

**Leave all of the grounds for last, I'll explain this soon**

![The RP2040 with its decoupling capacitors connected](https://cdn.hackclub.com/01a2b497-461c-7c43-b92a-d17d7bf5908b/309049a62fe01202303acf0f859c5c220968dcce_Pasted_image_20250929161759.webp)

Now my routing of course isn't perfect, but I did manage to get it pretty nice and tight. You'll notice some blue on the PCB, and that's me routing on the other layer. You can change layers by tapping the other layer on the right layers view, or by tapping V. But for SMD components, you'll need what's called a VIA in order to get to the other layer, which is essentially just a hole. Feel free to use the backside for routing if you don't have any space!

Anyways, next I'm going to route the crystal, the USB-C pulldowns, and button pull ups, and then I'm going to leave the button/button resistor for very last because there's no specific spot that needs to be:

![The resistors for USB-C and the button in place on the board](https://cdn.hackclub.com/01a2b497-5106-7ba7-aa3c-763cf1e65b4b/3a33e29e4605239e8085bc505d063d10b4a53a22_Pasted_image_20250929163631.webp)

Next, we're going to route power to our board, I'm distributing power to the main cluster of VDD pins, and then once I'm finished routing the other signals, I'm going to route it to the other pins, just so power is even about my board:

![A 3.3V trace that runs through a via to the other layer](https://cdn.hackclub.com/01a2b497-5b0f-72d4-a14a-9a4fb7bbacb1/9a3efac54551a5bed14ba26844def66335b7275a_Pasted_image_20250929164321.webp)

Now, wire every single header pin on the board, try to keep organized when doing this, and save via's/the other layer for last:

![Power routed to all the RP2040's 3.3V pins](https://cdn.hackclub.com/01a2b497-655d-79fd-bec9-73f2cc6a4a5d/76f692ec366485319f39f17e1bd5e833c2b7bee5_Pasted_image_20250929165330.webp)

![Every header pin routed to the RP2040](https://cdn.hackclub.com/01a2b497-6fa7-7d06-8b56-0457a5a025f7/538e1bc76335c0f9c7d10a64923f918bedfb408f_Pasted_image_20250929170407.webp)

And with a bit of finesse, all of our routing is pretty much done, we just have all of our ground signals left. Now you're probably wondering why we didn't route those. Well instead of using wires to do those, we can use what's called a ground fill.

This is basically like a giant pool of just ground on our PCB that connects all of our grounds together. We do this because it helps with signal integrity, and because there's always going to be a lot of ground signals on a PCB. It also helps with thermal regulation!

So on the right toolbar, tap **Draw Filled Zone**, and select both layers, with GND as the net, and select *Thermal reliefs* as the Pad connections. Basically, with a ground fill, soldering can become harder because the fill dissipates heat, so doing thermal reliefs puts like less ground area to the hole so it's easier to solder stuff on!

![The Copper Zone Properties window for a ground fill](https://cdn.hackclub.com/01a2b497-78bc-7d9a-9ff3-b246d8d92a56/a03d10a285f3274907732e330eeb172a00b8365a_Pasted_image_20250929171108.webp)

Then, select the entire PCB with your ground fill, and then tap B to fill it:

![The whole board covered by the ground fill](https://cdn.hackclub.com/01a2b497-8299-7893-9d9d-cc5b6f4c135b/cd7311ef7de348017b3fae0f3c4a9223ec824b91_Pasted_image_20250929171800.webp)

Now you'll notice that all your ground ratlines disappear. There might be a couple that are still there though, this is because the pads are isolated, so you might need to put a via from the pad onto the ground fill. You also might need to adjust like some of the header pins signals and such to make it work!

I'd also suggest adding via's to all the isolated islands of ground for signal integrity, but this is just good practice, and also putting extra near the SoC and stuff that gets hot like the LDO:

![The board with extra ground vias](https://cdn.hackclub.com/01a2b497-8c75-749a-93cb-4930b62b92d2/f2185f07a9e0c6148986b5790b9b40c0695db82c_Pasted_image_20250929172715.webp)

Next, we'll need to add in our button that we haven't put in yet. Just find a free spot on your PCB for it, I'm going to put mine near the flash memory though because it's got some space and it's a close connection:

![The BOOTSEL button placed near the flash memory](https://cdn.hackclub.com/01a2b497-9650-7f32-a6a5-828dff095360/276b302e9c4c80169e0427adbc07fd2a6a92da8a_Pasted_image_20250929203934.webp)

And then, if you just have any ratlines still on the PCB, just connect them up, and you'll be on the final step of designing our PCB:

![The board with every connection routed](https://cdn.hackclub.com/01a2b497-a209-7b1c-a100-de72fef964cb/94fd580f19a160c8a5898c66e91bdf3f0185866c_Pasted_image_20250929204855.webp)

Now you probably think, well, we're done the PCB, what else could there be, well there's actually a couple more things we need to do. The first thing is running DRC to make sure there's no problems with our PCB. So go to the top toolbar, and run DRC:

![The results of the design rules check](https://cdn.hackclub.com/01a2b497-ac1c-70fa-bd42-d2a29a186422/6052d3b06934c447ce3ff1bd1d69cc53047bbffe_Pasted_image_20250929205046.webp)

My PCB has 16 errors, yours might have more, but all of these need to be properly resolved. The first things I'm going to look at is my unconnected items. These just tell me what I forgot to route, so make sure that you get all those fixed first.

Most of these are problems with the ground pour, so I'm actually going to modify the ground fill to fix a lot of these errors, I'm changing the thermal relief gap and clearance to 0.3mm instead of 0.5mm which just makes it so the traces and pads can be closer to the fill:

![The copper zone settings with a clearance and thermal relief gap of 0.3mm](https://cdn.hackclub.com/01a2b497-b5fa-700c-83fa-3f0982a155af/b1ea1b36516363812c503dbace2c29813312cf00_Pasted_image_20250929205810.webp)

You'll probably also have a bunch of thermal relief errors. These require some finesse to fix, but essentially you just need to have like a thick enough ground on each component. And you can solve this by adding via's, traces, and a bunch of other stuff like editing the fill. So you'll need to research a bit and try different things to fix these. And not all of them are even too crucial, but I'd suggest fixing them all.

The rest of the DRC errors you'll have to figure out, but here's how mine looks with no errors left:

![The board with no design rule errors left](https://cdn.hackclub.com/01a2b497-c1af-78fe-bbef-d2133ca57838/d19270a80fed6d914d6df816363d9489a6890c3c_Pasted_image_20250929210949.webp)

## **Congrats on finishing your devboard 🥳**

Now you've finished making your actual PCB, if you want to get an idea of how it'll look when manufactured, you can tap the **3D Viewer** in the top toolbar:

![KiCad's 3D viewer with the finished board](https://cdn.hackclub.com/01a2b497-cbd3-75e2-acd1-10f6d22e3785/d9ac58587ad72132825ba539b4355cbaf6a81a6a_Pasted_image_20250929211118.webp)

The headers will be facing the other way and you can't see the USB-C because it doesn't have a 3D model, but this is how your PCB will look! Pretty cool huh, but you know what would make it even cooler... **Art!**

## Working on silkscreen

Now before we get all excited, let's polish up our PCB a little bit! We're going to do this by modifying what's called the silkscreen, this is all the white stuff you see on the PCB, it's purely decoration and used to show where components should go when soldering, and also to label stuff, and you can make art with it.

But before we get to make the art, let's move all the labels on our PCB to look nice and organized! Now the capacitors and stuff aren't too useful to us, so we can delete those silkscreen labels like "C#" or "R#", and just leave the important ones for the connectors, the Pi, etc.

I'd suggest hiding some layers to make it easier to see, so delete all the stuff we don't want, and organize the stuff we do want (You can also hide the fab layer for now, but there's no need to delete that stuff, it won't be on your PCB):

![Silkscreen labels that overlap around the parts](https://cdn.hackclub.com/01a2b497-d641-79a1-8bb5-6e4e9aa2faf2/0e1c923a2f8321299231726ad1f7525b550cb8df_Pasted_image_20250929211638.webp)

This is how mine looks when done:

![The silkscreen after tidying it up](https://cdn.hackclub.com/01a2b497-e0ec-72d7-957b-c67eda591bd6/2b025f66507f472fd66c6a2a979768e9d09fcefc_Pasted_image_20250929211919.webp)

Now, let's add our own art! Try out the KiCad image converter, and also add some text and stuff to your PCB. I personally like to add things like my website, github handle, favorite animals, anime, whatever you want really.

I personally use excalidraw to draw my art but you can do whatever:

![Art drawn on the board's silkscreen](https://cdn.hackclub.com/01a2b497-ea83-7359-b681-55a94f493e9b/714d1bc729338aa07df85589ce9689fc46019343_Pasted_image_20250929215517.webp)

![3D view of the front of the board with a cat drawing and a Hack Club flag](https://cdn.hackclub.com/01a2b497-f5fc-7c85-a06c-17499255622b/9b479ef151c41ec9d11d164d8a475c5f88a00e33_Pasted_image_20250929215558.webp)

![3D view of the back of the board with a turtle and the word TURTLE](https://cdn.hackclub.com/01a2b498-0034-7f21-98e7-7175a1484785/684fb097efcaaa4f66896f3fc380271182093a2e_Pasted_image_20250929215613.webp)

**And that's our PCB finished!** Run DRC one last time to make sure you have *no errors*, and then continue on to the final step, which is getting this thing manufactured!

## Fabrication time!

Save the PCB and open **File → Plot**. Choose Gerber and a new output folder. Include both copper layers, both masks, silkscreen and `Edge.Cuts`. Plot, generate the drill files with the same origin, and inspect the set in Gerber Viewer.

![KiCad's plot settings for the Gerber files](https://cdn.hackclub.com/01a2b498-09ca-7110-8a80-d4a8f4410b00/38addbb5853af0ca3e3ea6ffe39a753b54721092_Pasted_image_20250929220810.webp)

Zip the Gerbers and drill files. If you want the surface-mount parts assembled, generate a separate bill of materials (BOM) and component placement list (CPL). The [JLCPCB order guide](/guides/jlcpcb-order-settings/) walks through the export and upload.

Upload your Gerber ZIP on the [quote page](https://cart.jlcpcb.com/quote). Check that your outline and hole positions look right. Turn on **PCB Assembly** for the factory-assembled version. Otherwise, skip ahead to [hand soldering](#hand-soldering-your-devboard).

![JLCPCB's order page with the board uploaded](https://cdn.hackclub.com/01a2b498-386d-7c7d-a2aa-a7b0ec602052/cefd2f7fc526fdac9e8ec022fe7ef05fe4f150b5_Pasted_image_20250929221835.webp)

![JLCPCB's order page with PCB Assembly turned on](https://cdn.hackclub.com/01a2b498-4218-77b0-a87b-9052e9c22dc2/19b2945bb19fae34c6f5f9b18775daec06002894_Pasted_image_20250929221852.webp)

Now tap next, and then add your BOM, and the CPL CSV you just created. If you have any errors when uploading this, check the internet, double check you modified the CPL/BOM properly, and worst case, tap the chat button on the website and ask the JLCPCB help desk.

If you did everything properly though, you should be presented with the JLCPCB BOM page:

![JLCPCB's bill of materials page with some parts still missing](https://cdn.hackclub.com/01a2b498-4ab1-7da0-893d-e53713748b3d/e528bcd186028d85da29cf21d058c033ea7274a6_Pasted_image_20250930151803.webp)

Now we need to assign the parts that JLCPCB couldn't automatically find and the ones it got wrong. In most cases this is just a quick search and then tapping the first result, but make sure what you select is exactly what you actually want. The 27 ohm termination resistor is also probably going to be wrong, so you'll want to re-assign this to a proper 27 ohm resistor.

**Make sure not to select the pin headers for PCBA, these are easy to solder ourselves and aren't worth it to pay for, just buy these separately.**

**Also make sure you're using as many basic parts as possible, filter for these so that your PCB is cheaper when selecting parts, but sometimes parts aren't available as basic**

Confirm the full flash part number and package, the regulator, and the crystal and load capacitors. Don't substitute a part on the strength of a similar name or a matching footprint alone.

![JLCPCB's bill of materials with every part found](https://cdn.hackclub.com/01a2b498-5475-7494-ac86-5654a1fa9da6/f20b481fbedf03a76ee251054942efcf7a81285f_Pasted_image_20250930192047.webp)

Now continue on, and don't place the header pins (it'll prompt you), and then you'll see your assembled board show up:

![JLCPCB's preview of the assembled board](https://cdn.hackclub.com/01a2b498-5e3f-7ac8-b62d-82624cef051c/8504b0a76e2e8c68c1509c4b97a4f4201e250b44_Pasted_image_20250930155306.webp)

Check the alignment of the USB-C mounting holes, the regulator pins and the flash pin 1 mark against your board. Only rotate a part if the preview and datasheet show it needs correcting.

And then everything else you should just double check, but it should be fine:

![The preview with the flash memory rotated the right way](https://cdn.hackclub.com/01a2b498-67bb-7203-80b6-2d20f3e7c520/98cb7f9335920071611119af9822bec40a2542bb_Pasted_image_20250930161046.webp)

Now, tap next, and **congratulations, you're done your PCB!!!!**

![JLCPCB's final quote page](https://cdn.hackclub.com/01a2b498-726c-7a21-9b9a-6210f862da9d/590882288610ff4bcb9a5037213b7287b4a7cfb3_Pasted_image_20250930161129.webp)

Congratulations on making your first PCB!! I know that this seemed pretty hard and complicated, but it gets so much easier with practice, so keep on making cool stuff!

Now try to challenge yourself in your next endeavor, and don't just make another devboard, try your hand at a motherboard, or a power controller, just something that challenges you and helps you learn!

Feel free to also modify this board you've created to include an LED matrix, motor drivers, literally whatever your heart desires.

I hope you learned a lot, if you want to checkout some of the other stuff I've created, check out my projects on [GitHub](https://github.com/KaiPereira) or my personal website https://kaipereira.com/

Now if you want to stick around, we're going to go through assembling your PCB, if you didn't want to get JLC to do PCBA!

## Hand-soldering your Devboard!

Now if you've decided to take the VERY FUN ROUTE of hand soldering your devboard, I'll continue with a small tutorial on how to do so!

Now hand soldering is mildly difficult, and takes quite a bit of time, but you'll learn invaluable skills lots of other people don't learn :D

Start with the parts that have pads underneath while the board is flat and empty. The RP2040's ground pad and the flash package need reflow. If you don't have suitable tools and experience, order those parts assembled. Otherwise use a stencil and solder paste, align each pin 1 mark under magnification and reflow according to the paste profile and component limits. Let the board cool and inspect alignment before working with the iron.

You'll also want to have a couple other key components:
- Electronics flux for hand soldering. Solder paste for reflow contains solder particles as well as flux.
- Fine tip soldering iron, this makes soldering in really tight spots so much easier, most tips are usually fine enough, but you just don't want like a super wide one.
- Solder, usually smaller solder is usually more convenient, but it's honestly fine to use larger
- Fine tip tweezers, I honestly wish mine were finer, but I'd suggest trying to find the smallest fine tip tweezers in your house that aren't ribbed/textured at the end
- Brass sponge, for cleaning your tip, you just dip your iron into this every once in a while to get the excess solder off!
- Heat-resistant silicone mat, a proper iron stand and eye protection.
- [Fume extraction](https://www.hse.gov.uk/asthma/solderers.htm). Keep your face away from the smoke and wash your hands after soldering.
- Flux cleaner suitable for your parts. Only clean a disconnected, cool board and let it dry before powering it.

This is what my setup looks like with all of these things:

![A soldering setup: a blue mat, soldering iron, solder, flux, tweezers and the board](https://cdn.hackclub.com/01a2b498-7eb6-7148-a4c7-09b97b368646/e22716f8ae9a3c32335a8767ade866a2163401c9_pasted_image_20251026153701.webp)

*Pretty sweet right :D*

Now you're ready to get soldering!

When you're soldering a small board like this, and most PCB's for that matter, you'll want to start with your smallest components first and then work your way up. In our case, we have quite a few 0402 components, which are going to be SO MUCH FUN to solder.

Lots of people don't spend time to actually learn how to properly solder these components and just go at it, but I'll try my best to describe it and you'll also want to [watch this video](https://www.youtube.com/watch?v=EW9Y8rDm4kE) in it's entirety!

So basically:
- Apply your flux around/in the pads of the footprint of the components you're going to solder
- Apply solder to one pad of the footprint
- Place your component onto the footprint
- Apply heat on the pad with solder while it's touching your component
- Take your tweezers off the component
- Apply heat to the other pad, and solder it to the component
- Inspect the first joint and touch it up only if needed.

And then you're done! I sometimes add some more flux and then clean up my joints, but it's up to you if you want to do so! This will be hard when you first start off, but it gets much easier with practice, and also better tools help a lot!

Now you want to pay close attention to your joints, to make sure that your solder is actually joined with the component! I find being in a WELL lit room helps a lot to see everything, and a microscope can be very handy!

If your component didn't form a joint with one of its pads, you might need to get the component closer to the pad or apply flux, or apply more solder!

If you bridge two pads, add flux and use solder wick to remove excess solder. Check again under magnification before moving on.

### Finish the assembly

After the passives, fit the regulator and BOOTSEL button, checking their orientation. Seat the USB-C connector flush with the board and line up its tabs. Tack one mounting tab, inspect all the signal pins, then solder the remaining joints. Check for bridges, especially between VBUS and the data pins. Solder the headers last. Tack one pin per row, check they're straight, then finish the rest.

## Test your board

With USB disconnected, inspect the board and check for a short to GND on VBUS, +3V3 and +1V1. Stop and fix any short before applying power.

Hold BOOTSEL, connect a USB data cable and release BOOTSEL. Look for **RPI-RP2**. If it doesn't appear, unplug the board and check the cable, button, power connections and D+ and D− routing. If the board heats up, disconnect immediately.

The ROM bootloader can appear even if the flash is faulty. To check the 2 MB flash, copy the [Pico CircuitPython UF2](https://circuitpython.org/board/raspberry_pi_pico/) to **RPI-RP2**. When **CIRCUITPY** appears, save this as `code.py` on that drive.

```python
import time

while True:
    print("Hello from my devboard!")
    time.sleep(1)
```

Reconnect without holding BOOTSEL and open the CircuitPython serial console. If the message repeats once a second, your board can load the program from flash and talk over USB. This test doesn't assume your custom board has the Pico's onboard LED.
