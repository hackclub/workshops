---
title: "Designing with OLED screens"
description: "Add a small OLED screen to a board and draw text and menus on it."
type: guide
authors:
  - { name: "MeghanaM4" }
source: "https://github.com/hackclub/halflife/blob/main/src/lib/starters/guides/oled.ts"
ysws: half-life
topics: ["PCB", "Hardware"]
category: "Parts to design with"
languages: ["Arduino", "Python"]
difficulty: beginner
time: "5 hours"
finish: false
imported: true
---

OLEDs are small, sharp, high-contrast screens that need only 4 wires. For text, numbers, menus or small pixel-art sprites, a 0.96" OLED is the easiest place to start.

## What it is

An OLED screen is a grid of tiny lights. Each pixel is its own little organic LED, so there's no backlight. Black pixels are off, which is why the contrast is so high.

The ones you'll see everywhere are monochrome (white, blue, or yellow-and-blue) modules with a resolution of 128x64 or 128x32 pixels. Most are driven by a chip called the SSD1306. A close relative, the SH1106, is used on many 1.3" modules. They look identical but need a slightly different driver (see below).

The module is a small PCB with the glass panel stuck on top. The panel's thin ribbon (the FPC) is attached to the board, and 4 header pins come out the top edge.

![A 0.96 inch OLED module with GND, VCC, SCL and SDA pins, showing a file list, wired to an Arduino Nano](https://raw.githubusercontent.com/hackclub/halflife/main/public/art/starters/displays/oled-1.jpg)
*Photo: Turbospok, CC BY-SA 4.0, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MicroSD_card_connected_to_Arduino_nano_with_OLED_display.jpg)*

## How it works

**The controller chip.** The SSD1306 is built into the panel itself, where the ribbon meets the glass. It holds 1 KB of memory, 1 bit per pixel (128 x 64 / 8 = 1,024 bytes). It reads that memory over and over and lights the matching pixels, row by row.

**The framebuffer.** Libraries keep a copy of that 1 KB in your microcontroller's RAM. You draw into the copy, then call `display()` or `show()` to send it across. Nothing appears until you do.

**I2C or SPI.** The chip talks over either bus, depending on how the module is wired:

- **I2C** uses 2 signal wires: SDA (data) and SCL (clock). Many devices can share them, each with its own address. It runs at 100-400 kHz, so a full screen refresh takes roughly 25 ms at 400 kHz.
- **SPI** uses 4-5 wires (clock, data, chip select, data/command, reset). It's faster, often several MHz, which helps with animation.

Start with I2C. It needs only 2 signal wires, so it's the simplest to design in.

**I2C addresses.** Almost every SSD1306 module answers at 0x3C. Some 128x64 boards (including Adafruit's) use 0x3D, set by a jumper or resistor on the back. Your firmware has to use the right one, so note which your module uses.

**The charge pump.** OLED pixels need about 7-9 V, but you only give the module 3.3 V. A built-in charge pump (a voltage booster made of capacitors) makes the high voltage for you. That's why Arduino code says `SSD1306_SWITCHCAPVCC`, meaning "use the internal charge pump".

**Power.** The panel itself runs on 3.3 V and draws about 20 mA on average, more when lots of pixels are lit. Most cheap modules add a regulator so VCC accepts 3.3-5 V.

**SH1106 vs SSD1306.** The SH1106 has a slightly different memory layout. With an SSD1306 driver you get a shifted or garbled picture. Use an SH1106 driver instead.

**Colour OLEDs.** The SSD1351 drives 1.5" 128x128 full-colour OLEDs over SPI only. Each pixel needs 16 bits instead of 1, so it needs 32 KB per frame. Start with a mono one first.

**Burn-in.** OLED pixels slowly get dimmer the more they're lit. The datasheet for a common 0.96" panel rates it at 10,000 hours until it's 50% as bright. A pixel that's on all day ages faster than its neighbours, leaving a ghost image.

One Arduino forum user saw serious burn-in after 4 months of a static dashboard. Don't leave the same image on screen forever. Add a screen saver, move things around, dim it with `contrast()`, or switch it off when idle.

This is a close-up of an old OLED panel. Each white dash is one pixel, and the patchy ones have worn unevenly.

![Microscope close-up of an ageing OLED display showing rows of pixels with uneven brightness](https://raw.githubusercontent.com/hackclub/halflife/main/public/art/starters/displays/oled-2.jpg)
*Photo: Badpeon, Public domain, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Oled_display_alterung.jpg)*

## Using it in a project

### Parts for your design

These are the parts that go in your schematic and BOM.

| Part | What it's for | Driver chip / module | Notes |
| --- | --- | --- | --- |
| 0.96" 128x64 I2C OLED (4 pins) | The default choice: text, menus, small graphics | SSD1306 | Usually 0x3C. Check the pin order, as GND/VCC are swapped on some boards |
| 0.91" 128x32 I2C OLED | Thin status bar, 4 lines of small text | SSD1306 | Fits tight spaces like keyboards and macropads |
| 1.3" 128x64 I2C OLED | Bigger and easier to read | Usually SH1106 | Use an SH1106 driver, not SSD1306 |
| 0.96" 128x64 SPI OLED (7 pins) | Fast animations, games | SSD1306 | Extra pins: DC, RES, CS |
| STEMMA QT / Qwiic OLED | Connects with a plug-in cable | SSD1306 | 4-pin JST SH connector, auto-reset built in |
| 1.5" 128x128 colour OLED | Colourful graphics | SSD1351 | SPI only, needs much more RAM |
| Bare OLED panel (FPC) | Slim custom PCBs | SSD1306 on the ribbon | Advanced: you add the charge-pump caps yourself |

### On a PCB

Most of you will put the screen on a custom KiCad board with a XIAO or a Pico. The simplest way is to mount the whole module on your board with headers.

**1. Schematic.** Open the Schematic Editor. For I2C, these are the pins to connect in your schematic:

| OLED pin | Raspberry Pi Pico | ESP32 DevKit | Seeed XIAO (RP2040 / ESP32-C3) |
| --- | --- | --- | --- |
| GND | GND (pin 38) | GND | GND |
| VCC | 3V3(OUT) (pin 36) | 3V3 | 3V3 |
| SCL | GP5 (pin 7) | GPIO22 | D5 |
| SDA | GP4 (pin 6) | GPIO21 | D4 |

All of these are 3.3 V boards, so **power the OLED from 3.3 V, not 5 V**. The module's pull-up resistors connect to VCC, so 5 V on VCC can push 5 V into your 3.3 V pins. The module draws about 20 mA, so any board's 3.3 V pin can run it.

- Add your dev board's symbol (the XIAO symbol from Seeed's KiCad library or your program's starter pack, or a Pico symbol).
- Press **A** and search for `Conn_01x04` (in `Connector_Generic`). This is the OLED header, just like the Starbie guide does it.
- **Wire its pins in the order shown on your module's listing.** Pin order varies between sellers, and swapping GND and VCC can kill the controller. Connect GND to a GND symbol (pointing down) and VCC to `+3V3` (pointing up).
- Press **L** and add net labels `SDA` and `SCL` on the header. Put the same labels on the XIAO's D4 (SDA) and D5 (SCL), or the Pico's GP4/GP5.
- Add a 100 nF and a 10 µF capacitor (`C` symbol) between `+3V3` and GND, for the module's power.
- Add two 4.7 kΩ pull-up resistors (`R` symbol) from SDA and SCL to `+3V3`. Most modules already have pull-ups, so these are insurance.
- Optional: add a second `Conn_01x04` as a Qwiic/STEMMA QT port (order: GND, 3V3, SDA, SCL) so you can plug in sensors later.

**Common mistakes:** SDA and SCL swapped, the wrong address in your code, or an SSD1306 driver for an SH1106 screen. Double-check all three before you order.

**2. Footprints.** Click **Assign Footprints** in the top toolbar.

| Part | Footprint |
| --- | --- |
| OLED header (removable) | `Connector_PinSocket_2.54mm:PinSocket_1x04_P2.54mm_Vertical` |
| OLED header (permanent) | `Connector_PinHeader_2.54mm:PinHeader_1x04_P2.54mm_Vertical` |
| Resistors and capacitors | `Resistor_SMD:R_0805_2012Metric`, `Capacitor_SMD:C_0805_2012Metric` |
| Qwiic port | `Connector_JST:JST_SH_SM04B-SRSS-TB_1x04-1MP_P1.00mm_Horizontal` |
| Module mounting holes | `MountingHole:MountingHole_2.2mm_M2` |

A pin socket lets you swap a broken screen in seconds. Check its position against your module's listed dimensions with the measure tool.

**3. Place.** Click **Switch to PCB** and then **Update PCB from Schematic**.

- Put the OLED header where you want the screen to sit, usually near an edge or the top of the board.
- The module covers roughly the area of a postage stamp. Keep tall parts out from under it, or the screen won't sit flat.
- Look up the positions of the module's 4 corner holes on its listing or datasheet and place mounting holes to match. M2 screws and standoffs hold it steady.
- Keep the pull-ups and capacitors close to the header.

**4. Route.**

- Press **X** to route. Keep SDA and SCL short (a few centimetres) and run them side by side.
- Keep them away from noisy lines like LED data or motor wires.
- Current is tiny (about 20 mA), so 0.25 mm traces are fine for signals. Use 0.5 mm for 3V3 and GND.
- Add a GND fill zone on the back copper layer. It makes routing easier and keeps things quiet.
- Avoid 90° corners. To redo a trace, rip it up with **U** and route it again.

**5. Check your board.** Run **Inspect → Design Rules Checker** and fix every "unconnected" error. Open the 3D viewer (**Alt+3**) to check nothing collides with the screen. Then check the header's pin order against your module's listing one last time. This catches the GND/VCC swap before it costs you a board.

![A custom PCB with an SSD1306 OLED module fitted with headers, showing the Meshtastic logo](https://raw.githubusercontent.com/hackclub/halflife/main/public/art/starters/displays/oled-4.jpg)
*Photo: -stk, CC BY-SA 4.0, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Meshtastic_FakeTec_node_with_display_P1089966.jpg)*

**Going further: a bare panel.** You can put just the glass panel's FPC on your board for a slimmer design. This is advanced, and you take over the module's job:

- Use the panel's own datasheet as well as the SSD1306 one. For example, the common UG-2864HSWEG01 panel has a 30-pin FPC at 0.7 mm pitch, made to attach straight to pads rather than a connector.
- For panels that plug in, use a matching FPC connector from KiCad's `Connector_FFC-FPC` library, and double-check the pitch and pin count.
- In charge-pump mode, that datasheet's circuit uses four 1 µF caps (two of them across C1P/C1N and C2P/C2N), a 2.2 µF cap, a 4.7 µF/16 V X7R cap and a 390 kΩ resistor on IREF. Copy its drawing exactly, with the caps right next to the pins.
- The reset pin needs a GPIO or a resistor-capacitor delay so it starts low.
- Copy a working design: Adafruit publishes the PCB files for its OLED breakouts.

## Adding inputs

Inputs let you control what's on the screen. These are the parts the Hack Club starter projects use, with a pin plan for a XIAO RP2040:

| Input | Schematic connection | XIAO pin |
| --- | --- | --- |
| Slide pot (Bourns) | Pin 1 to GND, pin 3 to 3V3, pin 2 (wiper) to an analog pin | A0 (D0) |
| EC11 rotary encoder | A and B to GPIOs, C (middle) and mounting pads to GND | D1, D2 |
| Encoder push switch or tactile button | One side to GPIO, other side to GND | D3 |
| I2C sensor | Shares SDA/SCL with the OLED | D4, D5 |

**Buttons** need no resistors: `INPUT_PULLUP` holds the pin high, and pressing pulls it to GND. Low-profile switches like Kailh Choc work the same way. For more buttons than pins, use a key matrix with a 1N4148 diode per key, all facing the same way.

**I2C sensors** sit on the same two wires as the screen. A temperature sensor like the AHT20 lives at 0x38, so it doesn't clash with the OLED at 0x3C, and both can share the bus.

This Arduino sketch is a starting point for your firmware. Write it now and flash it once your board is built. The encoder changes a number, the button inverts the screen, and the slide pot draws a bar.

```cpp
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

const int POT_PIN = A0;  // slide pot wiper
const int ENC_A = D1;    // encoder A
const int ENC_B = D2;    // encoder B
const int BTN_PIN = D3;  // button or encoder switch

Adafruit_SSD1306 display(128, 64, &Wire, -1);  // -1 = no reset pin

int count = 0;
bool inverted = false;
int lastA = HIGH;
int lastBtn = HIGH;
int lastBar = -1;
bool changed = true;

void setup() {
  pinMode(ENC_A, INPUT_PULLUP);
  pinMode(ENC_B, INPUT_PULLUP);
  pinMode(BTN_PIN, INPUT_PULLUP);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    while (true);  // no screen at that address: stop here
  }
}

void loop() {
  // Encoder: when A goes low, B tells us the direction
  int a = digitalRead(ENC_A);
  if (a == LOW && lastA == HIGH) {
    count += (digitalRead(ENC_B) == HIGH) ? 1 : -1;
    changed = true;
  }
  lastA = a;

  // Button: flip the colours on each press
  int btn = digitalRead(BTN_PIN);
  if (btn == LOW && lastBtn == HIGH) {
    inverted = !inverted;
    display.invertDisplay(inverted);
  }
  lastBtn = btn;

  // Slide pot: 0-1023 becomes a bar 0-128 pixels wide
  int bar = map(analogRead(POT_PIN), 0, 1023, 0, 128);
  if (abs(bar - lastBar) > 1) {  // ignore tiny jitters
    lastBar = bar;
    changed = true;
  }

  if (!changed) return;  // only redraw when something moved
  changed = false;
  display.clearDisplay();
  display.setTextSize(2);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.print("Count: ");
  display.println(count);
  display.fillRect(0, 48, lastBar, 16, SSD1306_WHITE);
  display.display();
}
```

It only redraws when something changes. That matters because sending the frame over I2C takes tens of milliseconds, and the encoder could skip steps meanwhile. Swap `ENC_A` and `ENC_B` to flip which way counts up.

On an ESP32, `analogRead()` goes up to 4095, so change the 1023. If your board package doesn't know names like `D1`, use the GPIO number instead.

The same idea in CircuitPython, reading an AHT20 sensor on the shared bus:

```python
import time
import board
import displayio
import terminalio
import adafruit_ahtx0
import adafruit_displayio_ssd1306
from adafruit_display_text import label
from i2cdisplaybus import I2CDisplayBus

displayio.release_displays()
i2c = board.I2C()                       # SDA/SCL, shared by both
bus = I2CDisplayBus(i2c, device_address=0x3C)
display = adafruit_displayio_ssd1306.SSD1306(bus, width=128, height=64)
sensor = adafruit_ahtx0.AHTx0(i2c)

text = label.Label(terminalio.FONT, text="", color=0xFFFFFF, x=4, y=30, scale=2)
display.root_group = text

while True:
    text.text = f"{sensor.temperature:.1f} C"  # update the label
    time.sleep(1)
```

It shows the temperature and updates it every second. displayio redraws for you whenever a label changes. Your board will need `adafruit_displayio_ssd1306`, `adafruit_display_text` and `adafruit_ahtx0` from the CircuitPython library bundle in its `lib/` folder.

## Coding it

Displays week needs firmware, so write yours now and flash it once your board is built.

**Arduino:** [Adafruit_SSD1306](https://github.com/adafruit/Adafruit_SSD1306) with [Adafruit GFX](https://learn.adafruit.com/adafruit-gfx-graphics-library/overview) is the most common pair. For SH1106 screens, or to save RAM, use [U8g2](https://github.com/olikraus/u8g2). Install them all from the Library Manager.

```cpp
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 display(128, 64, &Wire, -1);

void setup() {
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);  // charge pump on, address 0x3C
  display.clearDisplay();                     // clear the RAM buffer
  display.setTextSize(2);                     // 2x the 6x8 font
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.println("Hello!");
  display.drawCircle(100, 40, 15, SSD1306_WHITE);
  display.display();                          // send the buffer to the screen
}

void loop() {}
```

It writes "Hello!" with a circle beside it: it draws into the buffer, then pushes it with `display()`. Change `64` to `32` for a 128x32 screen, and `0x3C` to `0x3D` if your module uses that address.

The U8g2 version for an SH1106 1.3" screen:

```cpp
#include <U8g2lib.h>
#include <Wire.h>

// F = full buffer, HW_I2C = hardware I2C, U8X8_PIN_NONE = no reset pin
U8G2_SH1106_128X64_NONAME_F_HW_I2C u8g2(U8G2_R0, U8X8_PIN_NONE);

void setup() {
  u8g2.begin();
}

void loop() {
  u8g2.clearBuffer();
  u8g2.setFont(u8g2_font_ncenB14_tr);
  u8g2.drawStr(0, 20, "Hello!");  // x, y of the text's bottom-left
  u8g2.sendBuffer();
}
```

For an SSD1306, swap the constructor for `U8G2_SSD1306_128X64_NONAME_F_HW_I2C`. U8g2 expects the address doubled, so a 0x3D screen needs `u8g2.setI2CAddress(0x3D * 2);` before `begin()`. It also comes with hundreds of fonts.

**MicroPython:** the [ssd1306 driver](https://github.com/micropython/micropython-lib/blob/master/micropython/drivers/display/ssd1306/ssd1306.py) from micropython-lib. It's a single file, `ssd1306.py`, that goes on the board alongside your code. For SH1106 screens use [robert-hh's SH1106 driver](https://github.com/robert-hh/SH1106).

```python
from machine import I2C, Pin
import ssd1306

i2c = I2C(1, sda=Pin(6), scl=Pin(7))      # XIAO RP2040: D4 = GP6, D5 = GP7
oled = ssd1306.SSD1306_I2C(128, 64, i2c)  # default address 0x3C

oled.fill(0)                    # clear to black
oled.text("Hello!", 0, 0)       # built-in 8x8 font
oled.rect(80, 20, 40, 30, 1)    # outline rectangle
oled.show()                     # send to the screen
```

The driver is built on MicroPython's [framebuf](https://docs.micropython.org/en/latest/library/framebuf.html), so you also get `line()`, `ellipse()`, `scroll()` and `blit()` for sprites. On a Pico, use `I2C(0, sda=Pin(4), scl=Pin(5))`. For address 0x3D, add `addr=0x3D`. `oled.contrast(50)` dims it to save the panel.

**CircuitPython:** [Adafruit_CircuitPython_DisplayIO_SSD1306](https://github.com/adafruit/Adafruit_CircuitPython_DisplayIO_SSD1306) with displayio, as in the sensor example above. It's the simplest route if you want labels and groups like the Blueprint MIDI guide uses.

## Suggested projects

Use these as starting points for your own design.

- **Desk pet:** a pixel creature with moods (hungry, sleepy, bored) drawn as 1-bit sprites. Feed and play with it using buttons, wake it with a shake from an accelerometer, and save its state to flash so it survives a power cut. See [Starbie](https://github.com/SharKingStudios/Starbie/blob/main/Week%201%20Guide.md).
- **Sensor dashboard:** temperature, humidity and pressure from sensors sharing the screen's I2C bus, with pages for live readings, a scrolling 24-hour graph and min/max, switched with an encoder. See [Hermes](https://hermes.hackclub.com/).
- **Macropad with a status screen:** a 3x3 key matrix with diodes, an encoder for volume and a 128x32 OLED showing the current layer. It shows up on your computer as a USB keyboard, like the [MIDI keypad](https://github.com/KaiPereira/midi-keypad).
- **Pocket game:** Pong or Flappy Bird on an SPI OLED for fast redraws, with collision detection, a buzzer and a high score saved to flash.
- **Pomodoro timer:** an encoder to set work and break lengths, a buzzer, a count of finished sessions and a screen saver that moves the digits to avoid burn-in. Run it from a LiPo with a USB charging circuit so it sits on your desk with no cable.
- **Plant monitor:** a capacitive soil moisture sensor and a light sensor, a week of readings graphed on screen, and a warning when the soil gets dry. Use deep sleep between readings so it lasts on a battery.

## Sources

- [Adafruit: Monochrome OLED Breakouts](https://learn.adafruit.com/monochrome-oled-breakouts?view=all)
- [Adafruit: OLED power requirements](https://learn.adafruit.com/monochrome-oled-breakouts/power-requirements)
- [Adafruit: OLED Arduino library and examples](https://learn.adafruit.com/monochrome-oled-breakouts/arduino-library-and-examples)
- [Adafruit: Wiring 128x64 OLEDs](https://learn.adafruit.com/monochrome-oled-breakouts/wiring-128x64-oleds)
- [Adafruit: OLED CircuitPython usage](https://learn.adafruit.com/monochrome-oled-breakouts/circuitpython-usage)
- [Adafruit: OLED downloads and datasheets](https://learn.adafruit.com/monochrome-oled-breakouts/downloads)
- [UG-2864HSWEG01 panel datasheet (Univision)](https://cdn-shop.adafruit.com/datasheets/UG-2864HSWEG01.pdf)
- [Adafruit_SSD1306 on GitHub](https://github.com/adafruit/Adafruit_SSD1306)
- [Adafruit_SSD1306 128x64 I2C example](https://raw.githubusercontent.com/adafruit/Adafruit_SSD1306/master/examples/ssd1306_128x64_i2c/ssd1306_128x64_i2c.ino)
- [Adafruit GFX graphics library overview](https://learn.adafruit.com/adafruit-gfx-graphics-library/overview)
- [Adafruit_SH110X on GitHub](https://github.com/adafruit/Adafruit_SH110X)
- [Adafruit 1.5" colour OLED (SSD1351)](https://learn.adafruit.com/adafruit-1-5-color-oled-breakout-board)
- [Adafruit_CircuitPython_DisplayIO_SSD1306](https://github.com/adafruit/Adafruit_CircuitPython_DisplayIO_SSD1306)
- [Adafruit_CircuitPython_AHTx0](https://github.com/adafruit/Adafruit_CircuitPython_AHTx0)
- [U8g2 on GitHub](https://github.com/olikraus/u8g2)
- [U8g2 setup tutorial](https://github.com/olikraus/u8g2/wiki/setup_tutorial)
- [U8g2 C++ constructor list](https://github.com/olikraus/u8g2/wiki/u8g2setupcpp)
- [U8g2 reference](https://github.com/olikraus/u8g2/wiki/u8g2reference)
- [micropython-lib ssd1306 driver](https://github.com/micropython/micropython-lib/blob/master/micropython/drivers/display/ssd1306/ssd1306.py)
- [MicroPython SSD1306 tutorial](https://docs.micropython.org/en/latest/esp8266/tutorial/ssd1306.html)
- [MicroPython framebuf](https://docs.micropython.org/en/latest/library/framebuf.html)
- [MicroPython package management (mip)](https://docs.micropython.org/en/latest/reference/packages.html)
- [robert-hh SH1106 MicroPython driver](https://github.com/robert-hh/SH1106)
- [Arduino-Pico Wire (I2C) docs](https://arduino-pico.readthedocs.io/en/latest/wire.html)
- [Seeed XIAO RP2040 wiki](https://wiki.seeedstudio.com/XIAO-RP2040/)
- [Seeed XIAO ESP32-C3 wiki](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/)
- [Hackaday: Displays We Love Hacking, SPI and I2C](https://hackaday.com/2023/12/21/displays-we-love-hacking-spi-and-i2c/)
- [Microcontrollers Lab: OLED with ESP32](https://microcontrollerslab.com/oled-esp32-arduino-ide/)
- [Instructables: ESP32 OLED in 5 minutes](https://www.instructables.com/ESP32-OLED-Display-in-5-Minutes-SSD1306-I2C-Tutori/)
- [Instructables: Fun with OLED display and Arduino](https://www.instructables.com/Fun-With-OLED-Display-and-Arduino/)
- [Instructables: OLED display with Raspberry Pi Pico](https://www.instructables.com/How-to-Use-an-OLED-Display-With-Raspberry-Pi-Pico/)
- [Arduino forum: OLED display and serious burn-in](https://forum.arduino.cc/t/oled-display-and-serious-burn-in/605031)
- [Kai Pereira: MIDI keypad guide](https://github.com/KaiPereira/midi-keypad)
- [Starbie Week 1 guide](https://github.com/SharKingStudios/Starbie/blob/main/Week%201%20Guide.md)
- [Hack Club Blueprint: MIDI starter project](https://blueprint.hackclub.com/starter-projects/midi)
- [Hack Club Pathfinder](https://pathfinder.hackclub.com/)
- [Hack Club Hermes](https://hermes.hackclub.com/)
