---
title: "Line Following Robot"
description: "Make your very own Line Following Robot."
type: workshop
authors:
  - { name: "Prithul0218", github: "Prithul0218" }
source: "https://workshops.hackclub.com/line_following_robot/"
license: "CC BY-SA 4.0"
topics: [Hardware]
tags: ["arduino nano", "QTR-8A"]
category: "Robotics"
languages: ["C++"]
difficulty: intermediate
time: "4-6 hours"
last_checked: "2026-12-19"
thumbnail: "https://cdn.hackclub.com/01a28fec-5e1f-7f9e-a377-d5a66fa21868/4youtube_thumbnail.png"
imported: true
changed: rewritten
---

How does a robot know when to turn? We'll put eight light sensors under a two-wheel chassis and use their readings to steer along a strip of black tape. You'll need some experience uploading Arduino sketches and wiring a motor driver.

## What you'll need:

- A two-wheel robot chassis kit with two geared DC motors, wheels and a ball caster. To make your own chassis, add 4–5 mm plywood, bolts, nuts and screws.
- A [classic Arduino Nano](https://docs.arduino.cc/hardware/nano/) with eight analogue inputs A0–A7 and a USB data cable. A classic Uno only has A0–A5.
- An L298N dual motor driver module with ENA and ENB jumpers, an onboard logic regulator and a matching motor supply with a switch. See the power notes below.
- A [QTR-8A](https://www.pololu.com/product/960) analogue reflectance sensor array. The QTR-8RC uses a different interface.
- A half-sized breadboard and jumper wires for the signals.
- USB power for the Nano, such as a USB power bank for the untethered run.
- Matte black tape on a light, flat surface.

## Part 1: The build

### Check out the Build Video:

My original prototype had extra Bluetooth and power hardware. Use the video for the shape of the chassis. Follow the wiring table and Nano sketch below for this build.

[![The Build Video - YouTube](https://cdn.hackclub.com/01a28fec-5e1f-7f9e-a377-d5a66fa21868/4youtube_thumbnail.png)](https://www.youtube.com/watch?v=kM0dcchr15E 'Line Following Robot Build')

### Choose the power supply

Use a motor supply specified for your kit. Check its full voltage range and the motors' stall current against the driver module, switch, wiring and motor ratings. The L298N also drops some voltage under load. Check the [driver module's regulator jumper](https://docs.sunfounder.com/projects/3in1-kit-v2/en/latest/components/component_l298n_module.html) against your own module's manual. This build assumes the onboard regulator can supply the driver's logic at your chosen motor voltage.

The Nano runs from its own USB supply. Keep the motor supply off while uploading or changing connections. If you're unsure whether your kit's motor supply and driver match, get the ratings checked before powering up.

### Making the chassis:

_Feel free to skip this step if you decided to buy a chassis._

The chassis is something that you can either make yourself, or buy for pretty cheap. I went with the make option because I had some motor with gearbox and wheels lying around. And of course, making is more fun.

![3D models of robot](https://cdn.hackclub.com/01a28fec-6073-7d00-b70d-e8c02772e4f1/03d-models.jpg)

I made a 3D model in Fusion 360 to help me make sure everything would fit in the way I want. It also helped me to cut the woods to the exact shape that I would need for everything to fit nicely. Note that I did update the design as I built the robot. I didn't plan the whole design all at once before starting the build. Feel free to take a look or download the 3D design file [here.](https://a360.co/3dcqOXr)

The robot consists of two round wooden plates held together with bolts and nuts. The bottom and top plates are 180mm diameter round shapes cut out of 4mm plywoods.

I copied the bottom plate drawing from Fusion 360 onto a sheet of plywood and cut out the round shape. Your design may vary depending on the motor and wheels that you use.![The Bottom Board Design](https://cdn.hackclub.com/01a28fec-62d7-7766-9e33-c811a2653f1a/3fusion.png)

Secure the plywood and smooth rough edges with sandpaper.

Then I cut out the top plate with the exact same diameter as the bottom one. For now it doesn't need any cutouts or holes.
These plates will be held together later on using bolts and nuts. So I taped the two plates together and made 4 holes for M5 bolts to pass through later on. You _should do it in this step_ because drilling the holes later will make it hard to align the two plates and you will end up with an ugly looking robot.

### Populating the bottom plate:

Next we will start populating the bottom plate. The _bottom plate holds the gearbox, ball caster, IR sensor array, battery_.
The assembly is hopefully pretty easy to understand from the video. But I will just go over it adding some notes.
First, start by mounting the gearbox and wheel set. I just used some M3 bolts and nuts to mount everything. You can then start mounting the infrared sensor array, the ball caster and the sensor array.
![Mounting the ball caster and QTR sensor](https://cdn.hackclub.com/01a28fec-6560-7a7f-bbb6-9b424450c86e/1bottom.png)

Mount the array across the front of the robot, facing the floor. [Pololu recommends a sensing distance of about 3 mm](https://www.pololu.com/docs/0J12/all). Check it with the robot resting on its wheels.

Secure the battery with a strap so it can't shift into the wheels or pull on the wires. Make sure the wheels and ball caster still touch the ground.

### Populating the top plate:

The _top plate holds the Arduino on a breadboard, motor driver, and the on/off switch._
Mark where the holes need to be and drill all the holes, in order to connect the parts with nuts and bolts. Using a powered hand drill makes the whole process really fast and clean. Clamp the plate down and wear safety glasses while you drill. The breadboard can be mounted using the double sided tape that it comes with.

Mount the switch where you can easily stop the robot.

### Connecting the two plates together:

I simply used four M5 bolts and three nuts for each of them to hold the two plates together. It's a really simple process but makes a really strong structure. You could also use some standoffs instead. I just used what I had lying around.

### Wiring everything together:

Disconnect all power before wiring. When facing forward from the robot's point of view, the leftmost sensor connects to A0. That way, a smaller reading means the line is to the left.

| Component | Connection |
| --- | --- |
| QTR-8A outputs, left to right | Nano A0 through A7 in order |
| QTR-8A LEDON | Nano D2 |
| QTR-8A VCC and GND | Nano 5V and GND. Leave the sensor's 3.3V bypass open. |
| L298N IN1 and IN2 | Nano D3 and D9 |
| L298N IN3 and IN4 | Nano D10 and D11 |
| L298N OUT1 and OUT2 | Left motor |
| L298N OUT3 and OUT4 | Right motor |
| L298N GND | Nano GND and motor supply negative |
| L298N motor supply input | Motor supply positive through the switch |

Leave ENA and ENB enabled with their jumpers. Use the module's onboard regulator for its logic supply as described above. Leave the module's 5V output disconnected from the Nano. The two supplies share ground. Route motor current directly through the driver and the rated power wiring, away from the breadboard.

## Part 2: How it works

![GIF of the robot following a line](https://cdn.hackclub.com/01a2b494-ad87-7f4a-a1a5-cb79f04fccf9/giphy.gif)
The sensor library estimates where the line is, from 0 on the left to 7000 on the right. Subtract 3500 and you get the steering error. If it's negative, the robot should turn left by slowing the left wheel. If it's positive, slow the right wheel.

The proportional term responds to the current error. The integral term adds up past errors to help with a persistent drift. The derivative term reacts to how quickly the error changes. Together they form a PID controller. The loop measures the result of every adjustment and steers again.

## Part 3: Uploading the code

In Arduino IDE, select **Arduino Nano** and the board's port. Install Pololu's [QTRSensors library](https://github.com/pololu/qtr-sensors-arduino) in Library Manager. This sketch uses the version 4 API.

Leave the motor supply off for the first test. Upload this sketch, then follow the calibration steps below. The sketch runs on the Nano alone.

```cpp
/* Line Following Robot Code
   By: Iqbal Samin Prithul

   Feel free to use or change the code however you like.
   PID code inspired from Pololus 3Pi Robot code*/

#include <QTRSensors.h>
//-------------------Variables for the motors--------------------
const int M1A = 3;   // Motor 1 direction pin A
const int M1B = 9;   // Motor 1 direction pin B
const int M2A = 10;  // Motor 2 direction pin A
const int M2B = 11;  // Motor 2 direction pin B

int maximum = 60;  // Maximum 8-bit PWM value (0-255)
// 60 is a good starting point when tuning the PID values

//---------------Variable used in PID controller--------i-------
int last_proportional = 0;
long integral = 0;

// Note: These are just values that worked for me. You will have to tune these for your robot
float Kp = 1.9;            // proportional divider constant
float Ki = 10000.0;  // integral divider constant
float Kd = 5.0;            // derivative multiplier constant


//-------------------Setting up the sensors--------------------
const int NUM_SENSORS = 8;             // number of sensors used
const int NUM_SAMPLES_PER_SENSOR = 4;  // average 4 analog samples per sensor reading
const int EMITTER_PIN = 2;             // emitter is controlled by digital pin 2

// Uses the current QTRSensors v4 API. This eight-sensor analog setup needs a
// board with eight analog inputs (for example, an Arduino Nano).
QTRSensors qtra;

uint16_t sensorValues[NUM_SENSORS];

void setup() {
  Serial.begin(9600);
  qtra.setTypeAnalog();
  static const uint8_t pins[] = {A0, A1, A2, A3, A4, A5, A6, A7};
  qtra.setSensorPins(pins, NUM_SENSORS);
  qtra.setEmitterPin(EMITTER_PIN);
  qtra.setSamplesPerSensor(NUM_SAMPLES_PER_SENSOR);


  // initialize all the motor driver input pins as outputs with both motors stopped.
  pinMode(M1A, OUTPUT);
  pinMode(M1B, OUTPUT);
  pinMode(M2A, OUTPUT);
  pinMode(M2B, OUTPUT);
  digitalWrite(M1A, LOW);
  digitalWrite(M2A, LOW);
  digitalWrite(M1B, LOW);
  digitalWrite(M2B, LOW);

  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, HIGH);    // turn on Arduino's LED to indicate we are in calibration mode
  unsigned long start = millis();
  while (millis() - start < 10000UL)
  {
    qtra.calibrate();
  }
  digitalWrite(LED_BUILTIN, LOW);     // turn off Arduino's LED to indicate we are through with calibration

  delay(3000);  // put the robot back over the line
}


void loop()
{
  uint16_t position = qtra.readLineBlack(sensorValues);

  // Serial.println(position);  // enable for a sensor-only test

  // The "proportional" term should be 0 when we are on the line. This is the error
  int proportional = (int)position - 3500;

  // Compute the derivative (change) and integral (sum) of the position.
  int derivative = proportional - last_proportional;
  integral = constrain(integral + proportional, -100000L, 100000L);

  // Remember the last error
  last_proportional = proportional;

  // This is where the magic happens. This equation below is the PID controller
  float correction = proportional / Kp + integral / Ki + derivative * Kd;
  int power_difference = constrain(correction, -maximum, maximum);

  if (power_difference < 0)
    set_motors(maximum + power_difference, maximum);
  else
    set_motors(maximum, maximum - power_difference);
}

// This function lets us drive the motors simply using two values between -255 and 255.
// A negative value means the motor will go backward, and positive will make the motor go forward.
// First value is for motor 1 or in my case, the left motor, and the second value is for the right motor.
void set_motors(int speed1, int speed2) {
  byte M1ASpeed = speed1 > 0 ? speed1 : 0;
  byte M1BSpeed = speed1 > 0 ? 0 : speed1 * -1;
  analogWrite(M1A, M1ASpeed);
  analogWrite(M1B, M1BSpeed);

  byte M2ASpeed = speed2 > 0 ? speed2 : 0;
  byte M2BSpeed = speed2 > 0 ? 0 : speed2 * -1;
  analogWrite(M2A, M2ASpeed);
  analogWrite(M2B, M2BSpeed);
}
```

### Calibrate the sensors

1. Keep the motor supply off. Remove the `//` before `Serial.println(position);` and upload again. Open the Serial Monitor at 9600 baud. Press Reset on the Nano.
2. While the built-in LED is on, sweep the whole array across the black line several times. Keep it at its normal height. **Every sensor needs to see both the tape and the light background** during the ten-second calibration. [Pololu explains why this matters](https://www.pololu.com/docs/0J19?section=3).
3. When the LED turns off, centre the array over the line. After three seconds, check the monitor. Look for a reading near 3500. Moving the line under the left end should bring it towards 0, and moving it under the right end should bring it towards 7000. If it's backwards, check the A0–A7 order with power disconnected.
4. Comment out the print again and upload. Repeat the sweep after every reset or power-up, including when switching to the power bank.

### Test and tune

Support the robot with its wheels clear of the floor and the sensors over a strip of tape. After calibration, switch on the motor supply briefly and check that both wheels turn forward with the line centred. If a wheel is reversed, disconnect power and swap that motor's wires. With the tape to the left, the left wheel should slow down. Check the motor channels if the wrong wheel slows.

Now try a gentle curve on the floor, starting at low speed. Keep the switch within reach. Stop the robot if it loses the line. Here's the part of the sketch to adjust between runs.

```cpp
float Kp = 1.9;
float Ki = 10000.0;
float Kd = 5.0;
```

These are the values that worked for my robot. Change one at a time and upload again. This sketch divides by `Kp` and `Ki`, so keep both positive. Raising `Kp` weakens the steering response. A large `Ki` reduces the effect of accumulated error. `Kd` multiplies the change in error, so try increasing it a little if the robot swings from side to side. Test each change on the same curve.

## Next steps:

Great job! Now you have a working line following robot!

Now you can get creative and start adding more functions. Maybe have a grabbing arm and make it move obstacles on the way? Maybe make it controllable using a phone over Bluetooth? How about using faster motors to make it go faster? Maybe you can win a line following robot race in a maker fair somewhere! Making it solve a maze made out of black lines also sounds like a great idea. Your creativity is the limit.

So I hope you enjoyed this workshop and learned something new as well. If you make this robot, be sure to share it on the internet to inspire more people to make the same.

**Thank you :)**
