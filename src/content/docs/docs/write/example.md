---
title: A complete example
description: A whole small guide, with notes on why each part is written the way it is. Copy it as a starting point.
---

You've read the rules, and now you'd like to see one guide that follows all of them. Here it is, top to bottom. Copy the file, change the words, and you have a working start. The notes under it explain why each part is written the way it is.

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

## Why it looks like this

The front matter, between the two `---` lines, tells the site what the guide is. The build needs `title`, `topics`, `difficulty` and `time`. The `description` isn't required, but it's what shows on the guide's card, so write one. The [fields page](/docs/write/front-matter/) covers every field.

The opening says what the reader will have at the end and why that's worth the time, in two sentences. The picture under it shows the finished project.

"What you need" comes before step one on purpose. Imagine your reader at step 3, with the LED in their hand, finding out they never had a resistor. Anything a beginner might not know gets a link to a guide that explains it.

Each step has a numbered heading, says what to do, and ends with what the reader should see. The code block names the file it goes in. If what they see doesn't match, they know to look back one step.

The callout is for the one mistake most people make. One or two in a guide is plenty. Put one on every step and nobody notices any of them.

The video link sits inside a sentence, so the sentence stays and the player appears under the paragraph. On a line of its own, it would become the player. The [media page](/docs/write/media/) has the details.

Test it lets readers check their work, What's next sends them somewhere, and Credits names anyone whose work you used.

One more thing. `VIDEO_ID`, `./led-on.png` and the breadboard link are placeholders. Replace them before you open the pull request, or your reader gets a broken video, a missing picture and a page that doesn't exist.

## What this doesn't cover

It's a guide that builds something. A guide that explains an idea, like how Git commits work, has other sections, and [Start from a template](/docs/write/templates/) shows them. And it's short on purpose. A real guide for a bigger project has more steps, but each one still follows the same pattern: what to do, then what you should see.
