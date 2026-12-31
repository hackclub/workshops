---
title: "Design your own MIDI keypad"
description: "Design a MIDI controller PCB with capacitive touch keys, sliders and lights in KiCad."
type: guide
authors:
  - { name: "Kai Pereira" }
source: "https://fabricate.hackclub.com/docs/guides-midi-keypad"
ysws: fabricate
topics: [Hardware]
languages: ["KiCad"]
difficulty: intermediate
time: "4-8 hours"
finish: false
imported: true
changed: improved
---

Made by @KaiPereira

![Photo of Finished PCB](https://cdn.hackclub.com/01a2b488-4368-7416-9e26-21fc5eb71726/01-finished-pcb.webp)

Ever wanted to cook up and mix your own beats while learning PCB design? Your [local Kai](https://github.com/KaiPereira) is about to show you how to design your own MIDI keypad. We'll finish with checked PCB files and a one-key USB MIDI test you can run on an assembled board.

Now this is YOUR MIDI device, so please use this tutorial as a loose guide and come up with your own custom layout and features to make it awesome; go crazy!!

For a first pass you can use just the ESP32-S3 board and touch keys. Here are the extras I'm using.
- EC11 Rotary Encoders
- SK6812 MINI-E Neopixels
- Bourns Slide Potentiometers
- Kailh Choc Low-Profile Switches
- Any other components you want, but I won't walk you through wiring them

Each MIDI key is a copper electrode. A finger near it changes its capacitance, which the microcontroller can measure.

## Setting up KiCad

We'll be using [KiCad](https://www.kicad.org/download/) for your PCB design, if you're not familiar with it, don't worry, because this tutorial is totally beginner friendly!

KiCad has tens of thousands of parts for you to use in the editor, but they're still missing a couple which we'll need to install. So [head on over to the library](https://github.com/KaiPereira/Hackclub-KiCad-Libraries) I've made, which includes instructions on downloading these parts we're missing!

Once you've installed the library, we can get right into creating your schematic! The schematic shows how the components on your PCB will be wired, but it doesn't physically place them on your PCB, which we do in another step!

So first launch KiCad and then go "file -> new project" and use the default template and call it whatever you want! Double click on this .kicad_sch file and it'll open up the schematic editor:

![KiCad dashboard](https://cdn.hackclub.com/01a2b488-5468-7fa1-83d8-b1240076a25a/02-kicad-project-manager.webp)

![KiCad schematic editor](https://cdn.hackclub.com/01a2b488-60b5-707a-870e-1c868abaf204/03-schematic-editor.webp)

There's a couple important keybinds to keep in mind when designing PCBs:
- "a" will open up the symbol library where you can search for symbols/components
- "w" will allow you to create a wire which you'll connect symbols with
- "l" will place a net label down, which essentially says this thing connects to this, similar to a wire, but looks more clean in larger schematics
- "e" will allow you to modify the details of symbols
- "q" will add a no-connect flag (which looks like a blue X) which essentially says nothing wires to this pin which makes your schematic look cleaner and you'll notice me use it a little bit

## Building Your Schematic

### The Microcontroller!

The first thing we're going to add into our schematic, is our MCU or microcontroller. You have 2 options for microcontrollers:
- The [XIAO ESP32-S3](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/), the smaller option
- The [Waveshare ESP32-S3-Zero](https://docs.waveshare.com/ESP32-S3-Zero), the board used in my example

Add in your chosen MCU in the symbol library using that "a" keybind we talked about:

![MCU in schematic editor](https://cdn.hackclub.com/01a2b488-709c-7c93-bb26-b4812c185e48/04-mcu-symbol.webp)

Next, we're going to wire up our power pins, because we'll be using these quite a lot in other spots on our schematic. These are called power labels and you can just find them in the symbol library:

![MCU in schematic editor with power symbols](https://cdn.hackclub.com/01a2b488-7b8d-704c-a809-df667c958ddb/05-mcu-power-symbols.webp)

Your voltage labels should always point upwards, and your ground labels should always point downwards because once you make more complicated PCBs, it makes it really easy to read your schematics. You should also never have overlapping wires or text in your schematics, that again makes it hard to read!

### Other Components

Next you have the option of adding your own components for your own customizable MIDI keypad! I'll show you how to wire a couple of these components, and please make your own combination of them, you have total creative freedom:

#### Capacitive Touch Keys

On our MIDI keypad, we can add capacitive touch keys. They can be part of the artwork on your PCB!

![Photo of capacitive keys on my PCB](https://cdn.hackclub.com/01a2b488-89f9-718d-94af-d3cb385a5c39/06-capacitive-keys-3d.webp)

To wire it, we'll use pin headers to represent each of our keys, so a 01x07 pin headers for 7 keys for example:

![Capacitive keys connector in the schematic editor](https://cdn.hackclub.com/01a2b488-95f2-723b-90f5-172ef3b4a3d1/07-capacitive-keys-connector.webp)

Check the board pinout against [Espressif's touch sensor table](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/schematic-checklist.html). On the ESP32-S3, GPIO1 through GPIO14 have touch channels. Only use ones brought out on your board and free of other functions. In [my Waveshare layout](https://github.com/KaiPereira/MIDI-Keypad/blob/master/PCB/MIDI-keypad.kicad_pcb), pads 1 through 7 go to GPIO13 down to GPIO7, in that order. Keep a list of your own assignments.

For a new board, follow Espressif's recommendation to put a series resistor near the controller on each touch line. Start with 510 Ω and test. This adds a part to each line compared with the pictures. Connect pad 1 to one end of its resistor using the label `TOUCH1` and the other end to GPIO13. Give the two sides different net names so the resistor isn't bypassed.

We'll use net labels to wire these together, so tap "l" and add them in:

![Wiring the capacitive keys](https://cdn.hackclub.com/01a2b488-a20b-7722-b411-30cb2db4e470/08-capacitive-keys-wired.webp)

Always add nice wires underneath your net labels so they're easy to read.

#### Low-Profile Switches

If you want to make part of your MIDI keypad have nice keyboard switches, we can easily add some in! You can wire each switch between a spare GPIO and ground, then enable that input's pull-up in your firmware and if you want even more switches, you should look into wiring them [as a matrix](https://www.dairequinlan.com/2020/12/the-keyboard-part-2-the-matrix/) instead which needs some diodes but lets you have TONS of keys by using up less GPIOs.

*You would want to get some nice keycaps for your switches.*

![Photo of the low-profile keys in the PCB viewer](https://cdn.hackclub.com/01a2b488-ad68-7b03-97eb-e9b59650d91d/09-switches-3d.webp)

Check for conflicts with the board's serial interface before reusing RX or TX.

![Photo of the keys in the schematic editor](https://cdn.hackclub.com/01a2b488-b93d-7099-b4ce-f20a1283c246/10-switches-wired.webp)

#### EC11 Rotary Encoder

The EC11 rotary encoder has both an encoder and a switch if you want to wire it so you can also press it down. I'm only using the encoder part because I don't have much IO left and want to add some more stuff.

![3D model of the rotary encoder](https://cdn.hackclub.com/01a2b488-c551-78e9-aadc-4128157de990/11-rotary-encoder-3d.webp)

It's pretty easy to wire, wire A and B to two different inputs and the common pin to ground, and you can wire the switch looking part of the symbol like a normal switch or part of a matrix.

![Rotary encoder wired in the schematic editor](https://cdn.hackclub.com/01a2b488-d3b3-715b-b860-daedbf584451/12-rotary-encoder-wired.webp)

#### Bourns Slide Potentiometer

Check the pin numbering for your exact slider. In the example board, pin 1 goes to +3V3, pin 3 to ground and the wiper (pin 2) to an ADC-capable input. Swapping the outer connections reverses the slider direction. Check the mounting tabs against the datasheet too.

![3D model of the sliders](https://cdn.hackclub.com/01a2b488-e292-7d20-a477-7a418c4a3eca/13-sliders-3d.webp)

You'll want to use the "R_Potentiometer_MountingPin" symbol for this, and I've renamed my symbols here to make it more obvious what they're actually being used for.

![Sliders wired in the schematic editor](https://cdn.hackclub.com/01a2b488-ecf0-7c2f-85e8-9787ed412e61/14-sliders-wired.webp)

#### SK6812MINI-E Neopixels

The SK6812MINI-E LEDs add RGB lighting. Run the controller signal to the first DIN, then DOUT to the next DIN. Each LED needs power and a common ground. Check the exact part's supply and input voltage specifications before copying the picture below. Don't assume the board's 3.3 V rail will run the LEDs. Check the current budget and follow the [NeoPixel wiring guidance](https://learn.adafruit.com/adafruit-neopixel-uberguide/best-practices), including level shifting when needed.

*These mount on the backside of your PCB and have a hole through the PCB so they can shine through the board*

![3D model of the neopixels](https://cdn.hackclub.com/01a2b488-f812-76d3-b6b3-206e366f5e2e/15-neopixels-3d.webp)

![Neopixels wired in our schematic editor](https://cdn.hackclub.com/01a2b489-035e-70aa-84c2-6bf737e01884/16-neopixels-wired.webp)

### Assigning Footprints

Now that we've finished our schematic, which shows the electrical connections between components, we need to assign the footprints which are the actual physical representations of the component on your PCB.

To assign the footprints, tap the "assign footprints" button in the top toolbar. Some of your symbols might already have their footprints assigned, but we still need to assign the ones we're missing:
- The switches (SW_PUSH) can just be assigned the "Kailh Choc Low-Profile Switches" which is inside of the footprint library you downloaded at the start of this tutorial
- The rotary encoder can be assigned the vertical EC11 footprint
- Match the slide potentiometer's exact model and dimensions to its footprint
- Check the SK6812MINI-E pad numbers and board cutout against the part drawing, even if KiCad assigned a footprint automatically
- Assign a matching footprint to each series resistor
- Leave your capacitive keys footprint empty for now, we'll be making a custom footprint for this!

This is what my footprints look like after:

![Footprint assign window in KiCad](https://cdn.hackclub.com/01a2b489-0e43-7594-abbb-fdd30ac83324/17-assign-footprints.webp)

## Designing the Actual PCB

First, run the schematic **Electrical Rules Checker**. Resolve unexpected unconnected pins or power warnings and confirm there are no duplicate GPIO assignments. The touch connector still needs its custom footprint, so if you see a missing footprint message, return to the update step after the next section. Import all your parts by first tapping "Switch to PCB" in the top toolbar of the **schematic editor**, and then tap "Update PCB from Schematic" in the PCB editor and then update your PCB:

![Components imported into the PCB editor](https://cdn.hackclub.com/01a2b489-1892-7289-91d4-a8838421fff0/18-pcb-imported.webp)

### Creating Our Capacitive Keys

Now the only footprint we're missing is our capacitive keys! Open the KiCad footprint editor (there's a button in the top toolbar of the PCB editor for it), and then go "file -> new footprint":

![Opening the footprint editor](https://cdn.hackclub.com/01a2b489-244b-7e69-a847-6955aedcb76e/19-footprint-editor.webp)

Set your grid to 1.0mm in the top toolbar, so it's easier to make precise geometry for your footprint. I would suggest changing your grid constantly to keep accurate and symmetrical geometry, don't make an ugly footprint.

Now this is where you have a lot of freedom. You can make your capacitive keys any shape you want, squares, circles, rectangles, polygons, even drawings if you so wish (you can search up how to do so). I'm gonna make mine look like piano keys for the sake of simplicity, but go crazy.

So go to your right hand toolbar, and add a pad:

![Pad in the footprint editor](https://cdn.hackclub.com/01a2b489-30f9-76e7-a0d0-20e4aeae8d15/20-footprint-editor-pad.webp)

Tap your pad, and then tap "e" to bring up all of its properties. This is where you can customize your pads to look however you want but you need to do 2 things first:
- Set your pad type to SMD which removes that hole in the pad
- Uncheck the F.Paste layer, which is if you get automated PCB assembly or buy a stencil, which prevents the pads from having solder applied to them

Then set the pad number to 1 for the first pad, this just maps pin 1 on the symbol, to this pad of the footprint, so if you have 7 keys we'll be adding 7 pads labelled 1 through 7.

![Editing the pad in the footprint editor](https://cdn.hackclub.com/01a2b489-3e1a-7be8-ada6-646cd0ac7242/21-pad-properties.webp)

Then, you just manipulate the sizes of the pad and move them around to create your footprint. I've gone ahead and built a key footprint by using a bunch of squares and vectors, but just make your capacitive keys any shape you want, check your manufacturer's spacing limits and [Espressif's electrode layout guidance](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/pcb-layout-design.html). A big or irregular shape can also pick up a touch on the key next to it.

I'd also suggest iterating over your footprint if it doesn't fit your PCB nicely once you add it in.

![Finished footprint in the footprint editor](https://cdn.hackclub.com/01a2b489-4df7-7ab6-b840-6b98f7a28224/22-capacitive-keys-footprint.webp)

You should also add a courtyard, which lets the rules checker flag overlapping components, but if you're careful, you don't necessarily need it, but I'd highly suggest having one: You can add one by tapping the F.Courtyard layer and then drawing something onto it.

*The courtyard is the pink boundary around the footprint*

![Courtyard around the footprint](https://cdn.hackclub.com/01a2b489-5ba3-7182-87d4-fdcf7ffb8d06/23-capacitive-keys-courtyard.webp)

Next, you'll need to create your own footprint library to save this to because the default one is read only and you don't have write permissions for it.

So go "file -> new library" and just call it whatever. I call mine "Kai's Library" and once you save it (I would also name it something like "Capacitive Keys"), you'll notice it show up in your library on the left hand side if you search for it.

Then go back to your schematic editor and assign the footprint:

![Assigning the new footprint in the footprint selector](https://cdn.hackclub.com/01a2b489-6a6c-7cf1-b159-19a5109cf964/24-assign-capacitive-keys-footprint.webp)

Go back to the PCB editor, and then import it in using the update PCB from schematic:

![Importing the capacitive keys into the PCB editor](https://cdn.hackclub.com/01a2b489-7784-7891-8e70-0c58f0f3daaa/25-capacitive-keys-imported.webp)

### Designing the PCB

Now the first thing you want to do on your PCB is nicely lay out your components on the PCB, into the general shape you want it to look like. Print a 1:1 copy and check your fingers can reach the pads without touching the sliders. If using reverse-mount LEDs, check the footprint orientation and cutout in the 3D viewer. Press `F` to flip the footprint only if it's on the wrong face.

![Laying out the components in the PCB editor](https://cdn.hackclub.com/01a2b48f-6ebb-7d95-b51d-7daddb5f7fc7/26-pcb-layout.webp)

PCB design is a constantly iterative design process, so when laying out your board, routing it, etc, feel free to move stuff anytime. I would take advantage of the different grids you can use in KiCad to nicely align stuff, this board is mostly made with 1mm, 0.5mm and 0.25mm grids.

Now the first thing I'm actually going to do, is modify the net labels on my schematic so that it's easier to route the boards, and to reduce the amount of those straight blue lines/unrouted traces that we call ratsnest, intersecting:

![Re-wiring our MCU in the schematic editor](https://cdn.hackclub.com/01a2b48f-bd80-7c92-80c6-1f8b7d45a20e/27-mcu-rewired.webp)
![Updating the ratsnest](https://cdn.hackclub.com/01a2b48f-cba5-739f-96c6-68773da84cb3/28-pcb-ratsnest.webp)

When swapping pins, change the schematic first, recheck each pin's capabilities, update the PCB and update your firmware notes too.

Next, we'll add in our PCB board edge. Tap the edge.cuts layer on the right hand side, and then tap on the square or whatever shape you want your PCB. I'd suggest putting the USB-C receptacle of your MCU over the board edge so it's easy to plug in, and it'll be handy when you make the case for your keyboard. I'd also suggest rounding your edges, by tapping the outline, tapping "e" and then modifying the corner radius value so your board looks prettier:

![Adding the board edge in the PCB editor](https://cdn.hackclub.com/01a2b48f-db32-743a-8a8e-2931c1211c30/29-board-edge.webp)

### Route the first key

Now we get to actually route the board! Set the trace widths, via sizes and clearances in **Board Setup** to suit your fabricator and the current each connection will carry. Start with the touch keys while there's still lots of room.

1. Select `F.Cu`. Hover over pad 1 in your touch footprint and press `X`. Follow the thin ratsnest line for `TOUCH1` to the matching resistor pad. Click to place bends and click the destination pad to finish the track. Press Esc to leave the tool.
2. Start again at the other resistor pad. Route to the GPIO you recorded for key 1, GPIO13 in my Waveshare example. Check that both ratsnest lines disappear. If KiCad won't let you finish on a pad, check the net names in the schematic.
3. Repeat for the remaining keys. Keep touch traces short, separate from switching signals and away from the antenna. Follow Espressif's layout guidance for hatched ground around the sensors.
4. Route the switches, sliders and encoder if you added them. Follow each LED's data output to the next input. For a two-layer board, press `V` while routing and click to place a via when you need to move to `B.Cu`. A via connects the copper on the two sides.
5. Finish the power and ground connections. Refill copper zones with `B` if you're using them. Check the unconnected count before moving on.

![Starting to route the top layer](https://cdn.hackclub.com/01a2b491-ceb2-7063-9e9b-77ee6f333067/30-routing-started.webp)

I'm a bit of a perfectionist, so this is what my final board routing looks like:

![Finishing routing the top layer](https://cdn.hackclub.com/01a2b491-dd46-7138-abd0-0a6e59802739/31-routing-top-layer.webp)

![Finishing routing the bottom layer](https://cdn.hackclub.com/01a2b492-a5bb-71dc-a64d-4ba32783e322/32-routing-bottom-layer.webp)

![Final photo of the board routed](https://cdn.hackclub.com/01a2b492-b3a5-7f85-8cd5-15d4b5ee7cfb/33-routing-finished.webp)

### PCB Art and Finishing Touches!

Next, it is an absolute necessity to make our PCB look beautiful by adding art. We do this by moving to the silkscreen layer! F.Silkscreen is the front art, and B.Silkscreen is the back art.

The KiCad project manager window has an image converter which is really useful for converting your images to silkscreen!

![Top silkscreen on the PCB](https://cdn.hackclub.com/01a2b494-aad9-7e11-b02c-6c6425a029be/34-front-silkscreen.webp)

![Bottom silkscreen on the PCB](https://cdn.hackclub.com/01a2b494-b866-7aa5-b79c-be6e83faa14e/35-back-silkscreen.webp)

![3D viewer of our art on our PCB](https://cdn.hackclub.com/01a2b494-c7fc-726d-abaa-e5b290545ba5/36-silkscreen-3d.webp)

Next, we need to verify that our PCB is ready for manufacturing. We can test this by the "DRC" or design rules check in the top toolbar. So tap the button and check for errors:

![Running DRC in the PCB editor](https://cdn.hackclub.com/01a2b494-d510-70f3-bcf7-d9cd08fd8ec4/37-drc.webp)

Review each warning and fix errors and unconnected nets. Pay special attention to the LED cutouts. A board-edge clearance error can mean a cutter will remove some of a pad. Check the component drawing and your manufacturer's limits, correct the footprint or placement, refill zones and rerun DRC.

So if everything's good, we're onto the final steps!

### 3D Models

Let's add all the 3D models in for our components that don't have one yet. This will make it easier to design the case for our keypad, and will also let us take polished photos of our project. I've added all the 3D models [into the GitHub repository](https://github.com/KaiPereira/MIDI-Keypad/tree/master/PCB/models) for this tutorial, so go ahead and install the ones you need!

If you only have a couple of the component on your board, you should just tap the footprint, tap "e" and then go to the 3D model tab, and then add in the model and move it, for each footprint. But if you have quite a few of that footprint, I would suggest making a copy of the new footprint with the 3D model to your library and then just selecting it for all of that footprint on the board.

![Adding in the rotary encoder 3D model](https://cdn.hackclub.com/01a2b494-df5f-7b97-9ff4-d2d79fe64d92/38-rotary-encoder-3d-model.webp)

And just like that we're done our PCB!

![PCB is finished](https://cdn.hackclub.com/01a2b494-e9d8-7d3c-b607-ac5a66693c7d/39-pcb-finished.webp)

## Check your fabrication files

In the [KiCad PCB Editor](https://docs.kicad.org/10.0/en/pcbnew/pcbnew.html), choose **File → Plot**, select Gerber and include the copper, solder mask, silkscreen and `Edge.Cuts` layers for your board. Plot them and use **Generate Drill Files** for the holes. Open the outputs together in Gerber Viewer. Check the outline, pad openings, connector holes and any LED cutouts. Export a bill of materials from the schematic and check each part against your footprint choices.

That's the PCB design finished! Save the schematic, board, custom footprint library and GPIO list together. If you change the layout, repeat the checks and export fresh files.

## Test one touch key over USB

For this part you'll need an assembled, checked board and a USB data cable. Let's get one pad working before adding switches, lights or sliders.

1. Back up the board's current files. Follow the CircuitPython installation steps for the [Waveshare ESP32-S3-Zero](https://circuitpython.org/board/waveshare_esp32_s3_zero/) or [XIAO ESP32S3](https://circuitpython.org/board/seeed_xiao_esp32s3/). Wait for the `CIRCUITPY` drive.
2. Download the [CircuitPython library bundle](https://circuitpython.org/libraries) matching your installed major version. Copy its `lib/adafruit_midi` folder into `CIRCUITPY/lib`.
3. USB MIDI is [off by default](https://docs.circuitpython.org/en/latest/shared-bindings/usb_midi/) on these boards, because the chip only has room for a few USB devices at once. Save this as `boot.py` on `CIRCUITPY`, then press the board's reset button. It turns off the keyboard and mouse device to make room for MIDI.

   ```python title="boot.py"
   import usb_hid
   import usb_midi

   usb_hid.disable()
   usb_midi.enable()
   ```

4. Save the following as `code.py` on `CIRCUITPY`. `board.IO13` is GPIO13 on the Waveshare example. Change it to your pad's pin. For example, use `board.D0` **only if** you wired your XIAO pad to D0 (GPIO1). Keep your fingers off the pad while the board starts so it can measure the untouched value.

```python
import time
import board
import touchio
import usb_midi
import adafruit_midi
from adafruit_midi.note_on import NoteOn
from adafruit_midi.note_off import NoteOff

pad = touchio.TouchIn(board.IO13)
midi = adafruit_midi.MIDI(midi_out=usb_midi.ports[1], out_channel=0)
pressed = False

while True:
    touched = pad.value
    if touched != pressed:
        midi.send(NoteOn(60, 80) if touched else NoteOff(60, 0))
        pressed = touched
    time.sleep(0.01)
```

Open a MIDI monitor or a software instrument, select the board as its MIDI input and touch the first key. Look for one Note On for note 60, then one Note Off when you let go. Holding the key shouldn't send a stream of repeats. MIDI carries instructions, so you'll only hear sound if an instrument is listening.

If the key triggers by itself, temporarily add `print(pad.raw_value, pad.threshold)` inside the loop and watch the serial console. Compare readings with and without a finger. If they separate cleanly, set `pad.threshold` between the two ranges after creating `pad`. If they overlap, check the wiring and nearby signals first. See [TouchIn](https://docs.circuitpython.org/en/latest/shared-bindings/touchio/) and [Adafruit MIDI](https://docs.circuitpython.org/projects/midi/en/latest/) for more.

For more keys, keep a separate `pressed` value and note number for each pad. Compare your pin list with [my full project](https://github.com/KaiPereira/MIDI-Keypad) before adapting any of its extra controls.
