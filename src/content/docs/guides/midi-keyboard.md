---
title: "Design a MIDI controller"
description: "Trace a Raspberry Pi Pico-compatible MIDI controller with a key matrix, rotary encoders, a display, an audio DAC, and CircuitPython examples."
type: guide
authors:
  - { name: "Nimit Vijayvargee", github: "nimitvijayvargee" }
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/mini-midi-magic/blob/main/GUIDE.md"
license: "MIT"
credits:
  - { name: "Hack Club", for: "Original guide text and schematic illustrations", url: "https://github.com/hackclub/mini-midi-magic" }
ysws: mini-midi-magic
topics: [Hardware]
tags: ["raspberry pi pico", "circuitpython"]
category: "Keyboards and macropads"
languages: [CircuitPython]
difficulty: intermediate
time: "10-15 hours"
finish: false
---

:::caution[Example design]
This is one example design from the Mini MIDI Magic guide, using a Raspberry Pi Pico-compatible board, a diode-isolated key matrix, EC11 encoders, an ST7735R display, and a PCM5100 I²S DAC. Use the diagrams as a starting point. Check the exact board and module pinouts, voltage and current limits, footprints, and datasheets for the parts you choose. Run KiCad's electrical and design-rule checks and test your interfaces before ordering or powering a board.
:::

A small MIDI instrument combines physical controls, a microcontroller, and firmware that turns each interaction into a MIDI message. This page walks through one concrete example so you can see how those parts fit together. The original Mini MIDI Magic guide and its schematic screenshots are credited below; the circuit is an example to learn from and adapt to the hardware you select.

## The example at a glance

| Part | What it does in this design |
| --- | --- |
| Pico-compatible microcontroller | Reads controls and sends USB MIDI |
| Key matrix with 1N4148 diodes | Scans a set of keys while using fewer GPIO pins |
| EC11 rotary encoders | Adds two rotation signals and a push switch per encoder |
| ST7735R TFT display | Shows a simple interface over SPI |
| PCM5100 I²S DAC | Converts digital audio data to analog audio |

The exact parts and pin assignments in the pictures come from the original guide. Similar modules can use different connectors, pin names, power requirements, and library support.

## Power and ground

Start the schematic with the microcontroller's power and ground symbols. The example ties its ground and analog ground to the ground net and labels its 3.3 V rail. Check the documentation for your board and any audio module before joining grounds or powering peripherals; modules differ.

![Example schematic showing power, ground, analog ground, and 3.3 V connections for the Pico-compatible board](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/picognd.png)

## Scan keys with a matrix

A matrix arranges switches into rows and columns. The microcontroller activates one side and reads the other to find the pressed key. In the example, a 6 by 6 matrix can read up to 36 switches with 12 GPIO pins instead of one pin per switch.

When several keys are pressed at once, current can take unintended paths through the matrix and make phantom presses appear. A diode in series with each switch helps prevent that ghosting. The example uses 1N4148 diodes and a row-to-column orientation. Pick one direction, keep it consistent, and make the matching firmware setting agree with the schematic.

![Example row-to-column switch matrix with a diode at each key](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/switchmatrix.png)

![Example matrix rows and columns connected to the microcontroller](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/switchmatrixmcu.png)

## Connect rotary encoders

The example uses EC11 encoders. Their A and B pins go to two GPIO inputs; the microcontroller uses the changing signal order to determine direction. The center pin and mounting pins are connected as shown in the example schematic. Each encoder's push switch can be treated like another key in the switch matrix, with a diode oriented the same way as the other keys.

Check the encoder's datasheet and the exact symbol pin names before wiring a different model. Mechanical mounting pins may be separate from electrical pins.

![EC11 rotary encoder symbol used in the example](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/encodersymbol.png)

![Example A and B encoder signals connected to GPIO pins](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/encoderpins.png)

![Example encoder push switches added to the key matrix](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/encoderbuttons.png)

## Add an SPI display

The example display is an ST7735R TFT module. The connector in the source design labels the backlight, serial clock, serial data, data/command, reset, chip select, ground, and supply pins. On a common SPI module, SCK is the clock and SDA is the data sent from the microcontroller; names and pin order vary, so use the documentation for your specific screen.

Give the display its own GPIO for data/command, reset, and chip select. If another device such as an SD card shares the SPI bus, clock and data lines can be shared while each device gets a separate chip-select line.

![ST7735R display connector in the example schematic](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/st7735rheader.png)

![Example SPI clock and data connections for the display](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/spimcu1.png)

![Example display control and chip-select connections to the microcontroller](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/spimcu2.png)

## Add an I²S audio DAC

The example uses a PCM5100 DAC. Its I²S signals are bit clock (BCK), word select (LRCK or WS), and serial data (DATA). These connect to the microcontroller's supported I²S pins. Follow the datasheet or breakout-board documentation for supply, ground, analog output, and any configuration pins; the diagram shows one wiring example.

![Example PCM5100 I²S signals connected to the microcontroller](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/dacmcu.png)

## Make the schematic readable

A schematic is a communication tool as well as a wiring plan. Group related parts in boxes, use net labels instead of long crossing wires, and add notes where a connection or jumper needs explanation. Add unconnected mounting-hole symbols if the board will be screwed into an enclosure.

![Example schematic areas grouped with bounding boxes](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/boundingboxes.png)

![Net labels used instead of long wires](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/labels.png)

![Explanatory text added to a schematic](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/helpfultext.png)

![Example connector labels changed to describe the attached modules](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/renamedjumpers.png)

![Mounting-hole symbols placed in the example schematic](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/mountingholes.png)

## Assign footprints

A schematic symbol describes an electrical part; a footprint describes the pads that will be manufactured on the PCB. Assign a footprint to every component before layout. Search the KiCad libraries, inspect the 3D preview, and compare the dimensions and pin spacing with the manufacturer's datasheet. The names below are search examples from the original guide, not universal part numbers:

- 2.54 mm pin headers for module connectors
- A Pico-compatible through-hole footprint for the microcontroller
- MX switch footprints for keyboard switches
- An EC11 encoder footprint that matches the exact shaft and mounting style
- Mounting holes sized for the screws used in the enclosure

Footprint names and availability vary between KiCad library versions. Confirm pad numbering, pitch, and mechanical clearances before assigning one.

![KiCad footprint assignment tool](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/assignfootprints.png)

![Example Pico-compatible board footprint](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/orphpicofootprint.png)

![Example encoder footprint](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/encoderfootprint.png)

![Example connector footprint](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/jumperfootprint.png)

![Example keyboard switch footprint](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/keyswitchfootprint.png)

![Example mounting-hole footprints](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/mountingholefootprints.png)

## Lay out the PCB

Once the schematic and footprints are ready, update the PCB from the schematic and arrange the components. Put connectors where they can be reached and switches where they are comfortable to use. For MX keyboard switches, the example uses the common 19.05 mm spacing; confirm the spacing against the switches and layout you choose.

Draw the board outline on the Edge.Cuts layer. Route the signals, using vias where needed, and keep the layout readable enough to inspect. Set trace widths and clearances for the board house and the current each trace must carry. Run the electrical-rule and design-rule checks, inspect the 3D view, and compare the final footprints and board edge against the case before ordering.

![KiCad command to update the PCB from its schematic](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/updatepcbfromsch.png)

![Component placement from the example MIDI controller board](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/componentplacement.png)

![Example PCB traces routed between components](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/routing.png)

The silkscreen is useful for pin labels, connector names, and orientation marks. It can also carry decoration, as long as that does not make important labels hard to read.

![KiCad image conversion tool used to add artwork to a silkscreen](https://raw.githubusercontent.com/hackclub/mini-midi-magic/main/assets/guide/imageconverter.png)

## Try the controls in CircuitPython

The firmware examples below use CircuitPython. Install a release supported by your board and the libraries for your display and MIDI devices. Pin names below are examples; use pins supported by your exact board and verify the current library documentation.

### Read a switch matrix

Set the row and column arrays to match your schematic. The diode direction must agree with the columns-to-anodes setting.

~~~python
import board
import keypad

rows = [board.GP0, board.GP1]
columns = [board.GP2, board.GP3]

# This example uses rows as the diode anodes. Change the flag if your matrix differs.
matrix = keypad.KeyMatrix(
    row_pins=rows,
    column_pins=columns,
    columns_to_anodes=False,
)

while True:
    event = matrix.events.get()
    if event:
        print(event.key_number, event.pressed)
~~~

The event gives the key's index and whether it was pressed. Map each index to a note, a menu action, or another behavior in your instrument.

### Read an encoder

Connect A and B to two supported digital pins. The encoder library reports a changing position:

~~~python
import board
import rotaryio

encoder = rotaryio.IncrementalEncoder(board.GP6, board.GP7)
previous = encoder.position

while True:
    position = encoder.position
    if position != previous:
        print("Encoder position:", position)
        previous = position
~~~

You can use the position to change an instrument setting, such as volume or octave. The encoder's push switch still needs to be read as a separate matrix key or digital input.

### Draw on the TFT

Install the display driver that matches your module. The example uses the ST7735R driver and a four-wire SPI connection:

~~~python
import board
import busio
import displayio
from fourwire import FourWire
from adafruit_st7735r import ST7735R

displayio.release_displays()
spi = busio.SPI(clock=board.GP10, MOSI=board.GP11)
display_bus = FourWire(
    spi,
    command=board.GP8,
    chip_select=board.GP9,
    reset=board.GP12,
)
display = ST7735R(display_bus, width=128, height=160, rotation=90)

root = displayio.Group()
display.root_group = root
bitmap = displayio.Bitmap(display.width, display.height, 1)
palette = displayio.Palette(1)
palette[0] = 0x00FF00
root.append(displayio.TileGrid(bitmap, pixel_shader=palette))
~~~

This draws a green background. A label can be added with the CircuitPython display-text library. The screen's orientation, dimensions, and pin mapping depend on the exact module.

### Play audio through I²S

The CircuitPython board port must support audiobusio.I2SOut; check its documentation before choosing a board. This short example plays a WAV file through the DAC:

~~~python
import audiobusio
import audiocore
import board

dac = audiobusio.I2SOut(
    bit_clock=board.GP0,
    word_select=board.GP1,
    data=board.GP2,
)

wav_file = open("sound.wav", "rb")
wav = audiocore.WaveFile(wav_file)
dac.play(wav)
while dac.playing:
    pass
wav_file.close()
~~~

### Send MIDI over USB

CircuitPython exposes USB MIDI ports on supported boards. Install the Adafruit MIDI library, then send note messages to a connected computer or synth:

~~~python
import time
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

midi = adafruit_midi.MIDI(
    midi_in=usb_midi.ports[0],
    in_channel=0,
    midi_out=usb_midi.ports[1],
    out_channel=0,
)

midi.send(NoteOn(60, 127))
midi.send(NoteOn(64, 127))
midi.send(NoteOn(67, 127))
time.sleep(1)
midi.send(NoteOff(67, 0))
midi.send(NoteOff(64, 0))
midi.send(NoteOff(60, 0))
~~~

The note numbers above make a C-major chord. The Adafruit MIDI library also supports control-change and pitch-bend messages. Consult the current [CircuitPython USB MIDI](https://docs.circuitpython.org/en/latest/shared-bindings/usb_midi/index.html), [keypad](https://docs.circuitpython.org/en/latest/shared-bindings/keypad/index.html), [rotaryio](https://docs.circuitpython.org/en/latest/shared-bindings/rotaryio/index.html), [displayio](https://docs.circuitpython.org/en/latest/shared-bindings/displayio/index.html), and [Adafruit MIDI](https://docs.circuitpython.org/projects/midi/en/latest/) documentation.

## Before you build

- Match every signal name and connector pin to the datasheet for the exact module.
- Check voltage levels and available current on the microcontroller board.
- Inspect footprint dimensions, connector orientation, board clearances, and the enclosure model.
- Run KiCad's electrical and design-rule checks, then test the firmware with the hardware on a bench.
- Keep a bill of materials and the schematic with the project so another person can understand and reproduce it.

The original guide did not include a finished enclosure or an assembly walkthrough, so those parts are left for you to design and document.

---

Adapted from [Mini MIDI Magic's hardware guide](https://github.com/hackclub/mini-midi-magic/blob/main/GUIDE.md), by Nimit Vijayvargee and Aarav J. The source screenshots and schematic illustrations remain linked from the original [guide assets](https://github.com/hackclub/mini-midi-magic/tree/main/assets/guide). Copyright (c) 2025 Hack Club. Used under the MIT License.

~~~text
MIT License

Copyright (c) 2025 Hack Club

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
~~~
