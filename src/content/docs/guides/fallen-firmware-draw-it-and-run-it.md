---
title: "Tamagotchi firmware: Draw it and run it"
description: "Turn pixel art into sprites for your pet, then upload the finished sketch and test all three buttons."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/fallen/blob/main/platform/app/frontend/guides/tamagotchi-firmware/draw-it-and-run-it.mdx"
license: none
ysws: fallen
topics: ["Hardware"]
tags: ["xiao esp32-c3", "arduino"]
category: "Tamagotchi"
order: 10
languages: ["C++"]
difficulty: intermediate
time: "1 hour"
build_next: [markdown-files]
imported: true
changed: rewritten
---

## Pet Sprites

This C++ firmware example targets the Seeed XIAO ESP32-C3. It finishes the sketch from [Set up the pet](/guides/fallen-firmware-set-up-the-pet/) and [Make it react](/guides/fallen-firmware-make-it-react/). First **delete the temporary empty `loop()`**, then paste the three blocks on this page at the bottom of the sketch, in order. A sketch with two `loop()` functions will not build.

Create 1-bit sprites for the pet using [draw-to-bit](https://draw-to-bit.vercel.app/), which exports pixel art as C byte arrays.

You need at least a few expressions so the sprite reflects the pet's stats. Example 16x16 sprites:

```cpp
// Example: Happy face (all stats above 50)
const unsigned char PROGMEM petHappy[] = {
  0b00000000, 0b00000000,
  0b00011111, 0b11111000,
  0b00100000, 0b00000100,
  0b01000000, 0b00000010,
  0b01001100, 0b00110010,
  0b01001100, 0b00110010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b01000100, 0b00100010,
  0b01000011, 0b11000010,
  0b01000000, 0b00000010,
  0b00100000, 0b00000100,
  0b00011111, 0b11111000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000
};

// Example: Sad face (any stat below 30)
const unsigned char PROGMEM petSad[] = {
  0b00000000, 0b00000000,
  0b00011111, 0b11111000,
  0b00100000, 0b00000100,
  0b01000000, 0b00000010,
  0b01001100, 0b00110010,
  0b01001100, 0b00110010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b01000011, 0b11000010,
  0b01000100, 0b00100010,
  0b00100000, 0b00000100,
  0b00011111, 0b11111000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000
};

// Example: Neutral face (everything else)
const unsigned char PROGMEM petNeutral[] = {
  0b00000000, 0b00000000,
  0b00011111, 0b11111000,
  0b00100000, 0b00000100,
  0b01000000, 0b00000010,
  0b01001100, 0b00110010,
  0b01001100, 0b00110010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b01000111, 0b11100010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b00100000, 0b00000100,
  0b00011111, 0b11111000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000
};

// Example: Sleeping face (closed eyes)
const unsigned char PROGMEM petSleep[] = {
  0b00000000, 0b00000000,
  0b00011111, 0b11111000,
  0b00100000, 0b00000100,
  0b01000000, 0b00000010,
  0b01001111, 0b01110010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b01000011, 0b11000010,
  0b01000000, 0b00000010,
  0b01000000, 0b00000010,
  0b00100000, 0b00000100,
  0b00011111, 0b11111000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000,
  0b00000000, 0b00000000
};
```

**Notes:**

- `const unsigned char PROGMEM` stores the bitmap in flash instead of RAM. See [`PROGMEM`](https://docs.arduino.cc/language-reference/en/variables/utilities/PROGMEM/).
- Each row is two bytes (16 bits = 16 pixels wide). A `1` bit lights up that pixel; a `0` bit leaves it dark.
- Four example expressions are defined above. Replace them with your own sprites from [draw-to-bit](https://draw-to-bit.vercel.app/): set the grid to 16 by 16, draw, choose the PROGMEM (C) output and copy it. Keep the array names the same as above, or change them in `render()` too.
- `render()` uses the happy, sad and neutral faces. `petSleep` is left for you: try showing it for a moment after the sleep button is pressed.

<details>
<summary>Can I make the pet sprite bigger?</summary>

Yes. Use a larger bitmap (e.g., 32x32) and update the `drawBitmap()` dimensions to match. Larger sprites use more flash and screen space.

</details>

## Display Function (OLED Rendering)

Draws the sprite and stat bars. Sprite selection is based on current stats.

```cpp
void drawBar(int x, int y, int value);

void render() {
  display.clearDisplay();

  // Choose the right sprite based on pet stats
  const unsigned char* sprite;
  if (pet.hunger < 30 || pet.happiness < 30 || pet.energy < 30) {
    sprite = petSad;
  } else if (pet.hunger > 50 && pet.happiness > 50 && pet.energy > 50) {
    sprite = petHappy;
  } else {
    sprite = petNeutral;
  }

  // Draw the pet sprite (centered horizontally, near the top)
  display.drawBitmap(56, 2, sprite, 16, 16, SSD1306_WHITE);

  // Draw stat bars below the pet
  display.setTextSize(1);

  display.setCursor(0, 24);
  display.print("HUN ");
  drawBar(24, 24, pet.hunger);

  display.setCursor(0, 34);
  display.print("HAP ");
  drawBar(24, 34, pet.happiness);

  display.setCursor(0, 44);
  display.print("ENG ");
  drawBar(24, 44, pet.energy);

  // Button labels at the bottom
  display.setCursor(0, 56);
  display.println("[Feed] [Play] [Sleep]");

  display.display();
}

// Draws a stat bar: empty rectangle with a filled portion based on value (0 to 100)
void drawBar(int x, int y, int value) {
  int barWidth = 100;
  int barHeight = 6;
  int fillWidth = map(value, 0, 100, 0, barWidth);

  display.drawRect(x, y, barWidth, barHeight, SSD1306_WHITE);       // outline
  display.fillRect(x, y, fillWidth, barHeight, SSD1306_WHITE);      // filled portion
}
```

**Notes:**

- The sprite is chosen by `if/else`: any stat below 30 = sad, all above 50 = happy, otherwise neutral.
- [`display.drawBitmap()`](https://learn.adafruit.com/adafruit-gfx-graphics-library/graphics-primitives) draws a 1-bit bitmap. `56, 2` centers the 16px sprite on the 128px-wide screen.
- `drawBar()` draws an outline with [`drawRect()`](https://learn.adafruit.com/adafruit-gfx-graphics-library/graphics-primitives) and fills it proportionally with `fillRect()`.
- [`map()`](https://docs.arduino.cc/language-reference/en/functions/math/map/) scales the stat value to the bar's pixel width.
- `display.display()` pushes the buffer to the OLED.

<details>
<summary>Why do we clear and redraw every frame?</summary>

The SSD1306 uses a framebuffer. Without clearing first, old pixels remain and overlap new content. The clear → draw → display pattern is standard for frame-based rendering.

</details>

## Main Loop

[`loop()`](https://docs.arduino.cc/language-reference/en/structure/sketch/loop/) runs repeatedly after `setup()` finishes. It reads input, updates state, and redraws the display.

```cpp
void loop() {
  checkButtons();       // 1. Read input
  updatePet();          // 2. Update state over time
  handleScreenLogic();  // 3. Process actions
  render();             // 4. Display results
  delay(100);           // 5. Short pause
}
```

**Loop order:**

![Loop](https://cdn.hackclub.com/019d7810-8bbf-7712-9a8b-22c9e8d7c17f/image_1.png)

1. **Input**: Read buttons, set `currentScreen`.
2. **Update**: Decay stats based on elapsed time.
3. **Logic**: Execute the selected action (feed/play/sleep), return to main.
4. **Render**: Draw the frame.
5. **Pause**: `delay(100)` limits refresh rate while keeping input responsive.

<details>
<summary>What is a game loop?</summary>

This is a standard game loop pattern (input → update → render), common in interactive programs.

</details>

## Upload and Play

You need the finished hardware for this step: your assembled board, or the XIAO, screen and three buttons wired the same way on a breadboard.

1. Plug the XIAO into your computer with a USB-C data cable.
2. Under **Tools**, check that the board is `XIAO_ESP32C3` and that **Port** is set to your board's port, as in [Set up the Arduino IDE](/guides/fallen-firmware-set-up-the-arduino-ide/#select-the-board-and-port).
3. Click **Upload** (the right arrow button) and wait for the output panel to report that it finished.

The screen shows `Tamagotchi Init...` for a second, then your pet with three bars. Every 5 seconds each bar drops a little. Press the left button to feed (hunger goes up), the middle button to play (happiness goes up, energy goes down) and the right button to sleep (energy goes up). Leave it alone until a stat drops below 30 and the face turns sad.

If something goes wrong:

- **The upload fails or no port appears:** try another USB-C cable (some only charge) or another USB port. Then unplug the board, hold **BOOT** while plugging it back in, let go, choose the port and upload again. Press **RESET** afterwards if the program does not start by itself.
- **The build fails:** read the first error in the output panel. A "redefinition" error usually means a block was pasted twice or the temporary `loop()` is still there.
- **It uploads but the screen stays blank:** check the screen's wiring and the `0x3C` address, as described in [Set up the pet](/guides/fallen-firmware-set-up-the-pet/#setup-function).
- **A button does nothing or does the wrong thing:** check the `BTN_` pin labels against your schematic.

The pet lives only in the board’s memory, so resetting the board starts a new one. When you have it running, [write a README](/guides/markdown-files/) to document and share your project.

## What's next

- **Get the board made:** [What the JLCPCB order settings mean](/guides/jlcpcb-order-settings/) shows you how to send your files to a factory.
- **Give it a case:** [Design a case](/guides/design-a-case/) shows you how to draw one around your board and 3D print it.
