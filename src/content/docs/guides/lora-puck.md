---
title: "LoRa Puck"
description: "Learn how basic RF boards work, and make your own."
type: guide
authors:
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/lora/guide.md"
license: none
ysws: forge
topics: ["PCB", "Hardware"]
category: "Boards to build"
tags: ["rp2040", "lora"]
languages: ["C++"]
difficulty: advanced
time: "6-8 hours"
imported: true
changed: improved
---

*note: this guide assumes some previous knowledge about KiCAD / basic electronics!*

How does your smartphone send and receive signals? How can a car receive broadcasts? How does GPS work? Well, the answer to all these questions lies in one word: RADIO! Radio waves sit at the low-frequency end of the electromagnetic spectrum. Different systems use different bands of frequencies. We'll build a 915 MHz LoRa board and try sending a packet between two radios.

Before transmitting, check which frequencies, output power, bandwidth, duty cycle and other conditions your local rules allow. The example hardware is designed for 915 MHz. If you need another band, check the RF network and antenna as well as the firmware.

The final product will be a 4-layer board with an SX1262 transceiver IC, an RP2040 microcontroller, and pins broken out for development.

# Table of Contents
1. [Setting Up a Project](#setting-up-a-project)
2. [Fleshing Out the Schematic](#fleshing-out-the-schematic)
3. [The SX1262](#the-sx1262)
4. [Footprints](#add-footprints)
5. [Layout](#general-layout)
6. [Routing](#routing)
7. [Guidelines for Routing RF Traces](#guidelines-for-routing-rf-traces)
8. [Ordering the Board](#ordering-the-board)
9. [Firmware](#firmware)
10. [Calculating Transmission Lines](#calculating-transmission-lines)
11. [Appendix](#appendix)


# Setting Up a Project
For this guide, we'll be using KiCAD!

Fire up whatever KiCAD version you prefer (I'll be using 9.0.0), and create a new project.
![File > New Project](https://cdn.hackclub.com/01a2b49f-2633-7461-aabf-16b77400cd2b/897c797620818f5c6bb7dabc73b4f7c0755836a3_image.webp)

# Fleshing Out the Schematic
Start by opening up the Schematic Editor in KiCAD!

## The SX1262
In this example, we'll be using the [SX1262 transceiver IC](https://www.semtech.com/products/wireless-rf/lora-connect/sx1262) by Semtech. Transceiver modules like these are designed to take in a digital signal (in this case, by writing packets into registers over SPI), and send it out over the air waves. Properties like frequency, spreading factor, and power are set as configuration options in software.

To get started, using the Place Symbol tool, place `RF:SX1262IMLTRT` into your schematic. You may also place down an RP2040 microcontroller.

![Schematic with both modules](https://cdn.hackclub.com/01a2b49f-310e-7943-ab4a-d8eb2706618c/4d063832a98bcc4567e9c982522c239c58267b09_image.webp)

A lot of concepts from this guide can be transferred over to other microcontrollers like the SAMD21, ATTiny, and others. 

Next, we'll put each pin on a local label. In general, use local labels unless you need global labels! We'll also add our decoupling capacitors and power regulation components.

Decoupling capacitors, as the name suggests, decouple the input voltage to the module. For example, if there's a noisy component elsewhere on the board, strong decoupling capacitors will help smooth this ripple out.

The SX1262 has two options for internal power: linear regulator and a switching regulator. We opt for the switching regulator as it's a lot more efficient. However, since they're noisy, we'll need to pay more attention to the PCB routing.

![SX1262 with labels and components](https://cdn.hackclub.com/01a2b49f-3abb-73c7-ad52-5970b3e165ec/fc259ed77ac1c8da91c7795bd95663cfcaf0099f_image.webp)

Next, we need to give the module a crystal. It has built-in configurable loading capacitors, so all we need is a direct connection to the chip. The module expects a clean 32MHz signal. I use the `Crystal_GND24` symbol

![32MHz Crystal with labels](https://cdn.hackclub.com/01a2b49f-458f-70d8-ac58-ed70700431e3/0c5f4645008e5c253847760520a392990ecc26d7_image.webp)

Time to connect it to the RP2040! This module uses SPI, which luckily we broke out to local labels! Here's how I connect them:

`SCK` -> `GPIO18`

`MOSI` -> `GPIO19`

`MISO` -> `GPIO20`

`SX_NSS` (chip select) -> `GPIO21`

The SX1262 has 3 configurable pins, DIO1 to DIO3. DIO1 is the interrupt pin: the radio raises it to tell the microcontroller that a packet has been sent or received. DIO2 will control the RF switch (more on that below), and we leave DIO3 unused because this board uses a crystal. Mark it no-connect instead of adding a dangling label. There's also some additional digital pins to hook up:

`DIO1` (interrupt) -> `GPIO17`

`BUSY` -> `GPIO22`

`NRST` -> `GPIO23`

![Digital pins connected to RP2040](https://cdn.hackclub.com/01a2b49f-504b-74a5-9859-9bda7bc7dc5c/2fff00dfe223ffbdbf5d49c46988fbbc20d398b7_image.webp)

## Matching and Filtering
It's time to deal with the frontend between the SX1262 and the antenna! 

## Theory
if you want to skip this, go [here](#applying-these-concepts).

### Balun
You may have noticed that the RF inputs are **differential**. As our antenna is **single-ended**, we need a **balun** (literally **bal**anced-**un**balanced) to convert RFI_P/RFI_N to a single-ended signal!

Here's what a typical balun circuit looks like:
![Example of a balun](https://cdn.hackclub.com/01a2b49f-5923-7df5-857d-7639e0c4e840/d9e2dcd719102d0bef71c8fb2cdd8a17af8ca965_image.webp)

This lets us directly connect the two differential pins of the SX1262 to an antenna frontend!

### Impedance Matching 
We also need impedance-matching. Here's my attempt to explain this as well as possible.

**Impedance**:
Essentially, impedance is defined as opposition to an AC signal at a specific frequency. Impedance is defined as a complex number composed of two parts: real resistance + imaginary reactance.

**Resistance**:
This is just the opposition to current flow caused by resistors. This also means resistance introduced by PCB traces and resistance of passive components. 

**Reactance**:
Reactance is the part of impedance that comes from reactive components like inductors and capacitors. It describes how these components resist *changes* to AC current flow. Inductive reactance increases w.r.t frequency, and capacitive reactance decreases with frequency.

The goal of impedance matching is to make the impedance of the source, the load, and the characteristic impedance of the feedline all equal. This minimizes reflections and power loss. On a PCB, this often means designing traces and selecting component values to match a target impedance, which we often use 50 ohms.

### Filtering
The last step of this process is **filtering**. This weeds out unwanted **harmonics** and other spurious emissions.

A pure sine wave has one frequency. Nonlinearities in a transmitter can produce signals at whole-number multiples of that frequency. These are **harmonics**. A low-pass filter reduces them while passing the band we want. Real filters have some loss even in their passband.

Here's an LC filter, built from an inductor and a capacitor.
![Example of LC filter](https://cdn.hackclub.com/01a2b49f-62b8-7153-8a90-c3fbbbfe7445/8e4e11c02357bdd9539c789462600126596047c6_rlc_low-pass.svg.webp)

The number of independent energy-storage elements determines the filter order. Increasing the order can give a steeper roll-off, but the actual response depends on component values and the load.

In summary, our frontend should look something like this:
![Drawing of balun + LPF + matching](https://cdn.hackclub.com/01a2b49f-6b0c-7b6f-a966-5b3dd480c84f/2ef06b246b753ec3e60eaf626143f57f254d6974_image.webp)

## Applying these Concepts
Now here's the fun part! Johanson's [0900FM15D0039](https://www.johansontechnology.com/docs/1916/0900FM15D0039_Im5GEYT.pdf) integrates the balun, matching and filtering for this 915 MHz design. Use its terminal drawing and [application circuit](https://www.johansontechnology.com/docs/2424/oldjti-an100_kC6DtU1.pdf) to check the links to RFO, RFI_P and RFI_N. The KiCad library has a similarly named K0039. Compare every pad and dimension against your actual part before reusing a symbol or footprint. The pi network at the antenna is specific to the antenna and board. Its pictured values are a starting point for measurement, not a guaranteed match.

Here's the final frontend schematic. Note the pi network at the end!
![Final frontend schematic](https://cdn.hackclub.com/01a2b49f-7367-74ec-a458-7033dbb0e53c/06c409bbc0d555a4e94f70a9087b621e3e12b5d3_image.webp)

You can make the switch symbol right in KiCad. In **Symbol Editor → File → New Library**, create a project library. Add a new symbol named `PE4259`, draw a rectangle and press **P** to place each pin. Use the [manufacturer's pinout and single-pin control table](https://www.psemi.com/pdf/datasheets/pe4259ds.pdf).

| Pin | Name | Connection |
| --- | --- | --- |
| 1 | RF1 | Filter's transmit output, SW_RFO |
| 2 | GND | Ground |
| 3 | RF2 | Filter's receive path, SW_RFI |
| 4 | CTRL | DIO2 via the 100 Ω resistor, with 1 nF from CTRL to ground |
| 5 | RFC | Common antenna path, labeled RFIN in the picture |
| 6 | VDD | +3.3 V for single-pin control |

Set RF pins to passive, CTRL to input, and GND and VDD to power input. Save and place the symbol. For the SC70-6 package, check `Package_TO_SOT_SMD:SOT-363_SC-70-6` against the package drawing. A high on CTRL selects RF1 for transmit, a low selects RF2 for receive.

## The RP2040
Follow [Raspberry Pi's RP2040 hardware guide](https://datasheets.raspberrypi.com/rp2040/hardware-design-with-rp2040.pdf) alongside the schematic. **Connect TESTEN (pin 19) to ground** even though the picture marks it unused. Use the same ground net everywhere, including the exposed pads. The pictures name this net `Earth`.

Check the physical supply pins, including the ones stacked in the KiCad symbol. Give all six IOVDD pins, USB_VDD and ADC_AVDD their own nearby 100 nF capacitors. That's eight on 3.3 V, one more than in the picture. Connect VREG_VOUT to both DVDD pins on 1.1 V and fit the regulator and core capacitors as shown in the reference design.

*Protip: select all pins you want to no-connect, right-click > Pin Helpers > No Connect!*

![RP2040 Schematic](https://cdn.hackclub.com/01a2b49f-7cdd-7a6f-82ea-d16310b8b03e/e8658b49316eaf011785b2451294a17319515122_image.webp)

Note that it's good practice to add a small stub of wire in the schematic to make clear that there's a connection. Note the use of decoupling capacitors here again! The values used for the loading capacitors will need to be adjusted per-crystal.

For the USB receptacle, I'll keep it simple for this guide for the sake of brevity, but feel free to add ESD and fuses if desired. I used the AP2112K-3.3 as it gives us a lot of current to work with!
![USB receptacle](https://cdn.hackclub.com/01a2b49f-877f-73f1-8fbc-558311b66509/e406aaae1c72739b32046960329dff01b2a580de_image.webp)

Note the ferrite bead here. The general purpose of this device is to pass DC currents and act as an inductive resistor at higher frequencies. I used the BLM15AX102SN1D, which has low DC resistance, and high **impedance** at frequencies from 10 MHz to 1 GHz. (this is just the `FerriteBead_Small` symbol renamed).

In this design the board ground is part of the antenna's return path. A connected USB cable can change the antenna response. Measure performance in the configuration you'll actually use.
![Dipole antenna, showing the ground node](https://cdn.hackclub.com/01a2b49f-9171-7854-95d8-74dd9b95e6f0/754d829b4cde50e2315e8121d9931605582f9934_dipole_receiving_antenna_animation_6_300ms.gif)

## Add Footprints!
The last step in the schematic, adding footprints. 

I used 0402 parts in the RF section. Stick to the RF reference layout and check the passive components' high-frequency specifications. Run the electrical rules checker and resolve power and pin warnings before using **Tools → Assign Footprints**.
![Footprint assigner](https://cdn.hackclub.com/01a2b49f-9b74-753c-8130-e4da5cfdb547/ef7dc6f6ec9d2c6f660310a2d6f38f4f783efcd3_image.webp)

Here are my assignments:
![My footprint assignments](https://cdn.hackclub.com/01a2b49f-a704-73f7-8535-82d3fbe808ca/447f3abc670c13152212c49aae57e20cdd48e715_image.webp)

Here's the final schematic design:
![Full schematic of the radio, antenna network, RP2040, power and USB](https://cdn.hackclub.com/01a2b49f-b197-75d5-a46f-b26ccce1c858/4c5370322f5c075f604dfd91f9c0280cdbfa61ea_image.webp)

# PCB Design
Woah, great job getting through the first part! Now we get to (in my opinion) the fun part: the PCB design!

Please consult the [Guidelines for Routing RF Traces](#guidelines-for-routing-rf-traces) section when necessary!

First, head to **Board Setup → Physical Stackup** and select four copper layers. Choose a stackup your board house can actually make. Use layer 2 as a continuous ground reference under the top RF traces and layer 3 for 3.3 V. Before routing, [calculate the 50 Ω feed width and ground gap](#calculating-transmission-lines) for that stackup.

![Board setup](https://cdn.hackclub.com/01a2b49f-bc55-71f4-a84c-921248185b40/a2a9ab590726d1dbf6f73bf7957011d746602493_image.webp)

## General Layout
In general, it's good to start with a general layout of parts **before** routing the traces.

Start by importing the schematic parts into the PCB:
![Update PCB from Schematic](https://cdn.hackclub.com/01a2b49f-c51e-7919-9ce5-4f27f73128eb/46f494fe4ef7e7725c585929e9c64385889e23ea_image.webp)

Hit Update PCB to bring in the footprints and netlist.

You have quite a bit of freedom in laying out your PCB. I recommend laying out each section (MCU, Radio, USB) as separate systems, and combining as desired. Remember:
- Keep decoupling capacitors as close to their designated power pins as possible (match it up with the schematic! It makes it a lot easier to come back to it later)
- Keep distances as short as possible, especially for the high-speed flash, and especially the RF

Here's my RF layout:
![RF layout](https://cdn.hackclub.com/01a2b49f-d14b-7cad-80f8-751b10303d5d/4b70e0fd5212a262de6ff3bcefd5af7671fa69d9_image.webp)

Remember, the inductor by the DCC node is switching high-frequency, so we'll use wide traces to route this. Also note how there is little extraneous distances between components!

Here's how my MCU ended up:
![RP2040 Layout](https://cdn.hackclub.com/01a2b49f-db23-7cb5-83a2-5151d40a23a0/292ce7c72e03c45ad0aa5b7ce679cf415d953eac_image.webp)

Note the placement of the decoupling capacitors!

Lastly, here's the USB section laid out:
![USB section](https://cdn.hackclub.com/01a2b49f-e4ef-7fa9-9bd9-5c54ecf92940/135969f087a7b634d72bcaaf230dcee2d189b4b2_image.webp)

Here are all of the subsections laid out together! Make sure to give the RF some isolation.
![Full layout](https://cdn.hackclub.com/01a2b49f-ef25-726e-a2ce-fe6fc51a599d/a9947bb13700f4db88f84dc5d74c62bc12de360b_image.webp)

## Routing
Once you get your layout drafted, it's time to route! This process can often times change the layout slightly, so be flexible!
The premise is to go from most sensitive -> least sensitive. For this reason, I'll start with the RF, then USB differential pair, then crystals and digital. Have a look at the centralized [Guidelines for Routing RF Traces](#guidelines-for-routing-rf-traces) while routing RF!

Let's also set up our board outline (rectangle on Edge.Cuts) and zone fill. For zone fill, layers 1,2, and 4 should be filled with ground, and pad connections should be set to solid for better signal integrity. **You can always hit `B` to refill all zones as you're working!**
![Zone fill settings](https://cdn.hackclub.com/01a2b49f-f966-7199-b03b-cf91aae1af01/08dd0579fa032f5503d8becfdab9b26d9fec9b1a_image.webp)

Place the SX1262, filter, switch and antenna connection in signal order. Route the short connections between them on the top layer following the reference layout. Use the calculated width and gap on the 50 Ω feed and keep the ground directly beneath it intact. After pressing **B**, measure the actual gap to the copper pour. Zone clearance rules can make it wider than you intended.

Here's the RF section routed:
![RF routing](https://cdn.hackclub.com/01a2b4a0-0667-7dea-9430-baa2e9ae18ce/7e3035547063d6bcb3c729a5f76001a0d8ce6531_image.webp)

Note the use of thick traces on the top for the DC regulator!

For the rest of the routing:

- **USB D+ and D-:** route them as a pair with **Route → Route Differential Pair**, side by side and the same length, from the connector through the two 27.4 ohm resistors to the RP2040. Keep them over unbroken ground.
- **Crystals:** keep both crystals and their traces as short as possible, with ground around them, and don't run other signals underneath.
- **Flash:** the six QSPI traces are fast, so keep them short and direct, ideally on the top layer.
- **SPI and control lines to the SX1262:** these are slow by comparison, so they can change layers. Keep them away from the RF traces and the antenna.

The final result before power routing is shown below! Don't worry about power quite yet, as we're gonna use specially-placed ground and power vias to connect!

![Routing before power](https://cdn.hackclub.com/01a2b4a0-1165-7e62-949a-1b7a9bd6b189/979aa349ec59f8ce84c5b71c301208605f540c1f_image.webp)

### Delivering Power
We'll do the RF power/ground last, as it's a bit more complex.

First let's add our power plane! For more complex designs you would typically use all ground on inner layers, but it's good enough for us since we don't have a lot of sensitive signals on the back!
Add a new zone on layer 3 (In.2 by default) on the 3.3v net:

![Power plane fill](https://cdn.hackclub.com/01a2b4a0-1c11-79a1-886d-654c6705c178/7c95e8c435c5ef627ebba3e0c88ec450238906ca_image.webp)

In essence, just add vias as close as possible to the pad. Generally, avoid via-in-pad, as it can create manufacturing problems. I also suggest continuously refilling all zones (`B` key) to make sure you don't have too many big holes or notches. We do this to ensure all of our return paths are uninterrupted!

![Completed power delivery vias](https://cdn.hackclub.com/01a2b4a0-2703-767c-84b8-b1d133e4be23/b54941a2ef42c68b15cca099f01559d93909f742_image.webp)

Connect shunt components to the ground plane with short paths and nearby ground vias. Put stitching vias along the grounded copper beside the feed, following the reference layout. Keep them outside the calculated coplanar gap. Refill the zones and check for breaks under both the feed and the USB pair.

![RF fences](https://cdn.hackclub.com/01a2b4a0-2ff0-7d2f-a824-83025a32a56f/b2f06b874ac05638c7c0d6cda158174af39beb0a_image.webp)

Finally, let's check the rest of the ground pours. Connect isolated ground pads to the ground plane with nearby vias. Remove any floating copper islands. Refill the zones and highlight the ground net to check your work.

Here's the completed routing:
![Completed routing](https://cdn.hackclub.com/01a2b4a0-3a53-718c-af9e-1b06a384f7ac/9c9c350366441a56639e3803e0853b0ad0bc2ef6_image.webp)

Run **Inspect → Design Rules Checker**. Those four errors in my screenshot are real hole-to-pad clearance violations at J1. Compare the non-plated locating holes and nearby copper to the connector drawing and your manufacturer's limits. Fix the footprint or choose a compatible connector if the spacing can't be made. Run the check again and clear all errors and unconnected items before exporting.
![DRC check](https://cdn.hackclub.com/01a2b4a0-445e-709a-ab1e-9f6bd2722cd0/1c7e222358ed09be141a103efcbfed629068b9d2_image.webp)

## Silkscreen and Decor!
Finally! Before we get into fancy design, let's just straighten out the reference designators.
I recommend going to Edit > Edit Text & Graphics Properties, and check reference designators and change width/height to 0.7mm to make it smaller.

![Text and Graphics Settings](https://cdn.hackclub.com/01a2b4a0-4dfe-7750-9f76-310e465d4483/a5bba5276ab82ddce1ad339eee6ffd502571ee22_image.webp)

After a few minutes of playing around with reference designators, here's what I got.
![Reference designators](https://cdn.hackclub.com/01a2b4a0-5961-7d09-84b9-81324cc382f3/9cb548313dc29a342d48d1e180419f746db59029_image.webp)

Art time! I went for some text and a Hack Club/Blueprint logo, feel free to add your own! You may find that KiCAD's Image Converter tool is great for this, just delete the default reference designators (G***).

And...
![Final Version Front](https://cdn.hackclub.com/01a2b4a0-62f2-7d12-a8e7-7290fbab9cfd/5bbe3ad8a080ce02bf53844bf9b73a0a3ca43ce7_image.webp)

![Final Version Back](https://cdn.hackclub.com/01a2b4a0-6cf8-7c99-81d2-0c8351cba2e9/cf6db49b2b6f802d541cd7694ce5c161aa7ea0bd_image.webp)

Done!

# Ordering the Board

1. In the PCB editor, choose **File → Plot** and select **Gerber**. Plot all four copper layers, both solder masks, the silkscreen layers you use and `Edge.Cuts`. Generate Excellon drill files in the same folder, check them against the layers in Gerber Viewer and zip the files.
2. Upload the ZIP to the [quote page](https://cart.jlcpcb.com/quote). Verify four layers, the outline, hole positions and the exact stackup used in your impedance calculation. Confirm the 50 Ω feed geometry with the manufacturer before ordering. If the stackup changes, recalculate and reroute first.
3. Decide how to solder. The RP2040 and SX1262 have pads underneath them and most other parts are 0402, so either have JLCPCB assemble the board (it needs a parts list and a position file) or use a reflow process suited to your parts. For assembly, follow the [BOM and placement file steps](/guides/jlcpcb-order-settings/#if-you-want-assembly-too) and check the position and rotation of every chip in the preview.

# Firmware

First check for supply shorts with power disconnected. Check your 3.3 V and 1.1 V rails on the bench. With one board you can verify communication with the SX1262. To receive a packet, use two boards with the same radio settings.

**Fit a suitable antenna before transmitting.** The wire length alone doesn't establish a good RF match. Verify your antenna and matching network for this band and board.

1. Install Arduino IDE and follow the [Arduino-Pico Boards Manager instructions](https://arduino-pico.readthedocs.io/en/latest/install.html).
2. Install **RadioLib 8.0.0** in Library Manager. This sketch uses [its configuration API](https://github.com/jgromes/RadioLib/blob/8.0.0/examples/SX126x/SX126x_Transmit_Blocking/SX126x_Transmit_Blocking.ino).
3. Select **Generic RP2040** and set 16 MB of flash for the pictured W25Q128. Connect the board by USB, hold BOOTSEL, tap RESET, release BOOTSEL and select the UF2 upload port.
4. Upload the sketch as written for the receiver. Look for `radio ready` at 115200 baud. For a permitted transmit test, change `TRANSMITTER` to `true` on the second board. Send a single `t` in its serial monitor to request one packet.

```cpp
#include <RadioLib.h>
#include <SPI.h>

const bool TRANSMITTER = false;

// NSS, DIO1, NRST, BUSY, as wired in the schematic
SX1262 radio = new Module(21, 17, 23, 22);

int count = 0;

void setup() {
  Serial.begin(115200);
  delay(3000); // time to open the serial monitor

  SPI.setSCK(18);
  SPI.setTX(19); // MOSI
  SPI.setRX(20); // MISO
  SPI.begin();

  // this board uses a plain crystal, not a TCXO
  radio.tcxoVoltage = RadioLibTCXOVoltage_t::VoltageNone;

  ConfigLoRa_t config;
  config.frequency = RADIOLIB_UNIT_MEGA(915); // match the hardware and local rules
  config.power = 0; // dBm

  int state = radio.begin(config);
  if (state != RADIOLIB_ERR_NONE) {
    while (true) {
      Serial.print("radio failed to start, code ");
      Serial.println(state);
      delay(2000);
    }
  }
  Serial.println("radio ready");
}

void loop() {
  if (TRANSMITTER) {
    if (Serial.read() != 't') return;
    String message = "hello " + String(count++);
    int state = radio.transmit(message);
    Serial.println(state == RADIOLIB_ERR_NONE ? "sent " + message : "send failed");
  } else {
    String message;
    int state = radio.receive(message);
    if (state == RADIOLIB_ERR_NONE) {
      Serial.println("got " + message + ", RSSI " + String(radio.getRSSI()) + " dBm");
    }
  }
}
```

Open the serial monitor on each board. The transmitter prints what it sends, and the receiver prints it with the signal strength (RSSI), where a number closer to zero is stronger. RadioLib switches `DIO2` for you, so the RF switch follows along. If the radio doesn't start, check the SPI, BUSY and NRST traces and the 32MHz crystal.

# Guidelines for Routing RF Traces
Since these signals are relatively high frequency (approaching 1GHz), we need to pay *very* special attention to how we route the traces carrying these signals. Below is an oversimplification of some quite complex rules, but these should provide a general guide to follow.

- Ensure traces are impedance-matched
- Distances are as short as possible
- Keep the feed straight where possible. Use curves or mitered bends when you need to turn.
- Every trace has a reference. Control the return path with vias. The goal is to keep the return path as short as possible
- Any sensitive signal going through a via should have at least 2 surrounding ground vias to minimize parasitic inductance

## Calculating Transmission Lines
KiCAD actually has a built-in calculator tool with all sorts of calculations! We'll be using the transmission line calculator to calculate the properties of our RF traces.

![KiCAD's built-in calculator](https://cdn.hackclub.com/01a2b4a0-76bb-77e3-9282-7e7b222e0d64/5b41c0bd8225fb798f4d6cecbf0e25aea322b7fa_image.webp)

CPWG with Ground is the type of trace we're using. Co-planar just means that there is filled copper surrounding it. With ground just means there's a filled ground plane **under** the trace.

Enter your manufacturer's dielectric constant, loss tangent, finished copper thickness and the dielectric height H from the top copper to the ground plane on layer 2. Select copper as the conductor. The values in the screenshot belong to one stackup.

Set the frequency to 915 MHz. For S, enter the actual gap from the feed to the adjacent top-layer ground. Set that same gap in your PCB's zone and clearance rules.

Next, we're targeting 50 ohms, so we can just hit Synthesize! This finally gives us our trace width to use while routing the RF traces.

![Calculator settings](https://cdn.hackclub.com/01a2b4a0-8202-741b-b724-5971efb6ee1d/72da9fb33151feef3b6083da65eff5379137b407_image.webp)

Let's add this to our KiCAD trace widths:
![Default trace widths](https://cdn.hackclub.com/01a2b4a0-8c61-7fce-a566-4dfcfdb97bbc/460dc292790da11476eaf871edbf2a4ba920a55c_image.webp)

# Appendix
**Frequency** measures oscillations per second in hertz. Nearby channels can still interfere.

**ISM** stands for industrial, scientific and medical. Radio use in these bands is regulated.

**Differential** signals are measured between two conductors. **Single-ended** signals are measured relative to a shared reference, usually ground.
