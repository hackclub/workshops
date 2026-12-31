---
title: "Space Bar Games"
description: "Make two games where you press the space bar as fast as possible!"
type: workshop
authors:
  - { name: "JakeGerber", github: "JakeGerber" }
source: "https://workshops.hackclub.com/space_game/"
license: "CC BY-SA 4.0"
topics: [Games]
category: "Classic games"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28ff1-109f-74ba-8623-0c3eeceaab5c/0screenshot__1446_.png"
imported: true
last_checked: 2026-12-19
changed: rewritten
---

We all love spamming the space bar, so let's make two games based on it. In the first, try to press it 100 times as fast as possible. In the second, try to squeeze as many presses as you can into five seconds.

<img src="https://cdn.hackclub.com/01a28ff1-109f-74ba-8623-0c3eeceaab5c/0screenshot__1446_.png" width="580" alt="Space Game 1 Example">

<img src="https://cdn.hackclub.com/01a28ff1-12c1-7a5b-b7e0-6e9027554a5a/0screenshot__1449_.png" width="580" alt="Space Game 2 Example">

## Setting up

[Set up Python](/docs/place-to-code/#python) on your own computer and make a file called `main.py`. The drawing opens in its own window, so an online editor won't do.

## Draw the instructions

Add the following blocks to `main.py` in order. Each function appears once, so start every `def` at the left margin.

We’ll use [turtle](https://docs.python.org/3/library/turtle.html) to write text in the window and [time](https://docs.python.org/3/library/time.html) to measure how long a round lasts.

```python
import time
import turtle

turtle.hideturtle()
turtle.up()
turtle.goto(-150,0)

start = 0
spacePress = 0
turtle.write("Left: 100 presses     Right: 5 seconds", font=("Arial", 8, "normal"))
```

`hideturtle()` hides the cursor, and `up()` lifts the pen so moving it won’t draw a line. `goto` puts the start of the text a little to the left of the centre.

## Keep track of the round

```python
game1Playing = False

game2Playing = False
timerActive = False
timeVal = 0
timerGeneration = 0
```

At first neither game is running. `spacePress` counts presses in either game. Game 2 also needs a countdown. We’ll change `timerGeneration` every time we switch games so an old countdown can’t end a new round.

## Left arrow

```python
def left():
  global game1Playing
  global game2Playing
  global timerActive
  global timerGeneration
  global start
  global spacePress
  timerGeneration += 1
  game1Playing = True
  game2Playing = False
  timerActive = False
  spacePress = 0
  start = time.monotonic()
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Press the space bar!", font=("Arial", 10, "normal"))
```

This function resets the score and starts the clock for Game 1. `global` lets us assign new values to the variables we made outside the function. `time.monotonic()` is a clock that keeps moving forward even if someone changes the computer’s date or time.

## Right arrow

```python
def right():
  global game1Playing
  global game2Playing
  global timerActive
  global timerGeneration
  global spacePress
  timerGeneration += 1
  game1Playing = False
  game2Playing = True
  timerActive = False
  spacePress = 0
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Press the space bar!", font=("Arial", 10, "normal"))
```

Game 2 waits for the first space press before starting the timer. That’s why `timerActive` still says `False` here.

## Start the timer

```python
def TimerActivate():
  global timeVal
  global timerGeneration
  timerGeneration += 1
  timeVal = 5
  updateTimer(timerGeneration)

def updateTimer(generation):
  global game2Playing
  global timerActive
  global timeVal

  if generation != timerGeneration:
    return

  if timeVal <= 0:
    game2Playing = False
    timerActive = False
    turtle.clear()
    turtle.goto(-15, 0)
    turtle.write(f"Presses: {spacePress}", font=("Arial", 10, "normal"))
    return

  turtle.clear()
  turtle.goto(-100, 0)
  turtle.write("Seconds Remaining: " + str(timeVal), font=("Arial", 10, "normal"))
  timeVal -= 1
  turtle.ontimer(lambda: updateTimer(generation), 1000)
```

The first update displays 5, then schedules the next one a second later. When the countdown reaches zero, the callback displays the score and stops Game 2. Because it never calls `time.sleep()`, space-bar events continue to be handled during the countdown. The generation number makes callbacks from a previous game stop when the player switches modes or starts a new round.

## Space bar

```python
def space():
  global game1Playing
  global spacePress
  global timerActive
  global game2Playing
  spacePressAmt = 100
  if game1Playing:
    spacePress += 1
    turtle.clear()
    turtle.goto(-50,0)
    turtle.write(str(spacePress) + "/" + str(spacePressAmt) + " presses", font=("Arial", 10, "normal"))

    if spacePress >= spacePressAmt:
      end = time.monotonic()
      turtle.clear()
      turtle.goto(-50,0)
      turtle.write("Time is " + str(round(end-start,2)) + " seconds!", font=("Arial", 10, "normal"))
      game1Playing = False
  elif game2Playing:
    spacePress += 1
    if not timerActive:
      timerActive = True
      TimerActivate()
```

Every press adds one to the score. In Game 1 we display the count until the player reaches 100, then subtract the start time from the finish time. In Game 2 the first press starts the timer, and the remaining presses just add to the count.

## Connect the keys

```python
turtle.onkey(space, "space")
turtle.onkey(left, "Left")
turtle.onkey(right, "Right")

turtle.listen()
turtle.mainloop()
```

`onkey` connects each key release to its function. `listen` gives the window keyboard focus, and `mainloop` keeps it open to receive events.

Run `python main.py` (or `python3 main.py`). Press Left and try the 100-press challenge. Next press Right and tap Space once. After five seconds you should see one press, even if you never hit Space again. Try starting a new round halfway through the countdown!

## Final code

<details>
<summary>Complete main.py</summary>

```python
import time
import turtle

turtle.hideturtle()
turtle.up()
turtle.goto(-150,0)

start = 0
spacePress = 0
turtle.write("Left: 100 presses     Right: 5 seconds", font=("Arial", 8, "normal"))

game1Playing = False

game2Playing = False
timerActive = False
timeVal = 0
timerGeneration = 0

def left():
  global game1Playing
  global game2Playing
  global timerActive
  global timerGeneration
  global start
  global spacePress
  timerGeneration += 1
  game1Playing = True
  game2Playing = False
  timerActive = False
  spacePress = 0
  start = time.monotonic()
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Press the space bar!", font=("Arial", 10, "normal"))

def right():
  global game1Playing
  global game2Playing
  global timerActive
  global timerGeneration
  global spacePress
  timerGeneration += 1
  game1Playing = False
  game2Playing = True
  timerActive = False
  spacePress = 0
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Press the space bar!", font=("Arial", 10, "normal"))

def TimerActivate():
  global timeVal
  global timerGeneration
  timerGeneration += 1
  timeVal = 5
  updateTimer(timerGeneration)

def updateTimer(generation):
  global game2Playing
  global timerActive
  global timeVal

  if generation != timerGeneration:
    return

  if timeVal <= 0:
    game2Playing = False
    timerActive = False
    turtle.clear()
    turtle.goto(-15, 0)
    turtle.write(f"Presses: {spacePress}", font=("Arial", 10, "normal"))
    return

  turtle.clear()
  turtle.goto(-100, 0)
  turtle.write("Seconds Remaining: " + str(timeVal), font=("Arial", 10, "normal"))
  timeVal -= 1
  turtle.ontimer(lambda: updateTimer(generation), 1000)

def space():
  global game1Playing
  global spacePress
  global timerActive
  global game2Playing
  spacePressAmt = 100
  if game1Playing:
    spacePress += 1
    turtle.clear()
    turtle.goto(-50,0)
    turtle.write(str(spacePress) + "/" + str(spacePressAmt) + " presses", font=("Arial", 10, "normal"))

    if spacePress >= spacePressAmt:
      end = time.monotonic()
      turtle.clear()
      turtle.goto(-50,0)
      turtle.write("Time is " + str(round(end-start,2)) + " seconds!", font=("Arial", 10, "normal"))
      game1Playing = False
  elif game2Playing:
    spacePress += 1
    if not timerActive:
      timerActive = True
      TimerActivate()

turtle.onkey(space, "space")
turtle.onkey(left, "Left")
turtle.onkey(right, "Right")

turtle.listen()
turtle.mainloop()
```

</details>

## Hacking
Here are some ways to expand on the code!

- Randomize Background Color
- User Input for Time and Space Amount
- Win or Lose Scenarios
