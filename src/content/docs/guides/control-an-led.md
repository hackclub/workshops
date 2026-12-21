---
title: "Control an LED!"
description: "Build an IoT project with Cayenne on your Raspberry Pi"
type: workshop
authors:
  - { name: "1061999", github: "1061999" }
source: "https://workshops.hackclub.com/control_an_led/"
license: "CC BY-SA 4.0"
topics: [Hardware]
tags: ["raspberry pi"]
category: "Raspberry Pi"
difficulty: beginner
time: "30 minutes"
imported: true
---

Raspberry Pi has become an integral part of IoT projects.

The **Internet of Things** (IoT) is a system of interrelated computing devices, mechanical and digital machines, objects, animals or people that are provided with unique identifiers and the ability to transfer data over a network without requiring human-to-human or human-to-computer interaction.

In this project, we are going to use a "drag and drop" IoT project builder platform called [Cayenne](http://cayenne.mydevices.com). With this platform, we can read sensor data, control actuators, etc. without having to worry about complicated code writing.

First of all, we are going to control an LED bulb using the Cayenne app (Cayenne can also be accessed through a browser).

## Things Needed

- A Raspberry Pi connected to the internet
- Breadboards
- An LED
- 220Ω resistor
- Female to male jumper wires
- An Android phone or a computer connected to the same network

All equipment is available for purchase from most electronic retailers. A great place to find it may be where you purchased your Raspberry Pi.

Turn on your Raspberry Pi and connect it to your network.

Then download the Cayenne app from the Google Play Store or Apple Store, or you can use the online version on their [website](http://cayenne.mydevices.com).

1. Create your free account.

![Cayenne Sign In](https://cdn.hackclub.com/01a28fe9-261d-7a64-8384-c86cd5943124/4cayenne_sign_in.png)

2. Click the **+** on the right top side to add new devices.

![Cayenne List](https://cdn.hackclub.com/01a28fe9-28a6-7603-b676-1811b7167e91/3cayenne_list.png)

3. Select the Raspberry Pi icon

![Add Device](https://cdn.hackclub.com/01a28fe9-2adf-77be-a500-c2e466d9040d/0add_device.png)

4. Follow the instructions and search for your Raspberry Pi

![My Devices](https://cdn.hackclub.com/01a28fe9-2d0d-7c5f-ab51-0ba240d85dc4/9my_devices.png)

![Looking for Devices](https://cdn.hackclub.com/01a28fe9-2f9d-75a9-ba01-06a43559f024/8looking_for_devices.png)

5. Cayenne will automatically detect your Raspberry Pi. If it did not automatically connect you, you can also manually type in the IP address of your Pi. See [this workshop](../remote-viewing-raspi/) for how to find your IP address.

![Your Raspberry Pi](https://cdn.hackclub.com/01a28fe9-3283-7913-b0de-64a618a7d2fb/3your_raspi.png)

6. Select your Raspberry Pi and click setup. This will then initialize the installation of required files on to the Raspberry Pi.

![Setup Button](https://cdn.hackclub.com/01a28fe9-34cc-7ab1-8c22-b53a6e7eb991/2setup_button.png)

7. It will take 5 min or so to complete this setup. You can go enjoy a a nice afternoon snack while you wait, or you can just sit back and relax.

![Installing Libraries](https://cdn.hackclub.com/01a28fe9-36fb-74de-8005-c10659743a91/7installing_libraries.png)

8. Once it is done, select your device from the interface.

![Select Device](https://cdn.hackclub.com/01a28fe9-3932-7385-8d9b-5913bcb8bf94/1select_device.png)

9. You will be able to see various parameters on the screen, and on the other tab you can see the state and details about GPIO.

![Device Dashboard](https://cdn.hackclub.com/01a28fe9-3b7d-7b6b-8fdb-833572251531/6device_dashboard.png)

![Pin Dashboard](https://cdn.hackclub.com/01a28fe9-3dc2-73af-b19d-2a71bab52b3d/0pin_dashboard.png)

10. Now connect your LED to your Raspberry Pi using a breadboard and two jumper wires. Follow the diagram below.

![Circuit](https://cdn.hackclub.com/01a28fe9-4040-75ea-9d41-ef3937bdc18b/5circuit.png)

Positive end of the LED should be connected to GPIO 17 of Raspberry Pi. The negative end can be connected to any of the GND available in the Raspberry Pi.

Follow the Raspberry Pi GPIO specification sheet for clarification.

**⚠️ Don't forget the resistor - directly connecting the LED will sometimes damage it!**

11. Click the + icon on the top right section of the first tab and select light from the actuators and then light switch.

![Add Light](https://cdn.hackclub.com/01a28fe9-42ee-75ef-8128-5771bd02431a/1add_light_1.png)

12. Fill in the information needed as specified below:

- First field: Name it as **Light switch**
- Second field: Select **Raspberry Pi**
- Third field: Select **Integrated GPIO**
- Fourth filed: choose **11**, since we have connected our LED to GPIO 17 which is on pin 11.
- **Enable** Invert Logic
- Leave the other two fields as is.
- Then click add button below.

![Add Light 2](https://cdn.hackclub.com/01a28fe9-45b2-7d87-bbbb-5a9df34f96a8/2add_light_2.png)

That's it, you have successfully configured your Raspberry Pi. A button should appear on the interface. Now click that button that you have created, and you should see the LED turning ON! 💡

You have completed your very first IoT project. Since Cayenne is very easy to use, you can make your own projects by hooking up different modules and sensors. All you need is that maker mind and that passion to learn how things work. If you have any questions, Google is always your best helper!

We will be adding projects to this series in the future. For now, you can check out [Cayenne's website](https://mydevices.com/cayenne/videos/) for more beginner-friendly tutorials!

Hack it away!
