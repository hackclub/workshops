---
title: "Test a high-altitude balloon payload"
description: "Check battery life, cold and drop survival before your payload flies."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/apex/blob/main/real-website/src/content/resources/testing.md"
license: none
topics: ["Hardware"]
languages: []
ysws: apex
difficulty: beginner
time: "10 minutes plus test runs"
finish: false
imported: true
changed: rewritten
---

Throughout the build process, it is _very important_ to test your payload! Finding a loose connector on the bench is much easier than tracking down a gap in your data after a flight.

First, write down what you expect to record, how often, and how long the experiment needs to run. Include the wait before launch and the time it might take to recover your payload. Take a photo of the wiring and note the battery and software version. Use the same setup for each run so you can compare results.

### Battery life test

1. At room temperature, run the experiment with the sensors, radio and data logging set up as they'll be used. Note the start time and confirm that the first reading was saved.
2. Supervise the test for your planned duration plus a margin. Stay within the battery manufacturer's operating limits. Stop if a component gets unusually hot, swells or shows damage.
3. Shut down normally and open the saved log on another device. Check the first and last timestamps and look for missing readings or unexpected restarts. A glowing power LED tells you very little about whether your experiment worked!

### Cold test

Check the operating temperature range of **every** part, including the battery. If you have access to a supervised lab with a suitable temperature chamber, agree on an in-range test temperature with the supervisor. Repeat the same logging test there, recording the temperature inside the enclosure. Follow the lab's procedure for warming it up and preventing condensation before opening it.

Compare the log with your room-temperature run. Did the clock reset or a sensor stop reporting? If you don't have suitable facilities, record cold performance as untested. Don't improvise a chamber with dry ice or put a powered payload in a household freezer.

### Landing test

Start with the empty enclosure. Use secured, inert stand-ins for the electronics and battery that match their mass and placement. Photograph the mounts. With a supervisor, clear a small test area and release the closed box from just above a padded surface. Keep hands and feet clear. Inspect the seams, mounting points and the position of the weights. Stop if anything breaks loose.

Check the fit of the actual parts again with power disconnected. After any repairs, repeat the bench test. A low drop only checks for obvious mounting problems. It can't certify your payload for flight.

### Keep a record

For each test, save the log or photos alongside a row like this.

| Test | Expected | Observed | Change and retest |
| --- | --- | --- | --- |
| Bench run | One reading every minute | Gap after 20 minutes | Reseat the sensor cable and repeat |

Replace that example with your own results. Flag any missing tests and unresolved failures for your flight team before you make a launch decision.
