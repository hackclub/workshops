---
title: "Tamagotchi console: Schematic"
description: Draw the schematic for a Tamagotchi-style handheld game console.
topics: ["Hardware"]
category: "Tamagotchi"
order: 22
difficulty: intermediate
time: "2 hours"
source: https://github.com/hackclub/jolts/blob/main/content/guides/tamagotchi/02-schematic.mdx
license: none
build_next: [jolts-guides-tamagotchi-03-pcb-layout]
---

This schematic uses a Seeed XIAO ESP32-C3.

The schematic is the circuit as an idea: which pin connects to what, and
why. Everything you draw here becomes the PCB in the next page.

### Import the XIAO

- Download the XIAO-ESP32-C3 symbol from the
  [SeeedStudio Wiki](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/) - there's also an [excellent video tutorial](https://www.youtube.com/watch?v=lnCvyGIQong)
  on using the board.

  ![The PCB Design Libraries section of the Seeed wiki with a link to the XIAO footprints](https://cdn.hackclub.com/019d848c-2e6a-7afd-ab8b-fc6f28d32ac7/image.png)

- Press **A** (Add Symbol), search for the part, and place it:

  ![Xiao](https://cdn.hackclub.com/019d985d-8af2-746a-901e-c897ece4b3fa/image.png)

- Most symbols won't label every pin with its function (SDA, SCL, MOSI…) - they just show pin numbers. When that happens, google the MCU name +
  "pinout" and cross-reference which number maps to which function.

### Wire up power

- Connect GND to GND, 5V to +5V, +3V3 to 3V3, and BAT to +BATT:

  ![Power connections](https://cdn.hackclub.com/01a2b488-48a7-73c7-98ea-106d39549ec6/kgmyi6.png)

- Ground is the **reference point** for the entire circuit - the zero
  level everything else is measured against. Current flows from power,
  through components, back to ground; without it there's no return path
  and nothing works. If volts and rails are still fuzzy, read
  voltage before continuing.
- The XIAO exposes two rails: **5V** comes from USB-C (on battery it gets
  nothing - a LiPo's ~3.7V can't supply it), while **3V3** is a stable
  3.3V generated on-board, available on USB or battery. The OLED, sensors,
  and logic pins are rated for 3.3V, so they connect to 3V3 - too much
  voltage means too much current, which damages components.

**Why not connect the top pads?**

![The top pads of the XIAO ESP32-C3 symbol, left unconnected](https://cdn.hackclub.com/01a2b488-5710-7d16-97b8-111bf76f4735/ozimcj.png)

Those are JTAG debug pads - a special cable connects them to your computer
so you can pause your program mid-run and inspect the chip line by line.
USB-C handles everything this project needs, and wiring them would
complicate the PCB for little benefit. Use them if you hit a bug Serial
printing can't catch, or if you run out of GPIO pins.

### Add the OLED display

- Import the [0.96" OLED](https://www.lcsc.com/product-detail/C5248080.html)
  from EasyEDA into KiCad - follow the
  [easyeda2kicad guide](https://hwdocs.hackclub.dev/user-contrib-guides/easyeda2kicad/).
- Connect GND to GND, SDA to SDA, and SCL to SCL with **W**. Those two
  data lines are i2c - one carries data, one
  carries the clock.
- I2C normally needs pull up resistors on both
  lines, but the XIAO includes internal pull-ups, so no external ones here.
- The [datasheet](https://www.lcsc.com/datasheet/C5248080.pdf) on the LCSC
  page says VCC wants 3V3, so:

  ![The OLED screen wired to the XIAO's SDA and SCL pins, 3.3V and ground](https://cdn.hackclub.com/01a2b488-628e-7fe0-ab2c-08679777140f/34nu2g.png)

### Add the buttons

- A Tamagotchi has three buttons. Wire each one **active-low**: one side
  to **GND**, the other to a **GPIO pin** with the XIAO's internal
  pull-up enabled.

  ![Three buttons wired between GPIO pins and ground](https://cdn.hackclub.com/01a2b488-7bbd-72ce-94c8-bf91081231ad/bclgxg.png)

- "Active-low" means pressed = LOW (0V): idle, the pull-up holds the pin
  HIGH at 3.3V; pressing connects it to ground. It's the most common
  approach because it needs nothing but the button and a ground wire.
- GPIO stands for General Purpose Input/Output - the programmable pins
  that read buttons or drive buzzers. On the XIAO, D0–D10 are GPIOs.

### Add the buzzer

- Add a buzzer ([this one](https://www.lcsc.com/product-detail/C49246964.html)) - one pin to a GPIO output, the other to GND, so the GPIO can drive it
  with a square-wave tone.

  ![The schematic with a buzzer added on one of the GPIO pins](https://cdn.hackclub.com/01a2b488-8fb7-752d-aad3-4083028461f8/4ksaud.png)

### Power & battery

- The XIAO has built-in battery charging: connect a LiPo directly to the
  **BAT** pin. The board runs wirelessly and recharges whenever USB-C is
  plugged in.
- BAT connects *only* to the battery - it's a dedicated charging pin,
  separate from the 3.3V rail. GND is shared across everything; every
  component needs the common reference.

  ![The battery connected to the XIAO's battery pads](https://cdn.hackclub.com/01a2b488-9f94-7c31-8588-7dd70e8795ec/wbgbys.png)

- Place no-connect flags on every unused pin: press **Q**, then click the
  pin.

  ![The finished schematic with no-connect flags on the unused pins](https://cdn.hackclub.com/01a2b488-ab8c-7780-881c-1e2a2ad80f59/3dtovm.png)

:::caution[Schematic hygiene]
Inputs generally go on the left, outputs on the right - signal flows like
reading a book. You don't have to follow it strictly, but consistency
makes your schematic much easier to debug later. And don't forget those
no-connect flags!
:::

### Assign footprints

- The schematic is done - now every symbol needs a physical footprint.
  Click this:

  ![The Assign Footprints button in KiCad's toolbar](https://cdn.hackclub.com/01a294f2-7849-76ce-8398-d6c7611f5c39/7fdab501-5c92-4df0-b032-ab40fdc7018a.png)

- **Battery connector:** 2.54mm male headers - the standard pin spacing
  on most hobby electronics.
- **Buzzer:** the [AliExpress listing](https://www.aliexpress.us/item/3256810135642750.html)
  says 12 × 9.5mm (12mm diameter, 9.5mm pin spacing) - that's the
  `Buzzer_12x9.5RM7.6` footprint. Careful: EasyEDA's buzzer footprint uses
  7mm spacing instead of 9.5mm.
- **Buttons:** import from [LCSC C2888493](https://www.lcsc.com/product-detail/C2888493.html).
- **XIAO:** the `XIAO-ESP32-C3-DIP-SMD` footprint from the
  [official footprint library](https://files.seeedstudio.com/wiki/XIAO-KiCad-Library/New_XIAO_Series_Footprints.zip) - we'll modify its SMD pads to through-hole later so the XIAO solders on
  directly.
- **OLED:** the EasyEDA import from earlier.

  ![Footprint assignment](https://cdn.hackclub.com/01a2b488-b527-7859-ad3d-fb73f57a8553/mfchm6.png)

:::tip[Checkpoint]
Every symbol has a footprint assigned, power and ground reach every
component, and unused pins carry no-connect flags. Open the PCB editor
with this button and meet your board:

![Open PCB viewer](https://cdn.hackclub.com/01a294f2-78bf-7cd8-9f56-c28a76d27dcf/5bbc50fa-dbe2-4ab1-b301-5c360a974529.png)
:::
