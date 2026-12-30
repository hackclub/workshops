---
title: "IoT with Arduino"
description: "Control an Arduino servo from a web page using Node.js."
type: workshop
authors:
  - { name: "bajpai244", github: "bajpai244" }
source: "https://workshops.hackclub.com/iotworkshop/"
license: "CC BY-SA 4.0"
topics: [Hardware]
tags: ["arduino uno"]
category: "Arduino and microcontrollers"
languages: ["JavaScript", "C++", "HTML"]
difficulty: intermediate
time: "1.5 hours"
imported: true
last_checked: 2026-12-19
changed: rewritten
---

Enter an angle in a web page and watch a servo turn. The browser will send the angle to a local Node.js server. Node will pass it over USB to an Arduino Uno, which will move the servo. You'll need a little JavaScript and Arduino experience.

## Project Demo

To see what you will make, click [here](https://www.youtube.com/watch?v=PcS9evUyXaE&feature=youtu.be) or click on the image below, it will take you to Youtube where the demo is available.

<a href="https://www.youtube.com/watch?v=PcS9evUyXaE&feature=youtu.be" target="blank" >![final demo image](https://cdn.hackclub.com/01a2b49a-8d64-7f2b-85aa-55879ea574ee/finaldemo.png)</a>

You will notice that on entering an angle on the website and clicking submit the servo motor will rotate to the specified angle.

## What you'll need

- An Arduino Uno R3 and a USB data cable
- A small positional servo such as an SG90, rated for 5 V and able to move from 60° to 120°
- A regulated 5 V supply with enough current for your servo's stall rating, a matching connector and jumper wires
- The [Arduino IDE](https://www.arduino.cc/en/software/) and [Node.js LTS](https://nodejs.org/en/download/) on the computer connected to the Uno

## Step 1: Connect the servo

Keep both supplies disconnected while wiring. Check your servo's labels or datasheet since wire colours vary. Leave the servo arm clear of anything it could hit.

| Servo lead | Connect to |
| --- | --- |
| Signal, often orange | Uno digital pin 10 |
| Power, often red | External supply positive |
| Ground, often brown | External supply negative and Uno GND |

The Uno and servo need a common ground for the signal. The servo draws extra current when it starts or stalls, so [power it from its own supply](https://docs.arduino.cc/learn/electronics/servo-motors/). Keep the positive supply lead separate from the Uno’s 5 V pin.

## Step 2: Teach the Uno to read an angle

Open the Arduino IDE. Install **Servo** by Arduino from Library Manager if you don't already have it. Select **Arduino Uno** and the port that appears when you connect the board over USB. Note the port name from **Tools → Port**, such as `COM4` or `/dev/ttyACM0`.

Upload this sketch.

```cpp
#include <Servo.h>

Servo motor;

void setup() {
  Serial.begin(9600);
  motor.attach(10);
  motor.write(90);
}

void loop() {
  if (Serial.available() > 0) {
    int angle = Serial.read();
    if (angle >= 60 && angle <= 120) {
      motor.write(angle);
    }
  }
}
```

Turn on the external supply. The servo starts at its centre position. `Serial.read()` takes one byte from the USB serial connection. One byte holds an integer from 0 to 255, so a single byte is enough for our angles. The sketch ignores anything outside our test range.

Close the Serial Monitor before starting Node. Only one program can use the port at a time.

## Step 3: Write the server

Open a terminal in a new project folder and run these commands.

```sh
npm init -y
npm install express serialport
mkdir public
```

Make a file called `index.cjs` next to the `public` folder. [SerialPort](https://serialport.io/docs/guide-usage/) opens the Arduino port at the same 9600 baud as the sketch. Express serves the web page and handles requests for a new angle.

```js
const express = require('express')
const { SerialPort } = require('serialport')

const port = new SerialPort({ path: process.argv[2], baudRate: 9600 })
const app = express()
app.use(express.static('public'))
app.use(express.json())

app.post('/angle', (req, res) => {
  if (req.get('Origin') !== 'http://127.0.0.1:8000') {
    return res.sendStatus(403)
  }
  const angle = req.body?.angle
  if (!Number.isInteger(angle) || angle < 60 || angle > 120) {
    return res.status(400).send('Enter a whole number from 60 to 120.')
  }
  if (!port.isOpen) return res.status(503).send('Check the USB connection.')
  port.write(Buffer.from([angle]), error => {
    if (error) return res.status(503).send('The serial write failed.')
    res.send('Sent ' + angle + ' degrees')
  })
})

port.on('error', error => console.error(error.message))
port.on('open', () => {
  app.listen(8000, '127.0.0.1', () => console.log('Open http://127.0.0.1:8000'))
})
```

The server listens only on this computer and accepts angle changes from our page. `Buffer.from([angle])` sends a single number. Sending the text `"90"` would send two characters instead.

## Step 4: Make the page

Create `public/index.html`. The form checks the input, then `fetch` sends a JSON request to our server. The server checks the number again before touching the motor.

```html
<!doctype html>
<html lang="en">
  <meta charset="utf-8">
  <title>Servo control</title>
  <form>
    <label>Angle in degrees
      <input type="number" min="60" max="120" value="90" required>
    </label>
    <button>Move</button>
  </form>
  <p role="status"></p>
  <script>
    const form = document.querySelector('form')
    const input = document.querySelector('input')
    const message = document.querySelector('p')
    form.addEventListener('submit', async event => {
      event.preventDefault()
      try {
        const response = await fetch('/angle', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ angle: input.valueAsNumber })
        })
        message.textContent = await response.text()
      } catch {
        message.textContent = 'Check that the server is running.'
      }
    })
  </script>
</html>
```

## Step 5: Move the servo

From the project folder run `node index.cjs COM4`, replacing `COM4` with your port. For example, on Linux you might run `node index.cjs /dev/ttyACM0`. Wait a few seconds for the board to restart.

Open `http://127.0.0.1:8000` in a browser on that computer. Try 75°, 105° and 90°. The arm should move one way, then the other, then back to the centre. Try 200° and check that the form refuses it.

If the page says the angle was sent but the motor stays still, check the selected port. Disconnect power before checking the ground and signal wires. Stop Node with **Ctrl+C** and turn off the servo supply when you're done.

Want to take it further? Replace the number field with three buttons for the three angles you just tested.
