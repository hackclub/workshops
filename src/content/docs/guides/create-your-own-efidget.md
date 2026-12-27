---
title: "Create Your Own eFidget"
description: "Learn how to make a custom controller pad/eFidget (and your first PCB)"
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
source: "https://pathfinder.hackclub.com/"
license: none
topics: ["PCB", "Hardware"]
languages: [C++]
category: "Boards to build"
tags: ["xiao rp2040"]
difficulty: intermediate
time: "4+ hours"
thumbnail: "https://cdn.hackclub.com/01a29051-33b8-7dac-a613-9d6b3e7912df/rescue"
imported: true
slides: "https://www.figma.com/deck/bpMcruhywK3fOXJMLUdjI0"
slides_source: "https://www.figma.com/slides/bpMcruhywK3fOXJMLUdjI0/Pathfinder-for-Clubs?node-id=2-86"
---

This project uses a Seeed XIAO RP2040 and C++ firmware written as Arduino sketches. Pathfinder, the event this guide came from, has ended; the tutorial still works.

make a custom PCB controller board and efidget

(maybe learn hardware skills along the way)

![3D render of an efidget: a green board with three keys, three LEDs and a Seeed XIAO](https://cdn.hackclub.com/01a2b487-c618-704f-a030-9445ea95e440/render.png)

Made by Meghana [meghana.co](https://meghana.co/)

Check out the GitHub repo for this project [here](https://github.com/MeghanaM4/pathfinder)

# Pathfinder Treasure Map

[Doing Pathfinder with your club? Follow the slides! ](https://www.figma.com/slides/bpMcruhywK3fOXJMLUdjI0/Pathfinder-for-Clubs?node-id=2-86&t=2yXYx4GU1Ra6ZOHD-1)

### 1\. set up KiCAD

### 2\. make schematic

### 3\. design PCB

### 4\. code firmware

### 5\. submit

### 6\. Buy your PCB

# Step 1: Setting up KiCAD

Alright, to design your PCB we're going to use a software called KiCAD. Download KiCAD at [kicad.org/download](https://www.kicad.org/download/). You'll see something like this: 

![KiCad's download page with a choice of operating system](https://cdn.hackclub.com/01a2b487-cea0-786a-88ec-a37f0854e4e1/step1.1.png)

![KiCad's download page with a choice of operating system](https://cdn.hackclub.com/01a2b487-de29-766e-9ff3-76754239a984/step1.2.png)

Once you've selected your operating system, click "GitHub" from the list of download options and the download should automatically start. Once the download is complete, click it (in your file explorer) and follow its instructions to install it.

Okay, cool! You've got KiCAD installed. Open it up real quick just to make sure everything's good. It should look like this. 

![The KiCad start window with a project open](https://cdn.hackclub.com/01a2b487-e902-7905-a1bc-8aa91048d1a4/step1.3.png)

![The settings window of kicad-wakatime](https://cdn.hackclub.com/01a2b487-f6e7-7cef-83bf-5100398ac8e1/step1.4.png)

To properly track your time spent on Pathfinder, download Cyao's [ KiCAD Wakatime](https://github.com/hackclub/kicad-wakatime/releases/tag/0.3.0)! Each time you open KiCAD, make sure to open KiCAD wakatime so that it tracks. If you don't open it every time you work on your PCB, it won't track your time. 

  


When you create a new project, go to KiCAD Wakatime's settings and set the filepath of your project. 

# Step 2: Make Your Schematic

So, now that we've installed KiCAD, let's start on our PCB. Create a new project by going to "File" in the top navigation bar and clicking "New Project". Go to the projects folder and create a new project. I called mine pathfinder (since it's the original), but you should call yours something different. 

![Creating a new project in KiCad's projects folder](https://cdn.hackclub.com/01a2b488-001c-7a89-ab5a-27225c6be385/step2.1.gif)

![The new project open in the KiCad start window](https://cdn.hackclub.com/01a2b488-0dba-781b-9b13-70e06658d431/step2.2.gif)

Now, open the project's schematic by double-clicking the Schematic Editor. 

  


This is a schematic, which is basically a visual representation of our circuit we're going to put on our PCB. It doesn't matter where you put your components or how it's laid out--a schematic is just for wiring. 

We're going to be making my Pathfinder (3 buttons and 3 LEDs), but to make a valid submission, you have to change yours up a bit. Maybe you add another button, a buzzer, or maybe even a KNOB (very cool). If you want any help with these add-ons shoot a message in #electronics or DM me @Meghana! 

First, let's add the microcontroller. This is the brains of the operation: it does all the processing, computing, and... controlling. The microcontroller is the funky shaped rectangle you saw on the bottom right of my pathfinder. We're using a XIAO RP2040, which is a small but powerful board. It's pretty simple and easy to use, so it's perfect for us. 

  


A microcontroller is a PCB too! It's got a bunch of components, one of which is a chip (in this case the RP2040 chip), which actually does all the work. Everything else on the microcontroller board is an LED, a button, monitors power, or makes sure the chip doesn't overheat. 

![The Seeed XIAO RP2040 microcontroller board](https://cdn.hackclub.com/01a2b5be-9278-76eb-977c-a47744481716/55AK3428-40.jpg)

![KiCad's Choose Symbol window](https://cdn.hackclub.com/01a2b488-163c-72ec-8030-a56a4a4d291b/step2.3.gif)

You can press "A" on your keyboard and open KiCAD's default symbol library, which has thousands of symbols for parts. But the XIAO RP2040 isn't one of those default symbols, so we have to import it ourselves. 

Some wonderful person has created and uploaded a KiCAD symbol for the XIAO RP2040 [here](https://github.com/Seeed-Studio/OPL_Kicad_Library/blob/master/Seeed%20Studio%20XIAO%20Series%20Library/Seeed_Studio_XIAO_Series.kicad_sym). Download the raw file and we're ready to import it. 

![The XIAO symbol file on GitHub with the download button in the corner](https://cdn.hackclub.com/01a2b488-1fec-7fd0-91c4-fba2236dad3d/step2.4.gif)

![Picking the downloaded symbol file in KiCad's library manager](https://cdn.hackclub.com/01a2b488-2bd3-7ccd-a099-43f527504755/step2.5.gif)

Go back to the main KiCAD window (it should still be open), and go to "Preferences" in the top navigation bar. Click "Manage Symbol Libraries" and find the file icon at the bottom of the pop-window that appears. 

  


Find the XIAO symbol we just downloaded and click "open". Then, click "OK" in the pop-up window to save. 

  


Make sure you click OK, don't just close the window or else it won't save. 

We've got the XIAO's symbol! Go back to your schematic and hit "A" on your keyboard. It'll bring up the symbol libraries and if you now search for "XIAO RP2040 DIP" the symbol we need should appear. Magic, right? 

  


You may be wondering, "what's a symbol?". Well if a schematic is a visual repesentation of our entire circuit then a symbol is the visual representation of a component. I'll have 3 components for this tutorial: the XIAO, the buttons, and the LEDs. 

  


When you place the XIAO, you'll see a bunch of lines sticking out the sides. Those represent "pins", or connection points of that component. (The gold pads you see on the edges of the XIAO are pins) 

![Choosing the XIAO RP2040 symbol in KiCad](https://cdn.hackclub.com/01a2b488-3410-7af3-b026-dc666031f0a9/step2.6.gif)

![Choosing the SW_Push button symbol in KiCad](https://cdn.hackclub.com/01a2b488-3dd5-7498-8be3-602cdaaaf0ef/step2.7.gif)

The next piece of the puzzle we'll add is the buttons. They're easy because their symbol is default. Go to place a symbol (press "A" on your keyboard) and type in "SW PUSH", and it's the first one that shows up. 

  


This symbol is insanely simple. It's 2 pins: voltage in and voltage out. That's because that's all a button needs. 

  


If you were using a arcade button or even one of those tiny buttons that come in arduino kits you'd use the same symbol--electrically, they're all the same. 

Next step is the LEDs, which is also a custom symbol. 

  


You can find the symbol [here](https://pathfinder.hackclub.com/public/stepimgs/L08R5000Q1.zip). You'll get a .zip file of the LED's symbol, footprint, and 3D model (we'll get to those last 2 later). Extract the zip file into your project folder (or wherever you want, personal choice). 

  


Follow the same steps as before to import the symbol (Preferences -> Manage Symbol Libraries -> find the file -> OK), and we're good to place 3 LEDs. 

  


Search for "L08R5000Q1" (rolls of the tongue, doesn't it?), and donezo. 

![Choosing the L08R5000Q1 LED symbol in KiCad](https://cdn.hackclub.com/01a2b488-49f2-757e-a476-82eaa757a5a8/step2.8.gif)

![Three buttons, three LEDs and resistors above the XIAO in the schematic](https://cdn.hackclub.com/01a2b488-5367-7313-aa6f-bfd67b4fc2e9/step2.9.gif)

One last component to add: a resistor. We don't want to give 5V straight volts to the LED or else it'll short and be ruined forever. 

  


We don't have to do this for the switch, that can operate with 5V. 

  


Search for a resistor in the symbol library and connect 1 resistor to the left end of each of your LEDs. Since I have 3 LEDs, I'm placing 3 resistors. You connect components by pressing "W" and wiring their pins together OR by placing their pins on top of each other (see GIF). 

Now comes the fun part: wiring. You can hit "W" click around for a green wire to show up. You can connect pins using wire, OR you can use the less messy and awesome method of global tags. 

  


If you make a global tag that says "button1" and connect it to your first button, then make a second, identical tag that has the same name and connect it to a pin on your microcontroller, they're connected. 

  


What you just did was exactly the same as connecting those 2 pins with a wire, but less messy. Whenever any global tags have the exact same name (case sensitive) they're connected. 

  


Having these tags takes up a lot less space, and I'm sure you can imagine how much easier this makes your schematic to read. 

![KiCad's Global Label Properties window](https://cdn.hackclub.com/01a2b488-5d58-7973-b9cc-ec1f75e53c15/step2.10.gif)

![The schematic with labels that link the buttons and LEDs to the XIAO's pins](https://cdn.hackclub.com/01a2b488-6c00-7ffe-ba0e-7746b3b60bf8/step2.11.png)

Place unique labels for each component and connect each one to a different pin on the XIAO's symbol. 

  


Make sure you're only connecting XIAO pins that say GPIO (General Purpose Input/Output), because they're built for inputs (buttons) or outputs (LEDs). 

  


5V is a pin that (you guessed it), outputs 5V, 3V3 outputs 3.3V, and GND is ground, which is how the microcontroller deals with all the electrons after they go through your circuit. 

Last step, we have to connect the right side of every component to GND. That's pretty much the basics of electronics: voltage in on the left and out to ground on the right. 

  


You can place GND symbols ("A" on your keyboard) and it acts like a global label. You could actually just make a global label called "ground" (or anything else) and it'd do the same thing. 

  


You also have to connect a GND symbol to the GND pin on the XIAO (remember, they're all connected) 

![Adding ground symbols to the buttons and LEDs](https://cdn.hackclub.com/01a2b488-76f9-7f6c-a657-19d09721a2a0/step2.12.gif)

![The finished schematic with every button, LED and ground connected](https://cdn.hackclub.com/01a2b488-8580-7c86-96a8-4622529bd976/step2.13.png)

When all's said and done, your schematic should look like this. 

Congrats! You've officially made a PCB schematic! 

# Step 3: Design your PCB

![The XIAO footprint file on GitHub with the download button marked in red](https://cdn.hackclub.com/01a2b488-8f2e-7691-a3b3-e278849f2c28/step3.1.png)

Since the XIAO we're using isn't one of KiCAD's default parts, we have to download the XIAO's footprint and import it. The same wonderful person has uploaded the footprint to GitHub. Follow [ this](https://github.com/Seeed-Studio/OPL_Kicad_Library/blob/master/Seeed%20Studio%20XIAO%20Series%20Library/XIAO-RP2040-DIP.kicad_mod) link and download the raw file. Find the KiCAD folder on your computer and go to the "footprints" subfolder. Move the file there. 

  


A footprint is what the component will look like on the actual PCB. The way you arranged your schematic has no effect on the actual PCB, but the way you make your PCB in the PCB Editor is exactly how it will show up when it goes to get printed. 

Next, we have to import the footprint just like we imported the symbol. Go to the main KiCAD window, click "Preferences" in the top nav bar, then click "Manage Footprint Libraries". A pop up window similar to the symbol libraries will show up, and click the file icon at the bottom to import a custom footprint. 

  


Now, select the FOLDER where the XIAO's footprint is. You should've moved the XIAO's footprint file to the footprint folder that KiCAD has, so select that one. Every footprint in your "Footprints" folder will be included in your footprint libraries. 

![Selecting the footprint folder in KiCad](https://cdn.hackclub.com/01a2b488-9c4c-7466-87e6-19602c0968d1/step3.2.gif)

![A folder with the LED and XIAO footprint files](https://cdn.hackclub.com/01a2b488-a62e-76d4-9e35-34ecc7222642/step3.3.png)

We also have to add the footprint of the LED (which you already downloaded [here](https://pathfinder.hackclub.com/public/stepimgs/L08R5000Q1.zip)) Move the footprint you extracted into KiCAD's "Footprints" folder too. 

  


Your "Footprints" folder should have these 2 files in it. 

Next, we gotta assign footprints to our symbols. KiCAD knows what components you're using electrically, but it doesn't know the exact part. The symbol for all buttons is the same, but since a tiny Arduino button is physically different than an arcade-style button, we have to let KiCAD know what's actually going to show up on our PCB. 

This video goes through assigning your footprints:

https://www.youtube.com/watch?v=WDGZ1q_8jkM

This one teaches you all about PCB routing, and how to polish off your PCB. Stay till the end for a super sick outro:

https://www.youtube.com/watch?v=MFTP7uMzt1s

![Search results for an LED on GrabCAD](https://cdn.hackclub.com/01a2b488-b124-7697-b335-5393f4ac40f0/step3.4.gif)

Download these four 3D models so we can put them in our PCB 3D viewer. I got these from [GrabCAD](https://grabcad.com/library), you can totally find different ones (or even make your own) if you want. 

  


[ XIAO RP2040 ](https://pathfinder.hackclub.com/public/stepimgs/Seeed%20Studio%20XIAO%20RP2040%20v26.step)   
  
[ Cherry MX Switch ](https://pathfinder.hackclub.com/public/stepimgs/MX%20.STEP)   
  
[ Switch Keycap ](https://pathfinder.hackclub.com/public/stepimgs/DSA_Keycap_CherryMX.step)   
  
[ 5mm LED ](https://pathfinder.hackclub.com/public/stepimgs/Blue_LED_5mm_STEP.STEP)

Go to your PCB editor and select a footprint. Hit "E" on your keyboard (or right click and choose "Properties"). Click the "3D Models" tab on the menu that pops up and find the file icon. 

  


Select the CAD model for that component and you should see it show up in the preview. You'll probably have to do some rotating and offsets to make sure everything lines up properly. 

![A 3D model of an LED placed on its footprint in KiCad](https://cdn.hackclub.com/01a2b488-b78d-7248-acc0-1e173d8c0607/step3.5.gif)

![A 3D model of a key switch placed on its footprint in KiCad](https://cdn.hackclub.com/01a2b488-c130-7374-b98a-f79567cb990a/step3.6.gif)

For your switches (buttons), you'll add the model of the switch AND the model of the keycap. You can add one at a time (file icon -> select file x2). 

  


When you're done adding the model for all the components, open the 3D Viewer and you'll see a shiny new PCB! 

Woohoo, you're ready to start coding! 

# Step 4: Code your Firmware

You're nearing the last leg. It's now time to code your firmware. We'll be coding in C++, specifically in Arduino code. To be able to compile and flash your code onto your PCB, download the [Arduino IDE](https://www.arduino.cc/en/software/) and use [this guide](https://wiki.seeedstudio.com/XIAO-RP2040-with-Arduino/) to add your XIAO RP2040 board to it. 

You can set up Arduino Hackatime [here](https://wakatime.com/arduino-ide), and use it to track your time. 

This assigns pin numbers for all the components. Check your PCB Editor and the XIAO RP2040's pinout to see what pins your LEDs and buttons are connected to. If you mess up these numbers the microcontroller will be reading voltages from the wrong pins and directing voltage to the wrong pins (so it looks like nothing is happening). 

  


These numbers 90% won't work for you, so make sure you double-check the XIAO RP2040's pinout and your PCB editor. 

pathfinder.ino

`

int  BUT1 = D0;

int  BUT2 = D1;

int  BUT3 = D2;

  


int  LED1 = D3;

int  LED2 = D4;

int  LED3 = D5;

`

pathfinder.ino

`

void  setup() {

pinMode(BUT1, INPUT_PULLUP);

pinMode(BUT2, INPUT_PULLUP);

pinMode(BUT3, INPUT_PULLUP);

  


pinMode(LED1, OUTPUT);

pinMode(LED2, OUTPUT);

pinMode(LED3, OUTPUT);

  


long  startTime =  millis();

}

  
`

In Arduino, you need to declare whether your component is an **input** or an **output**. This is so the microcontroller knows whether it needs to send current/voltage out of the pin or read voltage coming out of the pin. This also sets up pull-up resistors. 

  


Buttons are input. The user does an action and microcontroller needs to look out for a voltage sent from the button. 

  


LEDs are outputs. The pins connected to the LED need to have voltage driven out of them. 

  


We're also logging official start time with the millis() function. millis() returns the time in milliseconds after the program has started. 

Remember: this is a tutorial of MY firmware. To be a valid submission, you must make your own. Try and play around with different secret controls and timings. Maybe you could add a secret clock hidden in the LED blinks, maybe your LEDs spout morse code according to specific button taps, who knows. 

I want to track when each button is pressed, so I'm making a variable I can assign the millis() function to later. 

pathfinder.ino

`

void  loop() {

long but1time;

long but2time;

long but3time = 0;

`

pathfinder.ino

`

if (digitalRead(BUT1) == HIGH) {

but1time =  millis(); digitalWrite(LED1, HIGH);

}  else  {

digitalWrite(LED1, LOW);

}

`

digitalRead(pin#) reads the voltage of the given pin number at that point (so in a loop it'll be checking constantly). digitalRead will return HIGH if the button is pressed and LOW if the button is now. digitalWrite(pin#) directs voltage to the given pin, so the component attached to it will receive 3.3V. 

  


This code block says, "if the button is pressed, set but1time to the current time and turn on LED1. If it's not being pressed, then turn LED1 off." 

  


Buttons and LEDs are digital components, so that's why it's digitalRead and digitalWrite. If you wanted the LED to slowly fade in, you would use a for loop and analogWrite(pin#, value). value can be any int between 0-255 with 255 being the brightest. 

Just like button 1, this saves the time that button 2 was pressed but doesn't light up the LED. 

pathfinder.ino

`

if  (digitalRead (BUT2) == HIGH) {

but2time =  millis();

}

`

pathfinder.ino

`

if (abs(but2time - but1time) <= 2000) {

digitalWrite(LED2, HIGH);

}  else  {

digitalWrite(LED2, LOW);

}

`

If button 1 and button 2 were pressed within 2 seconds of each other, then LED 2 lights up. 

  


The else makes sure LED 2 turns off when the time exceeds 2000ms 

This keeps track of how long button 3 has been pressed by adding 1 every time a loop goes by. loop() is executed constantly, and if you add one every time button 3 is pressed you can set a minimum time for the LED to light up. 

  


If a loop goes by and button 3 is not pressed, it sets the button 3 time back to 0. 

pathfinder.ino

`

if (digitalRead (BUT3) == HIGH) {

but3time++;

}  else  {

but3time =  0 ;

}

`

pathfinder.ino

`

if  (but3time >=  800 ) {

digitalWrite (LED3, HIGH);

}  else  {

digitalWrite (LED3, LOW);

}

  


}

`

If button 3 is pressed for more than 800 loops then turn LED3 on. 

These are all the basic functions you need to know in order to make Pathfinder firmware. Yes, they're simple, but there are so many combinations of things you can do that the possibilities are endless. People have done reaction time games, simon says, and so much more. 

Check out the [project gallery](https://pathfinder.hackclub.com/gallery) if you need inspiration! 

# Step 6: Buy your PCB off JLCPCB

IMPORTANT: I'm showing you how to buy off of JLCPCB. If the order comes out to be too expensive, there is probably a cheaper alternative for your country. 

If you need help finding a good PCB distributor, ask in the #electronics channel on the Slack or DM me (@Meghana). 

![KiCad's File menu with Fabrication Outputs open](https://cdn.hackclub.com/01a2b488-cacd-7c2c-b568-8819aac90c1f/step6.1.gif)

First, we need to get the files for our PCB so it can be printed and cut. We can't just upload our KiCAD project files because they aren't standard and don't have the right information that a PCB distributor needs. 

  


The files we do need are called gerber and dril files. Funny names, I know, it's awesome. Open up your KiCAD PCB Editor, go to File -> Fabrication Outputs -> Gerbers (.gbr) 

  


Then, click "Plot". This should make a ton of .gbr files and one .gbrjob file show up in your project folder. 

Go to your project folder and make a folder called "prod" (short for production). Move all the gerber files to this folder 

![The project folder with all the new Gerber files](https://cdn.hackclub.com/01a2b488-d5e9-7325-88b1-559c6b112adf/step6.2.gif)

![KiCad's window for generating the drill files](https://cdn.hackclub.com/01a2b488-e09a-7afb-b523-a6c38cc849dd/step6.3.gif)

Now we need the .dril files (dril files show where holes are in the PCB. Drill. Get it?). Go back to your PCB Editor, go to File -> Export -> Fabrication Outputs -> Drill Files (.dril) and click the file icon on the window that pops up to select the "prod" folder you just made. 

  


Hit "Generate" to put the dril files in the prod folder. 

Go to your File Explorer and select your prod folder. Now, find the option to ZIP your folder (it might be something called "Compress to ZIP") 

  


Some PCB distributors only take zip files (cause they're smaller). 

![Compressing the prod folder into a ZIP file on Windows](https://cdn.hackclub.com/01a2b488-e89e-78be-a853-0671d6db9d63/step6.4.gif)

![Uploading the ZIP file to JLCPCB](https://cdn.hackclub.com/01a2b488-f3f5-70fc-9382-664719120aa1/step6.5.gif)

Now, go to [JLCPCB.com](https://jlcpcb.com/) (you should make an account) and click "Order now" in the top right. 

  


Hit the massive "Add gerber file" button and upload your prod.zip folder 

After it's done uploading, you should see a preview of your PCB. (If you don't, you probably didn't download the right files) 

  


If you scroll down, you're going to see a lot of options. We don't care about most of them. The minimum number of PCBs you can order on JLCPCB is 5, so you'll actually receive 5 PCBs even though you only have the parts to build one Pathfinder. 

![JLCPCB's order options for the board](https://cdn.hackclub.com/01a2b488-fe38-71e1-a3ff-be174aca1381/step6.6.gif)

![JLCPCB's order options and the Save to cart button](https://cdn.hackclub.com/01a2b489-08b8-731f-9dfa-7fe6e05446b6/step6.7.gif)

Change your PCB Thickness to 0.8mm, this makes the PCB cheaper and doesn't compromise the strength of it. 

  


You can also change the color of your PCB. If it doesn't add to the cost of your PCB, you're free to change it to whatever you want. 

  


We don't care about anything else, so click "Save to Cart" on the left. 

Click your cart in the top right, select the checkbox next your PCB, and click "Secure Checkout" 

  


Make sure your shipping info is all correct, and make sure your Billing Address is the one on your HCB card (usually the Santa Monica Blvd address) 

  


For Shipping Method, the cheapest option is Global Standard Direct Line (you can go through all of the options and make sure). If your total is significantly more than $5, DM Meghana. 

  


Click Pay Directly and then submit your order. 

![JLCPCB's checkout page with the address, shipping method and total](https://cdn.hackclub.com/01a2b489-1087-7ed9-9039-f5c310c6e4e7/step6.8.gif)

![JLCPCB's coupons, with a $6 PCB coupon](https://cdn.hackclub.com/01a2b489-1b57-7d29-9579-390f32dc04fb/step6.9.png)

Fill out your HCB card's payment information and make sure to find coupons that get your price down (I found a $6 one that made my whole order $4.41) 

## What is Pathfinder?

Make a custom PCB with 4 buttons and 4 LEDs and get the parts to build it!

### How does it work?

Your Pathfinder will be a small controller pad that you can code to do some pretty awesome stuff. With Pathfinder you'll learn 

  * How to make a PCB schematic
  * How to design a PCB and route it
  * How to code using arduino
  * How basic input/output circuitry works
  * How to order a PCB from a manufacturer



### Why?

It's all about restrictions: how awesome can you make something that only has 4 buttons and 4 lights? Pathfinder is the first installment of [Meghana's](https://meghana.co) mission to get more teenagers into hardware.

### Need Help?

If you get stuck, chuck a message in the #pathfinder channel on the Hack Club Slack!

### The Philosophy

Hardware is intimating. To non-technical people, it's a giant mountain that seems impossible to navigate. For software geeks, it's a field they put off exploring because it's "not their thing". Everything I do aims to prove them wrong. Anyone can do hardware.
