---
title: A complete example
description: A whole small guide, line by line, with notes on why each part is written the way it is. Copy it as a starting point.
---

This is a complete, short guide. Read it next to the file it describes. Copy the file, change the words, and you have a working start.

````md
---
title: "Blink an LED"
description: "Make a light flash on and off with a microcontroller and one line of code."
type: guide
authors:
  - name: "Orpheus"
    github: "orpheus"
ysws: forge
topics: ["Hardware"]
languages: ["Python"]
difficulty: beginner
time: "30 minutes"
last_checked: 2026-12-18
---

## What you'll build

A red LED that blinks once a second. It's the "hello world" of hardware: once it works, every other project is the same idea with more parts.

![the LED glowing on a breadboard](./led-on.png "The LED after step 3")

## What you need

- A microcontroller with MicroPython (a Pico or similar)
- One red LED and a 220 ohm resistor
- Two jumper wires and a breadboard

Not sure what a breadboard is? Read [the breadboard basics guide](/guides/breadboard-basics/) first.

## Steps

### 1. Wire the LED

Put the LED's long leg in pin 15 and the short leg through the resistor to a GND pin.

### 2. Write the code

Create `main.py` and paste this:

```python title="main.py"
from machine import Pin
from time import sleep

led = Pin(15, Pin.OUT)
while True:
    led.toggle()
    sleep(1)
```

### 3. Run it

Save the file and run it. You should see the LED turn on and off once a second.

:::caution
If the LED stays dark, check that the long leg is on the pin, not the GND side.
:::

## Watch it being built

Watch [the full wiring walkthrough](https://youtu.be/VIDEO_ID) if a step is unclear.

## Test it

Change `sleep(1)` to `sleep(0.2)`. The LED should flash five times faster.

## What's next

Try two LEDs that take turns. The site adds "What to build next" cards for other guides by itself.

## Credits

The wiring diagram is adapted from the MicroPython docs, used with thanks.
````

## What each part is for

- **The front matter** (between the two `---` lines) tells the site what the guide is. `title`, `description`, `topics`, `difficulty`, `time` and `last_checked` are the ones the build insists on. The [fields page](/docs/write/front-matter/) explains each one.
- **The opening** says what the reader makes and why it's worth it, in two sentences. The picture under it shows the finished project, with a caption.
- **What you need** lists everything before step one, and links a beginner guide for anything they might not know.
- **Each step** has a numbered heading. Its text says what to do. The code block says which file it goes in. The last line of the step tells the reader what they should see.
- **The callout** is for the one mistake most people make. Use one or two per guide, not one per step.
- **The video link** on its own line plays inside the page. Put a sentence around the link instead, and the sentence stays while the video appears under it. See [pictures, videos and files](/docs/write/media/).
- **Test it** lets readers check they did it right, and **What's next** sends them somewhere useful.
- **Credits** names anyone whose work you used.

The `VIDEO_ID` and the picture paths in the example are placeholders. Replace them with real ones before you open a pull request, or the build and the checklist will catch them.
