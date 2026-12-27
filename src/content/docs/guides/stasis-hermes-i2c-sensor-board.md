---
title: "Build an I2C sensor board (Hermes)"
description: "Choose a sensor, wire it to a XIAO RP2040 in KiCad, lay out the PCB and write the firmware."
type: guide
authors:
  - { name: "Meghana" }
source: "https://github.com/hackclub/stasis/tree/main/public/starter-projects/hermes"
ysws: stasis
topics: [Hardware]
languages: ["C++"]
difficulty: intermediate
time: "5 hours"
finish: false
imported: true
---

Build a small PCB with a sensor on it and read its data over I2C.

## Step 1: Set up KiCAD

Before you start: to make a Hermes, you need to have completed [Pathfinder](https://pathfinder.hackclub.com). Unless you're confident in your ability to design and make a PCB without heavy guidance. Pathfinder is super quick--and the guide is insanely detailed and beginner friendly. If you're looking to get into hardware, step 1 is Pathfinder and step 2 is Hermes.

To download and install KiCAD, follow the tutorial on the [pathfinder website](https://pathfinder.hackclub.com)! Step 1 is setting up KiCAD.

To start your download, go to [kicad.org/download](https://kicad.org/download)

![The KiCad start window with a project open](https://cdn.hackclub.com/01a2b5bd-99f7-77a1-b913-3583f15ec277/step1.1.png)

## Step 2: Configure Your Sensor

Before we start making our PCB, we've gotta choose a sensor to put on your board. For my Hermes board, I used a gyroscope so I could mount it on my bike and see how smooth my biking is. You can choose from hundreds of different types of sensors to fit what you wanna do with your Hermes!

Visit [JLCPCB.com/parts](https://jlcpcb.com/parts) and search for sensors. You could use a humidity sensor, light sensor (photoresistor), a touch sensor, or even a Geiger counter (which tracks radiation)! The possibilities are endless.

![JLCPCB's page with all kinds of sensors](https://cdn.hackclub.com/01a2b5bd-9ad8-7ee5-9e1c-7296ee71671e/step2.1.webp)

![JLCPCB's accelerometers with I2C selected under Interface](https://cdn.hackclub.com/01a2b5bd-9b9d-7ab8-a586-ce72bd2a234e/step2.2.webp)

When you're browsing for sensors, you'll see a lot of filters. We don't care about most of these (mostly because they're inaccurate). We need only I2C sensors, but if you select that filter and there's only like 2 available sensors that show up, something's probably wrong. You can totally use them, especially if they're in stock and cheap, but most of the time they're not, so we'll have to do some manual digging.

I2C is a method of communication between electrical components. In this case, we're going to be communicating between a sensor and a microcontroller. You could communicate between a sensor and a sensor, a microcontroller and a microcontroller, or even both at the same time.

There's 2 main communication protocols we care about: SPI and I2C (pronounced eye-squared-see). SPI is older, more finicky, and uses more pins, so we're using I2C. SPI generally has 4 pins, MISO (Master In, Slave Out), MOSI (Master Out, Slave In), SCK (serial clock), and CS (chip select). These are data pins and you don't have to worry about them right now, but you should totally google around and find out some more.

I2C's pins are SDA and SCL. SDA is serial data (handles data transfer between components), and SCL is serial clock (handles timing of information). SCL is important cause information doesn't make any sense if you receive it out of order.

In the checkbox section below the filters, check the box for "Economic" PCBA type. Some soldering methods are harder to automate than others, so JLCPCB splits these parts into Economic and Standard. Economic can be like $5 and Standard can be like $200. So make sure that you're only using Economic components.

You should also filter to make sure it's In Stock, so check that box as well.

![JLCPCB's filters while the results load](https://cdn.hackclub.com/01a2b5bd-9c86-7865-8bf3-c01485ca3996/step2.3.webp)

![The table of contents of an accelerometer's datasheet](https://cdn.hackclub.com/01a2b5bd-9d30-7096-812e-7d6aeb05199c/step2.4.webp)

Now we have to make sure that the sensor supports I2C. Click your first result and open up its datasheet. A datasheet is a sheet about a components data (pretty self-explanatory.) If your results are super expensive (>$5), you can sort by price ascending.

In the component's datasheet, scroll down to the table of contents and ctrl-f search for "pin". Find the pinout or pin description, which is a table that tells you what each pin does and where to connect it to, which is SUPER COOL and SUPER CONVENIENT.

Make sure your pinout table has SDA and SCL pins. If it doesn't, then it doesn't support I2C. Some sensors have both SPI and I2C pins, and that's fine (we'll only be using the I2C ones).

You can also just ctrl-f I2C and see what pops up, but you'll need the pinout table anyway for your schematic.

Once you've found a sensor you like, has Economic PCBA, and supports I2C, you're set! I'm choosing the MPU-6500 because I've worked with MPUs before and it's expensive enough that it'll be good quality.

![The datasheet's pin table with SDA highlighted](https://cdn.hackclub.com/01a2b5bd-9e3d-7d0f-a576-8ff4dd714d48/step2.5.webp)

## Step 3: Make Your Schematic

Most parts on JLCPCB have symbols and footprints linked on their info page, but they're made by EasyEDA and you need to pay for an account (boo). If you google your part name + kicad symbol you'll probably see a SnapMagic link (you'll have to make a SnapMagic account).

It doesn't matter where you get your symbol and footprint from, or even if you get them from 2 separate places, they'll be pretty accurate.

Import the footprint and symbol into KiCAD. (if you don't know how, you should do [Pathfinder](https://pathfinder.hackclub.com) !)

![SnapMagic's page for the MPU-6500 with its symbol and footprint](https://cdn.hackclub.com/01a2b5bd-9eea-73ea-8301-f4d4ff742418/step3.1.webp)

![KiCad's Choose Symbol window with the MPU-6500](https://cdn.hackclub.com/01a2b5bd-a020-7516-9fe3-de9a8acead70/step3.2.gif)

Open up KiCAD's schematic editor and place your sensor's symbol. Most likely, your sensor is a square with a bunch of pins sticking out each side. Your symbol won't look like this, but make sure the pins on the symbol match the ones on the pinout table.

We're going to be using the XIAO RP2040 microcontroller, just like [Pathfinder](https://pathfinder.hackclub.com) (so you should already have that downloaded and imported). Place that into your schematic as well. Later, you'll have to copy over the XIAO's footprint into your Hermes footprint folder, but after that you're golden.

In my Hermes, I used a 0.96" OLED screen so I could display my sensor's information (they're also communicating using I2C), so if you wanted to use a screen, 7 segment display, or something else, you totally can. Just make sure it's I2C enabled, read the datasheet for that part, and follow its pinout table.

![The symbol of the display with the pins VDD, GND, SCK and SDA](https://cdn.hackclub.com/01a2b5bd-a0ed-78b1-900f-a38041c04393/step3.3.gif)

I2C is great because there's only 2 pins, AND because the wiring is insanely simple. All SDA pins connect and all SCL pins connect. No matter how many components you have, all SDA pins connect and all SCL pins connect.

Make a Global Label for SDA and one for SCL (doesn't have to be those specific names, you could use bleep and blork), and connect it to each of your components' SCL and SDA pins.

You HAVE to connect a 4.7k resistor to the SDA and SCL pins on your XIAO. These are pull-up resistors. I2C is open drain, which means it can only pull voltage low. To make sure data isn't "floating" (neither high nor low, 1 or 0), you have to connect pull-UP resistors that will bring the voltage high. It takes a bit to understand, so I'd recommend googling it for a bit.

For the rest of your schematic, your sensor's datasheet will be your best friend. It'll tell you what each pin does, where you have to connect it, and if you need capacitors, resistors, or any other add-ons that you may not have known otherwise.

![The datasheet's example circuits for the MPU-6500](https://cdn.hackclub.com/01a2b5bd-a1b3-797d-84cd-55a7e6d8303b/step3.4.webp)

For example, I had no idea the MPU-6500 needed 3 capacitors. After reading through the pinout table and seeing a bunch of weird pins (FSYNC and VDDIO), I scrolled down and it showed me a sample circuit for the sensor, where I saw what each pin should be connected to and where I had to use capacitors. While your datasheet may not have a sample circuit, it's common to catch little details like that while you're wiring your schematic.

All the pins that the datasheet isn't specific enough for you can google for, like interrupt pins. Interrupt pins are a common feature on sensors; they send a signal to the MCU when the sensor detects a change. This stops the microcontroller from having to check the data input pins of the sensor every like 2 milliseconds.

This is what my finished schematic looks like! I copied the datasheet's sample circuit for the capacitor placement, attached the interrupt pin to a GPIO pin on the XIAO (like you should too), followed the reserved pins' instructions, and googled whatever else I needed (like what to connect VDDIO to).

At first glance, this looks complicated as heck. But once you look at each individual pin, it'll start to make sense. 

![The schematic with the MPU-6500, the OLED display and the XIAO RP2040](https://cdn.hackclub.com/01a2b5bd-a271-7c67-b4d5-896778779102/step3.5.png)

I bought a sensor and an OLED display, maybe you get a sensor and a knob (to control sensivity?), or a sensor and switch to control settings. Maybe you get an OLED screen and 2 switches, the sky's the limit. You'll buy the XIAO and any other non-SMD parts you use on Digikey, Aliexpress, or a local parts supplier.

## Step 4: Design Your PCB

Now for the easy part. You've already learned how to do basic routing from the [Pathfinder video I made](https://www.youtube.com/watch?v=MFTP7uMzt1s). And routing your Hermes board shouldn't be that different. Follow your ratlines, use vias (appropriately, I shouldn't see 20 vias on your PCB), and add fun silkscreen to make your PCB look awesome.

Make sure to run DRC often to make sure you're on the right track! (Tools -> Design Rules Checker)

![The finished board with its traces and silkscreen](https://cdn.hackclub.com/01a2b5bd-a34a-7795-a67d-5a51e56447a9/step4.1.png)

![KiCad's Image Converter with a drawing of a winged circle](https://cdn.hackclub.com/01a2b5bd-a3fb-7fee-a4fe-fe55d7dab80f/step4.2.webp)

When you're finishing up your placement and routing, make sure to put the Hermes logo on your PCB's silkscreen (along with you and your board's name). You can find the Hermes logo [here](https://raw.githubusercontent.com/hackclub/stasis/main/public/starter-projects/hermes/public/stepimgs/hermesfavi.png).

Download it and open KiCAD's image converter to convert it to a silkscreen footprint. You'll probably have to change the size of the image to fit your configuration.

## Step 5: Code Your Firmware

When you're using I2C, each device has an address. This is so the microcontroller knows where to send and receive the information (I wouldn't want to pull data from the screen and send it to the sensor).

To check your components' addresses, go to their datasheet and ctrl-f "address". My MPU-6500 has a default address of 1101000, which is [0x68] in hex (that's what Arduino and C++ use).

![The datasheet's table with the I2C address](https://cdn.hackclub.com/01a2b5bd-a7cb-7878-af3a-38c6866ccd6a/step5.1.gif)

You'll also probably see a method to set a different address. This is to make sure that, in case two components have the same default address, you can change one. On the MPU-6500, if you send voltage to the AD0 pin (that's the AD0 = 1), you'll get an address of 1101001 ([0x69] in hex).

*hermes.ino:*

```cpp
#include  <Wire.h>
#define  MPU_ADDR 0x68
#define  OLED_ADDR 0x3C
```

There's a couple of new things you need to know about coding with I2C in Arduino. (If you haven't already, set up the XIAO RP2040 board in the Arduino IDE [here](https://wiki.seeedstudio.com/XIAO-RP2040-with-Arduino/) ).

**Wire.h** is the Arduino library for I2C, and it's how we'll be reading and writing data from the sensor to another display.

Before you can communicate with any I2C devices, you need to initialize the Wire library with **Wire.begin()**.

The XIAO RP2040 uses pins A4 (SDA) and A5 (SCL) for I2C communication by default. **Wire.begin()** sets these up automatically.

*setup:*

```cpp
void setup() {
  Serial.begin(9600);
  Wire.begin();
}
```

*Wire methods:*

```cpp
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x43);
  Wire.endTransmission(false);
```

Just like digitalRead and digitalWrite read and write values from inputs and outputs, we can use **Wire.read()** and **Wire.write(value)** to receive and send data from components.

But before you do that, you have to do **Wire.beginTransmission(address)**, and if you want to switch the device the microcontroller is communicating with, you have to do **Wire.endTransmission()** and then **Wire.beginTransmission(address2)**

![The register map with one register highlighted](https://cdn.hackclub.com/01a2b5bd-a8a1-7410-8f57-62a1955ea596/step5.2.gif)

Most I2C sensors need to be "woken up" and configured before they start sending data. This is usually by writing a hex value to a certain register (mini I2C address).

Ctrl-f "Sleep Mode" or "Power Management" in your datasheet to find the right register. For the MPU-6500 the register is [0x6B], but every sensor is different.

Some sensors have a separate "Register Map" document, so if your datasheet doesn't have a register map in it, Google [sensor name] + "register map"

Sensor registers are addresses you use to get data and interact with the sensor's specific functions (like sleep and calibration). Not to be confused with I2C addresses, which are assigned to the entire sensor.

According to my sensor's register map doc, we need to write [0x00] to register [0x6B] (PWR_MGMT_1) to wake it up.

![The datasheet's text about the register map](https://cdn.hackclub.com/01a2b5bd-a935-7f4c-ab4d-8618d516803d/step5.3.gif)

*Sensor boot-up:*

```cpp
void initMPU() {
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x6B);   //sleep mode address
  Wire.write(0x00);   //hex to start sensor
  Wire.write(0x1B);   //calibration address
  Wire.write(0x00);   //hex for +/- 250 range
  Wire.endTransmission();
}
```

**OPTIONAL:** Looking through the register map, I can also configure the gyroscope sensitivity. Register [0x1B] controls the range - [0x00] gives us ±250 degrees per second, which probably good for now. Calibration can be fine-tuned when you get your PCB in-person.

Ctrl-f "Calibration" or read through the register on the doc to find out if/how you can calibrate your sensor.

Why did we call **Wire.write()** twice? In I2C, you need to specify the sensor's address (beginTransmission), process your message (Wire.write), and then decide whether to send it now or keep writing more (endTransmission true/false).

*Understanding Wire.write():*

```cpp
Wire.beginTransmission(MPU_ADDR);
Wire.write(0x6B); //register
Wire.write(0x00); //value to write
Wire.endTransmission(); //end communication
```

*endTransmission Parameters:*

```cpp
//send and close
Wire.endTransmission(); //same as true
//keep connection open
Wire.endTransmission(false);
```

endTransmission() has a hidden parameter that defaults to true. This parameter controls whether to send a "stop condition" on the I2C bus.

endTransmission(true): "I'm done talking." Use this when you don't need to talk to that register anymore--like when you've initialized your sensor.

endTransmission(false): "I wanna say more." Use this before requestFrom() so you can immediately read data from the same register you just pointed to.

Now the fun part, getting data. Sensors output their data on registers, which are like mini I2C addresses. You can read different registers to get different information. Remember: both I2C addresses and registers are hexadecimal.

Read through your register map and search for output registers. Looking at the register map, the MPU-6500 stores gyro data on registers [0x43]-[0x48].

![The register map with the gyroscope's registers highlighted](https://cdn.hackclub.com/01a2b5bd-aa32-725e-85ca-a2731dfb1ae5/step5.4.webp)

*getting data:*

```cpp
void readGyro() {
  Wire.beginTransmission(MPU_ADDR);
  Wire.write(0x43); //GYRO_XOUT_H
  Wire.endTransmission(false);
  //request 6 bytes (1 per register)
  Wire.requestFrom(MPU_ADDR, 6);
```

To read info from a register that gives you data, you need to do **Wire.write(register1)**, send that to the sensor, then do **Wire.requestFrom(I2C_ADDR, NUM_BYTES, true)** to request data from that register (and any more that you may need). Since my gyroscope is 3 axes and each axis has two registers each, I need to request 6 bytes. If your sensor only outputs data using 2 registers, then NUM_BYTES = 2.

Sensors send data in bytes (8 bits each), but gyroscope values are 16-bit numbers. The sensor splits each reading into two bytes - a "high byte" and a "low byte".

Doing **Wire.write([0x43])** then doing endTransmission(false), and calling requestFrom(MPU_ADDR, 6, true), tells the sensor to start at [0x43], restart to start reading data, and then read the next 6 registers (one byte per register).

The MPU-6500 stores gyroscope data in registers [0x43] to [0x48]. Each axis (X, Y, Z) uses two bytes (high and low).

To read data, we point to the starting register, then request multiple bytes. That's why we did Wire.write (point) then Wire.requestFrom (requesting bytes).

*translating data:*

```cpp
  int16_t gyroX, gyroY, gyroZ;
  gyroX = (Wire.read() << 8) | Wire.read();
  gyroY = (Wire.read() << 8) | Wire.read();
  gyroZ = (Wire.read() << 8) | Wire.read();
}
```

When the sensor sends you two bytes, they look like this:

High Byte = 0b11010110 (214 in decimal)

Low Byte = 0b10001100 (140 in decimal)

But we need them as ONE 16-bit number: 0b1101011010001100

**Step 1 - Left Shift (<<)** Move high byte 8 positions left

11010110 << 8=1101011000000000

(Added 8 zeros to the right)

**Step 2 - OR Operation (|):** Combine with low byte

1101011000000000 (high << 8)

|

0000000010001100 (low)

=

1101011010001100

OR combines bits: if EITHER position has a 1, the result has a 1. Since high and low bytes occupy different positions, they merge perfectly!

*loop():*

```cpp
float rotationZ = 0;
unsigned long lastTime = 0;
void loop() {
  readGyro();
  //converting to degrees/second
  float gyroRate = gyroZ / 131.0;
  //calculating time elapsed
  unsigned long now = millis();
  float dt = (now - lastTime) / 1000.0;
  //math to get total rotation
  rotationZ += gyroRate * dt;
  displayRotation(rotationZ);
  lastTime = now;
  delay(10);
}
```

In your loop(), call your readSensor() function and have a small delay. Mine has some math so I can calculate rotation and display it on my OLED display.

Let's go through a checklist and make sure we have everything.

### Hermes Firmware Checklist

1. Include Wire.h and declare sensor's I2C address

2. In setup(), begin Wire and serial

3. Wake up sensor

4. **OPTIONAL:** Calibrate sensor

5. In sensorRead(), use Wire.write and Wire.requestFrom to get data in byte format

6. Use bit-shifting to convert 8-bit format to 16-bit format

7. Call sensorRead() in loop()

8. **OPTIONAL:** Display data on screen

Congrats! You've officially made your Hermes! You've just built an insanely technical piece of machinery, give yourself a pat on the back. Also make sure to check out the [Hermes git repo](https://github.com/MeghanaM4/Hermes) to see all the code put together!
