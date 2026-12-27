---
title: "Wire a USB connector on your PCB"
description: "What the USB pins do, and how to get power from a USB-C port."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/OnBoard/blob/main/examples/ingredients/usb.md"
license: none
ysws: onboard
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
languages: []
difficulty: beginner
time: "10 minutes"
finish: false
imported: true
---

## Recommended parts

> - Recommended part: C2681564 (usb-a male)
> - Recommended part: C46407 (usb-a female)
> - Recommended part: C165948 (usb-c female)
> - Recommended part: C840338 (usb-c male)

USB 2.0 is the most common standard for USB. It can be used in the old A-type (rectangle) connectors, and in C-type (smaller pill-shaped) connectors.

There are usually 4 pins on a USB connector:

- GND: Ground
- D+: Data +
- D-: Data -
- VCC: Power

Some USBs show the shield, or EH, which is the metal casing around the connector. This is usually connected to ground.

## Power transfer

For powering your board, you can connect the VCC and GND pins to your circuit's power and ground, respectively.

The D+ and D- pins are for data transfer, and can be left unconnected if you're only using the USB for power.

## USB-C

USB-C is a much more convenient connector that lets you plug in your cable upside down. Fortunately it's backwards compatible with USB 2.0 mentioned in the rest of this document.

We recommend the TYPE-C-31-M-12 by Korean Hroparts Elec, but you can follow this with any 16 pin USB-C Connector.

### Power Only

If you're only using the USB-C port for power input, without any other potential power source (like pins or a battery), you can just connect the VBUS lines to your circuit's VCC net, and ground to ground.

To tell the USB-C port on the other end that you want 5V, we connect 5.1 kiloohm resistors between the CC pins and ground, one resistor for each CC pin. How much current you can draw (default USB power, 1.5A or 3A) depends on what the port on the other end advertises, so don't assume you'll get 3A.

![A USB-C connector with 5.1k resistors on CC1 and CC2, and a 100 uF capacitor](https://cdn.hackclub.com/01a2b495-fc5b-7ce0-b13c-ddb64d07267e/0image.png)

The diagram shows a 100uF capacitor on the power line. USB 2.0 limits the capacitance a device presents when plugged in to 10uF, unless it limits the inrush current.
