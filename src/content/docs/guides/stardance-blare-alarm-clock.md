---
title: "Build your own BLARE alarm clock"
description: "Design and build a BLARE alarm clock: plan the parts, draw the PCB in KiCad, model the case in Onshape and write the ESP32-C3 firmware."
type: guide
authors:
  - name: "Hack Club"
source: "https://blare.hackclub.com/docs/getting-started"
license: none
ysws: stardance
topics: ["Hardware", "CAD"]
category: "Projects"
languages: ["C++"]
tags: ["esp32", "xiao", "kicad", "onshape", "alarm clock", "pcb", "cad", "xiao esp32-c3"]
difficulty: intermediate
time: "8 hours"
finish: false
changed: improved
---

## Getting started

In this guide you design and build your own alarm clock, from the first idea to the code that wakes you up. It was first written for BLARE, a Hack Club program that has ended, so you buy the parts yourself now.

:::caution[The alarm code is new]
The code in the Firmware section was added later, and nobody has tested it on a finished clock yet. If something doesn't work on yours, please [report it](https://github.com/hackclub/workshops/issues).
:::

### What you'll build
A fully functional alarm clock to help get you out of bed in the morning, including:
- A custom PCB
- Custom case with a screen and controls
- Code to get your alarm clock up and running

### Shopping list
This is the full kit BLARE used. The clock in this guide only needs 4 of the switches and keycaps, and no diodes; the rest are for a design with more keys. Compare a few shops, because prices differ a lot:

- 1x [Seeed XIAO ESP32C3](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started)
- 12x [MX-Style Keyboard Switches](https://cdn.shopify.com/s/files/1/0565/8070/2297/files/SPEC-KS-3Y10B050NW-X1-Yellow_Switch.pdf?v=1675841028)
- 12x White Blank DSA Keycaps
- 12x Through-Hole [1N4148 Diodes](https://www.vishay.com/docs/81857/1n4148.pdf)
- 1x 2.25in TFT Screen
- 1x 3.3V Piezo Buzzer
- 1x 2.54mm 8 Pin Male Header (For connecting your screen)
- 8x 20cm Female-Female Jumper Wires (For connecting your screen off of the pcb)
- 8x [M3x5x4 Heatset Inserts](https://www.aliexpress.us/item/2255800046543591.html)
- 4x M3x8mm Screws
- 4x M3x16mm Screws

![BLARE-kit](https://cdn.hackclub.com/01a297aa-4933-715f-97d2-f7726fa58969/BLARE-kit.jpg)

If you ever get stuck, ask in the [#blare](https://hackclub.enterprise.slack.com/archives/C0BC47NPFT9) channel on the [Hack Club Slack](https://slack.hackclub.com/).

### Prerequisites
You need a computer that runs KiCad, a soldering iron, and a 3D printer or someone who can print for you. The guide explains each step, but it's easier if you've soldered something small and changed an Arduino sketch before.

### Next Steps
Start by planning out what you want to build. The Planning section below covers it.

## Planning

In this step, we're going to get a vision of what you want to make: what features you want to add, what parts you want to use, and how you want your clock to look.

Make it a weird shape, add a cool feature, or just make it really polished! The point is that you should know what you want to make ahead of time, you can always adjust this along the way.

Start by writing down what you want your clock to do, display the time, use a code to turn off in the morning, play custom tunes, whatever! Once you have an idea of what features you want, lay out the parts you'll use to make it happen. These are the parts from the shopping list:
- Seeed XIAO ESP32C3
- 2.25in TFT display
- 12 Keyboard Switches and Keycaps, with diodes if you need a matrix
- A 3.3V Buzzer for your alarm
- Some wiring so your screen can be off the pcb
- Some screws and heatset inserts for assembly


You can always add other parts, such as an actual speaker, light, touchscreen, whatever!

### Budgeting GPIOs

This can be a very tricky part, so I encourage you to not get too hung up here, and if you get confused, just move on to the pcb! You'll figure it out as you go.

Your ESP32 has 11 GPIO pins, that means you have 11 pins to use for input and output on your clock:

- 1 for the buzzer
- 4 for your screen (more info below)
- Rest for your keyswitches

After your buzzer and screen, you have 6 pins left for your keyswitches. This translates to 6 keys wired straight, or 9 keys in a matrix. The clock in this guide uses 4 keys, each wired straight to its own pin.

Your screen is one place where you can make some optimizations, here's a rundown of the pins:

- GND - Ground
- VCC - Supply voltage, connect to 3.3V (Not VBUS, that's 5V)
- SCL - Serial Clock, SPI clock line, used to synchronize data transfer. Labelled SCLK or SCK on most devices. Connect to a GPIO.
- SDA - Serial Data, data going from your MCU to the display, labelled MOSI on most devices. Connect to a GPIO.
- RST - Reset pin, pull to LOW to reset the display, to save a pin, just connect to 3.3V.
- DC - Data/Command, tells the display if the incoming byte is a command or pixel data. Connect to a GPIO.
- CS - Chip Select, enables the display on the SPI bus, and also necessary for some bootup stuff. Connect to GPIO.
- BL - Backlight, powers the LED backlight this pin is active low on this screen, so the light is on when the pin is connected to GND. Connect to a GPIO if you want to switch the light from code, or to GND to keep it on.

## Designing your PCB

### Setup
For this guide we're going to be using [KiCad](https://www.kicad.org), which is an open source PCB designer tool.

KiCad comes with a bunch of libraries of common components, but not all are included. For this guide, we'll have to download the symbol and footprint for our Seeed Studio Xiao ESP32C3, go to [the Seeed docs page](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started), and near the bottom, download the KiCad Footprints and KiCad SCH Symbols.

Once you have those downloaded, open KiCad and make a new project. `File - New Project`

Now we can tell KiCad about those new symbols and footprints we downloaded. Go to the Manage Symbol Libraries tab `Preferences - Manage Symbol Libraries...` and add a new row linked to your `Seeed_Studio_XIAO_Series.kicad_sym` file. Do the same in the Footprint Libraries tab, add a new row linked to `Seeed_Studio_XIAO_Series.pretty`.

### Drawing the schematic

**Note before we start** - Make sure you're not following this guide 1:1, you should have something unique about your clock, could just be something as simple as a unique layout, but if you find yourself copying directly, stop yourself!

The schematic of a PCB is what defines all the different connections of your PCB, so we're going to start with it first!

First, open up KiCad and create a new project, then click on the `Schematic Editor` button:

![schematic-editor](https://cdn.hackclub.com/01a297aa-49d1-705b-835c-14346f1ac974/schematic-editor.webp)

This should open up the schematic editor. Once you're in, press the A key on your keyboard. This should open up a menu where you can add components. Search for the following and add them:

- `XIAO-ESP32-C3-SMD` (This will be our microcontroller!) (Ignore the SMD, it's the same for both!)
- `SW_Push` (this will be our switch! copy this 4 times)
- `Buzzer` (self explanatory)
- `Conn_01x08_Pin` (This will be our screen!)
- `MountingHole` (Holes for our screws, copy this 4 times)

After, your schematic should look something like this:

![schematic-unwired](https://cdn.hackclub.com/01a297aa-4a42-761f-8ccb-71c706a7fc28/schematic-unwired.png)

Next, we need to actually wire these components together! To do so, press the `W` key on your keyboard. This should make a green wire start to appear.

![schematic-wired](https://cdn.hackclub.com/01a297aa-4ad8-73c0-b1f0-4cd8cf69e26a/schematic-wired.png)

These are the same connections as a table. The code at the end of this guide uses exactly these pins:

| XIAO pin | Connects to |
| --- | --- |
| D0 | Key 1, other side to GND |
| D1 | Key 2, other side to GND |
| D2 | Key 3, other side to GND |
| D3 | Key 4, other side to GND |
| D4 | Screen DC |
| D5 | Screen CS |
| D6 | Screen BL |
| D7 | Buzzer +, other side to GND |
| D8 | Screen RST |
| D9 | Screen SCL |
| D10 | Screen SDA |
| 3V3 | Screen VCC |
| GND | Screen GND |

A few tips for drawing it:

* To get the GND and +3V3 symbol, press `P` and search for it!
* To get the labels, like SCL and SDA, press `L` and type what you want to name it! Labels are kinda like wireless connections, and they make it much easier to keep a clean schematic!
* Press `R` to rotate components
* Press `Q` over pins to mark them as "no-connect" with a little x

**Note** - I connected all of my display wires to GPIO pins because I had enough, if you're using more switches and find yourself running out of GPIO, you can connect BL to GND and RST to 3.3V.

Once all the components are connected, we can start assigning footprints to the symbols we have here. Footprints are what gets physically drawn on the PCB. To do this, click the `Run footprint assignment tool` in the top right.

![footprintassign](https://cdn.hackclub.com/01a297aa-4bcf-74d2-a36f-0add766f27ac/footprintassign.png)

This should open up a window where you can assign different footprints to your components! Assign them based on the image below:

![footprint-assign](https://cdn.hackclub.com/01a297aa-4c68-76a0-82ed-ff066f57bc52/footprint-assign.png)

Once you're done, you can hit apply & save schematic. We're now officially done with the schematic! Onto making the physical PCB itself:

### Route the PCB

Go back to KiCad project page, and hit the `PCB Editor` button. Once the PCB editor is open, hit the `Update PCB from schematic` button in the top right:

![updatepcb](https://cdn.hackclub.com/01a297aa-4cf7-77d0-b9f0-1ee041625011/updatepcb.png)

It should have dumped all the components on the page. Right click the ESP32, buzzer, and 8 pin connector, and click "flip side". This should flip the footprint to the other side - this means when soldering, the keyswitches will be on the front of the pcb, and the rest will be on the back (inside the case)

After that, arrange all the components like so:

![pcb-unrouted](https://cdn.hackclub.com/01a297aa-4d89-7975-b069-fe5782f0a336/pcb-unrouted.png)

Now it's time to route the PCB! Hit X on your keyboard and hit any pad with a blue line coming off it. It should dim the entire screen and show you where to go. Route the PCB like so:

![pcb-routed](https://cdn.hackclub.com/01a297aa-4e2a-7d01-a742-0d0c08d23f66/pcb-routed.png)

(to get the blue lines, change the layer on the right from `F.Cu` to `B.Cu`, or press `V`!)

Our PCB is almost done, but we need one final step; we need to actually define the size of the board! Head on over to `Edge.cuts`, and draw a rectangle outline for our board:

![pcb-boxed](https://cdn.hackclub.com/01a297aa-4ea8-7adc-a265-cb0eb795af45/pcb-boxed.png)

(you can use the `Measure Tool` on the right sidebar to see the size of your pcb! Make sure it's under 100mm in both directions)

### Finishing up

After I'm happy with my routing, I like to make some small changes to help make my board more polished and unique! For this board, I just rounded the corners and did some edits to the silkscreen.

![pcb-finished](https://cdn.hackclub.com/01a297aa-4f4e-7d30-b309-270e720e2a5a/pcb-finished.png)

(PS: You can hit the `3D Viewer` button in the top right(ish) for a cool view of your pcb!)

![pcb-render](https://cdn.hackclub.com/01a297aa-4fe3-7a05-847f-c4cb92c1cb9f/pcb-render.png)

Some of your footprints might not automatically have 3d models associated with them, to add one, go to the footprint properties (Right Click - Properties, or `E`), `3D Models` tab, then find your model in the file explorer.

You can find 3D models in many places, my favorite is [grabcad](https://grabcad.com/library), just search for what you need and sort by popular!

* Note - I'm SMD soldering my XIAO, so it's sitting right on the board, if you're using header pins to solder yours, it will sit a bit further away from the board.

### Exporting

Once you're happy with your pcb, it's time to export the files!

Files you'll need:
- `.kicad_pcb` - PCB design file
  - In project source file
- `.kicad_sch` - Schematic design file
  - In project source file
- `.kicad_pro` - Kicad project file
  - In project source file
- `Gerber` files - How you'll make your pcb! PCB manufacturers like JLCPCB take a .zip file of your gerbers to know how to make your pcb. 
  - `File - Fabrication Outputs - Gerbers - Generate Drill Files and Plot`
- `.step` of pcb - 3D model
  - `File - Export - STEP`


If everything was done correctly, you are now officially done with the PCB!

## CAD

### Prep
For this guide, I'm going to be using [Onshape](https://cad.onshape.com), a free browser-based CAD software. The process is almost the same in any CAD software though.

Before we start, download step files of the components you're using in your clock, in this example that's:
- [TFT Display](https://github.com/destroyer796/BLARE-Alarm-Clock/blob/main/Display/Display%20with%20pins.step)
- Your PCB!

For any other files, such as step files, dimensions, or pcb footprints, check out [this repo](https://github.com/destroyer796/BLARE-Alarm-Clock)

### Creating a new document
1. Click the `Create` button in the top left corner of the home page.
![onshape-create](https://cdn.hackclub.com/01a297aa-5077-735f-91b0-90bce6129222/onshape-create.webp)

2. Select `Document` from the dropdown.
3. Give it a name.
4. Click `OK`.
![Onshape-document](https://cdn.hackclub.com/01a297aa-5132-7cd2-b4c7-cf1123363bf7/Onshape-document.webp)

A new document opens with two default tabs at the bottom: a `Part Studio` and an `Assembly`. You’ll use both.

### Importing into Onshape

1. In your Onshape document, click the `+` button in the bottom left corner of the screen.
2. Select `Import`.
3. Choose the `.step` file for your part.
4. Onshape will process it and add a new tab to your document. Repeat for each component you add.

Once imported, your parts appear as 3D models you can view and reference.

### Understanding Part Studios vs Assemblies

Onshape has two main workspace types and it’s important to know the difference:

- `Assembly`: where you combine multiple parts together and check how they fit. Your imported PCB lives here.
- `Part Studio`: where you actually model and design new parts. You’ll build your case here.

You **cannot** model new geometry in an Assembly. You need a Part Studio for that.

### Step 1: Setting up your Document

**Quick note before we start** - Make sure you're not following 1:1! Your case needs to be unique!

1. Create a new document
2. Using the `+` in the bottom left, import your components: PCB with components, display, etc. This may take a minute to load. I like to click, `Combine in a single Part Studio` to simplify things a bit.
3. Click on the PCB file highlight the whole thing, and use the `Composite Part` tool to make a single part you can import to the Assembly tab. Name this something like `PCB`.

![CAD-composite](https://cdn.hackclub.com/01a297aa-51a0-77c0-9446-d866a71f28dd/CAD-composite.png)

4. In your Assembly tab, insert your screen and PCB so you can build around them. From there, move them around to where you want them to be relative to each other, I used fastened mates here.

![CAD-Layout](https://cdn.hackclub.com/01a297aa-5230-7f34-ac97-fdcdb4eddceb/CAD-Layout.webp)

5. Once you've laid out the PCB and the display how you'd like them to be in the clock, search for the tool `Create Part Studio in context` to open a new part studio with the parts we just imported as context. 

![CAD-context](https://cdn.hackclub.com/01a297aa-52b3-7cf0-ad89-ac82042f985a/CAD-context.webp)

This opens a new part studio where you can see the screen and the PCB while you draw the walls.

### Step 2: Making the Walls

1. Create a sketch on the same plane as the bottom of the display, this will serve as the base sketch for our case.

![CAD-emptysketch](https://cdn.hackclub.com/01a297aa-5324-78e0-9209-871782f58021/CAD-emptysketch.webp)

2. Using the `Corner rectangle` and `Dimension` tools, draw 2 rectangles, one offset from the PCB by at least 0.5mm (use the `Project` tool to use the PCB's geometry as a reference!), and one offset from that for the walls. I did 8mm on all sides, except for the screen I did 3mm away from the front of the screen.

![CAD-1](https://cdn.hackclub.com/01a297aa-53a9-7db1-a956-01e8fede9f9f/CAD-1.webp)

3. Using the `Extrude` tool, first extrude the base down 3mm, then the walls up by 33mm.

![CAD-2](https://cdn.hackclub.com/01a297aa-548f-7f5d-b234-fda41736feeb/CAD-2.webp)
![CAD-3](https://cdn.hackclub.com/01a297aa-5514-73aa-8b76-78c990060454/CAD-3.webp)

4. Now we have a rough case, but there's no mounting for our display yet. Make a new sketch (or use the old one if you want) on the bottom of the case. Using some rectangles, create a slot that the display can slide into, leave at least 0.5mm tolerance.

![CAD-4](https://cdn.hackclub.com/01a297aa-55a1-7372-b987-b8f4d62f91ef/CAD-4.webp)

### Step 3: PCB Supports

1. Now we're gonna make the support posts for the PCB. Make another sketch on the bottom of the case (or in the same one if you want), and use the `Center point circle` tool to make some 4.6mm diameter circles with the same center point as the holes on your pcb, this will fit our heatset inserts so we can screw the pcb down. (Pro tip: Use the `Equal` constraint to make all the circles the same size!) Then make some rectangles around these circles, these will be the support posts.

![CAD-5](https://cdn.hackclub.com/01a297aa-5622-7400-8a3b-ccbc407e0089/CAD-5.webp)

2. Extrude these posts up to the bottom of the pcb (You can use the `Up to face` feature in the extrude tool to make this exact!), leaving the holes.

![CAD-6](https://cdn.hackclub.com/01a297aa-569d-7f89-8496-c2c7f38a3e04/CAD-6.webp)

### Top Plate

1. Make some holes on the top of the case for some heatset inserts, this is how the top-plate will mount.

![CAD-8](https://cdn.hackclub.com/01a297aa-573e-78d7-a958-0700911ff6e4/CAD-8.webp)

2. Next make a quick sketch for your top-plate, make some 3.2mm holes for the screws to go through, and a rectangle cutout for the keyswitches, this should be offset at least 2mm from the keyswitches. Then just extrude that up by 3mm! Make sure you select `New` in your extrude tool. The top of the plate should be about the same height as the top of your keyswitch body.

![CAD-9](https://cdn.hackclub.com/01a297aa-57cb-7759-bea9-a1145a409184/CAD-9.webp)
![CAD-10](https://cdn.hackclub.com/01a297aa-5871-7e9b-be25-353e8760cc33/CAD-10.webp)

### Display, USB, and Buzzer Cutouts

1. Now all you have left is a few simple cutouts. Make a cutout for your display:

![CAD-13](https://cdn.hackclub.com/01a297aa-58e9-7767-8896-ee3552b23398/CAD-13.webp)

2. USB Port:

![CAD-15](https://cdn.hackclub.com/01a297aa-5966-75bb-a62b-d73049c4cedd/CAD-15.webp)

3. And some holes for your buzzer noise to escape:

![CAD-18](https://cdn.hackclub.com/01a297aa-59d7-7da2-8ae0-d0e49fe6a37e/CAD-18.webp)

### Step 6: Finishing Up

1. Now's when you should do any cosmetic changes, like adding some fillets, chamfers, text, whatever. You should also add some color! You can change the color of your parts by navigating to the parent part studio for them (The one you imported at the start), then right click on the part in the `Parts` tab on the left panel, then selecting `Edit appearance` and choosing whatever color you want. You then have to create a new version by selecting the `Create version` button on the left sidebar, it has a little blue plus on it. This will update the Assembly so it has your changes.

2. Now just export your design, right click on your Assembly tab, click `Export`, change the format to `STEP`, and export it with whatever name you want. Make sure you add this to your GitHub!

## Firmware

Time to make it an alarm clock. The code gets the time over Wi-Fi, shows it on the screen, and beeps when it's time to get up. We'll use the **Arduino IDE**, which you can [download here](https://www.arduino.cc/en/software/).

### Set up the Arduino IDE

1. Follow the "Software Preparation" steps in the [Seeed docs](https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/) to add the ESP32 boards.
2. Choose **XIAO_ESP32C3** as the board, and the port your board is on.
3. Open the Library Manager and install **Adafruit ST7735 and ST7789 Library** and **Adafruit GFX Library**. If it asks to install other libraries they need, choose **Install All**.

### Test the screen first

Start with only the screen, so you know the wiring is right before you add more. The screen is 284x76 pixels, which is an unusual size, so the code needs a small extra class to set the offsets.

Upload this sketch:

```cpp title="screen-test.ino"
#include <Adafruit_GFX.h>
#include <Adafruit_ST7789.h>
#include <SPI.h>

#define TFT_DC   D4
#define TFT_CS   D5
#define TFT_BL   D6
#define TFT_RST  D8
#define TFT_SCLK D9  // labeled SCL on the screen
#define TFT_MOSI D10 // labeled SDA on the screen

// This screen has an unusual size, so we need to set its offsets ourselves
class ClockScreen : public Adafruit_ST7789 {
public:
  ClockScreen(int8_t cs, int8_t dc, int8_t mosi, int8_t sclk, int8_t rst)
    : Adafruit_ST7789(cs, dc, mosi, sclk, rst) {}
  void setOffsets(uint8_t col, uint8_t row) {
    _colstart = _colstart2 = col;
    _rowstart = _rowstart2 = row;
  }
};

ClockScreen tft(TFT_CS, TFT_DC, TFT_MOSI, TFT_SCLK, TFT_RST);

void setup() {
  pinMode(TFT_BL, OUTPUT);
  digitalWrite(TFT_BL, LOW); // LOW turns the backlight on

  tft.init(76, 284);
  tft.setOffsets(82, 18);
  tft.invertDisplay(false);
  tft.setRotation(1); // use 3 if the picture is upside down
  tft.fillScreen(ST77XX_BLACK);

  tft.setTextColor(ST77XX_WHITE);
  tft.setTextSize(6);
  tft.setCursor(0, 0);
  tft.print("Hello");
}

void loop() {
}
```

You should see "Hello" on the screen. If the screen stays dark, change `LOW` to `HIGH` in the backlight line, and check the wires against the table above.

### Know the drawing functions

These are the ones you'll use most when you design your own clock face:

```cpp
tft.print("text");                       // writes text at the cursor
tft.setCursor(x, y);                     // 0, 0 is the top left corner
tft.setTextSize(2);                      // try 1, 2, 3 and so on
tft.fillScreen(ST77XX_BLACK);            // clears the whole screen
tft.drawRect(x, y, width, height, ST77XX_WHITE); // an empty rectangle
tft.fillRect(x, y, width, height, ST77XX_WHITE); // a filled one
```

### Write the alarm clock

Here is the whole clock. Make a new sketch, paste it in, and change the three lines at the top: your Wi-Fi name, your Wi-Fi password and your time zone. You can find the text for your time zone in [this list](https://github.com/nayarsystems/posix_tz_db/blob/master/zones.csv).

```cpp title="alarm-clock.ino"
#include <Adafruit_GFX.h>
#include <Adafruit_ST7789.h>
#include <SPI.h>
#include <WiFi.h>
#include <time.h>

const char* WIFI_NAME = "your Wi-Fi name";
const char* WIFI_PASSWORD = "your Wi-Fi password";
const char* TIME_ZONE = "EST5EDT,M3.2.0,M11.1.0"; // New York

#define TFT_DC   D4
#define TFT_CS   D5
#define TFT_BL   D6
#define BUZZER   D7
#define TFT_RST  D8
#define TFT_SCLK D9
#define TFT_MOSI D10

const int KEYS[4] = {D0, D1, D2, D3};

class ClockScreen : public Adafruit_ST7789 {
public:
  ClockScreen(int8_t cs, int8_t dc, int8_t mosi, int8_t sclk, int8_t rst)
    : Adafruit_ST7789(cs, dc, mosi, sclk, rst) {}
  void setOffsets(uint8_t col, uint8_t row) {
    _colstart = _colstart2 = col;
    _rowstart = _rowstart2 = row;
  }
};

ClockScreen tft(TFT_CS, TFT_DC, TFT_MOSI, TFT_SCLK, TFT_RST);

int alarmHour = 7;
int alarmMinute = 0;
bool alarmOn = true;

bool ringing = false;
bool alreadyRang = false; // so it doesn't start again in the same minute
bool beeping = false;

bool keyDown[4] = {false, false, false, false};
unsigned long keyChanged[4] = {0, 0, 0, 0};

// True once each time a key is pressed down
bool pressed(int i) {
  bool down = digitalRead(KEYS[i]) == LOW;
  if (down != keyDown[i] && millis() - keyChanged[i] > 30) {
    keyDown[i] = down;
    keyChanged[i] = millis();
    return down;
  }
  return false;
}

void setBeep(bool on) {
  if (on == beeping) return;
  beeping = on;
  if (on) {
    tone(BUZZER, 2000);
  } else {
    noTone(BUZZER);
  }
}

void draw(int hour, int minute) {
  char text[24];

  tft.setTextColor(ST77XX_WHITE, ST77XX_BLACK);
  tft.setTextSize(6);
  tft.setCursor(4, 2);
  snprintf(text, sizeof(text), "%02d:%02d", hour, minute);
  tft.print(text);

  tft.setTextSize(2);
  tft.setCursor(4, 56);
  snprintf(text, sizeof(text), "Alarm %02d:%02d %s", alarmHour, alarmMinute, alarmOn ? "on " : "off");
  tft.print(text);
}

void setup() {
  Serial.begin(115200);

  for (int i = 0; i < 4; i++) {
    pinMode(KEYS[i], INPUT_PULLUP);
  }
  pinMode(BUZZER, OUTPUT);
  pinMode(TFT_BL, OUTPUT);
  digitalWrite(TFT_BL, LOW);

  tft.init(76, 284);
  tft.setOffsets(82, 18);
  tft.invertDisplay(false);
  tft.setRotation(1);
  tft.fillScreen(ST77XX_BLACK);
  tft.setTextColor(ST77XX_WHITE);
  tft.setTextSize(2);
  tft.setCursor(4, 4);
  tft.print("Connecting...");

  WiFi.begin(WIFI_NAME, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  // Ask a time server for the time, and wait until it answers
  configTzTime(TIME_ZONE, "pool.ntp.org");
  struct tm now;
  while (!getLocalTime(&now)) {
    Serial.println("Waiting for the time...");
  }

  tft.fillScreen(ST77XX_BLACK);
}

void loop() {
  static int shownMinute = -1;
  bool redraw = false;

  struct tm now;
  if (!getLocalTime(&now, 10)) return;

  if (pressed(0)) { alarmHour = (alarmHour + 1) % 24; redraw = true; }
  if (pressed(1)) { alarmMinute = (alarmMinute + 1) % 60; redraw = true; }
  if (pressed(2)) { alarmOn = !alarmOn; redraw = true; }
  if (pressed(3)) { ringing = false; }

  bool alarmTime = now.tm_hour == alarmHour && now.tm_min == alarmMinute;
  if (!alarmTime) alreadyRang = false;

  if (alarmOn && alarmTime && !alreadyRang) {
    ringing = true;
    alreadyRang = true;
  }
  if (!alarmOn) ringing = false;

  // Beep on and off while the alarm rings, without stopping the loop
  setBeep(ringing && (millis() / 400) % 2 == 0);

  if (now.tm_min != shownMinute || redraw) {
    shownMinute = now.tm_min;
    draw(now.tm_hour, now.tm_min);
  }

  delay(5);
}
```

This is what the main parts do:

- **`setup()`** runs once. It gets the screen and the keys ready, connects to Wi-Fi and asks a time server for the time.
- **`configTzTime()`** sets the clock and your time zone, summer time included. After that the board keeps the time by itself and checks it again now and then.
- **`pressed()`** tells you when a key goes down. It ignores changes within 30 milliseconds, because a key bounces a little when you press it.
- **`loop()`** runs over and over. It checks the keys, compares the time with the alarm and only draws the screen when something changed, so it doesn't flicker.

The keys do this:

| Key | What it does |
| --- | --- |
| 1, on D0 | Moves the alarm one hour later |
| 2, on D1 | Moves the alarm one minute later |
| 3, on D2 | Turns the alarm on or off |
| 4, on D3 | Stops the alarm while it rings |

:::caution
The sketch holds your Wi-Fi password. Take it out before you put the code on GitHub.
:::

### Test it

- [ ] The clock shows the right time. If it's off by full hours, check the time zone line.
- [ ] Each key does what the table says.
- [ ] Set the alarm one minute ahead. It should start beeping when the minute changes, and stop when you press key 4.
- [ ] Unplug the clock and plug it back in. It should find the time again by itself. The alarm goes back to 7:00, because the code doesn't save it yet.

### Make it yours

- Save the alarm time with the `Preferences` library, so it survives a power cut.
- Add a snooze key that lets it ring again after five minutes.
- Play a melody instead of a beep, with a list of notes for `tone()`.
- Hold a key down to move the time faster.
