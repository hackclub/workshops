---
title: "Temperature Monitor"
description: "Build a temperature monitor with Arduino."
type: workshop
authors:
  - { name: "AthulBless", github: "AthulBless" }
source: "https://workshops.hackclub.com/temperature_monitor/"
license: "CC BY-SA 4.0"
topics: [Hardware]
tags: ["arduino uno"]
category: "Arduino and microcontrollers"
languages: ["C++"]
difficulty: beginner
time: "45 minutes"
changed: improved
---

This is a simple project that connects a DHT22 sensor to an Arduino Uno, so you can measure the temperature and humidity of your room and read them on your computer. The Humidity Range of the DHT22 is 0-100% and Temperature range is -40 - 125°C (the reason why I like DHT22 over DHT11).

## What you'll need

- 1x Arduino/Genuino Uno
- 1x DHT22 Sensor
- 1x Bread Board
- 3x Jumper Wires
- 1x 10k resistor, only if your sensor is bare. A bare sensor has four legs and no small circuit board under it

## DHT22 Pin Configuration

![Pin 1 is VCC, Pin 2 is DATA, Pin 3 is NC, Pin 4 is GND](https://cdn.hackclub.com/01a28ff2-0c38-78d8-a428-ad143bf513d2/3dht22-pinout.jpg)

## Steps

1. Pin `1` is `VCC`, connect it to `5V`.
1. Pin `2` is for data, connect it to digital Pin `7`.
1. And finally connect Pin `4` to `GND`
1. If your sensor is bare, put the 10k resistor between `DATA` and `5V`. It keeps the signal steady. A sensor on a small board already has one

![A photo with an Arduino and the above PIN layout](https://cdn.hackclub.com/01a28ff2-0e22-71c6-a718-7448991da3fb/0arduino.jpg)

## The Arduino Sketch

Before you upload the sketch, install the **DHT sensor library** by Adafruit in the Arduino IDE: open **Sketch > Include Library > Manage Libraries**, search for `DHT sensor library`, and click **Install**. If it asks about missing dependencies, choose **Install All**, because the library needs `Adafruit Unified Sensor` too. This provides the `DHT.h` header the sketch includes.

Then make a new sketch and paste this in:

```cpp
/* How to use the DHT-22 sensor with Arduino uno
   Temperature and humidity sensor
*/

//Libraries
#include <DHT.h>

//Constants
#define DHTPIN 7     // the pin its connected to
#define DHTTYPE DHT22   // DHT 22  (AM2302)
DHT dht(DHTPIN, DHTTYPE); //// Initialize DHT sensor for normal 16mhz Arduino


//Variables
float hum;  //Stores humidity value
float temp; //Stores temperature value

void setup()
{
  Serial.begin(9600);
  dht.begin();
}

void loop()
{
    //Read data and store it to variables hum and temp
    hum = dht.readHumidity();
    temp= dht.readTemperature();
    //Print temp and humidity values to serial monitor
    Serial.print("Humidity: ");
    Serial.print(hum);
    Serial.print(" %, Temp: ");
    Serial.print(temp);
    Serial.println(" Celsius");
    delay(10000); //Wait 10 seconds
}
```

This is what the main lines do:

- **`DHT dht(DHTPIN, DHTTYPE);`** tells the library which pin the sensor is on and which kind it is.
- **`Serial.begin(9600);`** opens the connection to your computer. The Serial Monitor has to use the same number, 9600.
- **`dht.begin();`** gets the sensor ready.
- **`dht.readHumidity()`** and **`dht.readTemperature()`** ask the sensor for a value. The temperature is in Celsius, and `dht.readTemperature(true)` gives you Fahrenheit.
- **`delay(10000);`** waits 10,000 milliseconds, so 10 seconds, before it measures again. Don't go below 2 seconds, because the DHT22 can't measure faster.

## Now upload the code to the Arduino

Open the Serial Monitor to see the output. If it says `nan`, the Arduino can't read the sensor, so check the wires and the resistor.

![Serial Monitor is in the tools menu](https://cdn.hackclub.com/01a28ff2-1093-759e-b033-bf34a4b1af31/2serial_monitor.png)

## Here's how my output screen looks like :)

![Serial Monitor with lines that show the humidity and the temperature](https://cdn.hackclub.com/01a28ff2-12dc-7de8-bf7c-0d6de25c194a/1dht-22_output.jpg)
