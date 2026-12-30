---
title: "Dice Rolling"
description: "Create a dice rolling simulator with Python and turtle!"
type: workshop
authors:
  - { name: "JakeGerber", github: "JakeGerber" }
source: "https://workshops.hackclub.com/dice_rolling/"
license: "CC BY-SA 4.0"
topics: ["Games"]
category: "Classic games"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fe9-97fc-7c28-8f72-c3db4e9ab140/0screenshot__1424_.png"
imported: true
changed: rewritten
---

Create the dice rolling simulation of your dreams with this workshop by using Python and the turtle library. It's cool even if you don't play DND! Maybe you just like rolling dice?

<img src="https://cdn.hackclub.com/01a28fe9-97fc-7c28-8f72-c3db4e9ab140/0screenshot__1424_.png" width="900" alt="Dice Rolling Example">

## Getting started

[Set up Python](/docs/place-to-code/#python) on your own computer and make a file called `main.py`. The drawing opens in its own window, so an online editor won't do.

## Start with the space bar

Create an empty `dice.py` alongside `main.py`. We’ll put the drawing code there. In `main.py`, write:

```py
import dice
import turtle

def reroll():
  turtle.clear()
  turtle.tracer(0, 0)
  dice.Die(0, 0, 100, 10, "black", "red")

  dice.Die(0, 150, 100, 10, "black", "red")

  dice.Die(0, -150, 100, 10, "black", "red")
  turtle.update()

reroll()

turtle.onkey(reroll, "space")

turtle.listen()
turtle.mainloop()
```

When we call `reroll()`, we clear the old dice, draw three new ones and update the window. `tracer(0, 0)` keeps turtle from repainting the screen after every tiny move. The three calls to `dice.Die` give the dice different vertical positions so they don’t cover each other.

Notice how `onkey` gets `reroll` without the parentheses. We’re handing turtle a function to call later, when you release the space bar. Wait to run the game until we’ve added `Die` to `dice.py`.

## Creating the `dice.py` file

Open `dice.py`. The files should live in the same folder.

<img src="https://cdn.hackclub.com/01a28fe9-9de4-7ff7-9bce-01d6c67c0313/0screenshot__1421_.png" width="600" alt="An empty file called dice.py, next to main.py">

```py
import turtle
import random
```

For the rest of the workshop, all code will be written in `dice.py` unless specified otherwise.

Add these statements to the top so we can access the `turtle` and `random` libraries. The `random` library allows us to generate random numbers.

## Drawing the Box

<img src="https://cdn.hackclub.com/01a28fe9-a06a-7b2b-9ed2-ac131fea65a4/0screenshot__1425_.png" width="380" alt="Drawn Box">

Add `drawBox` below the imports. Starting at the upper-left corner `(x, y)`, the turtle faces right. Each trip through the loop draws one side and turns a quarter of a circle. After four turns we’re back at the start. `begin_fill()` and `end_fill()` fill the square with the color we chose.
```py
def drawBox(x, y, size, color):
  turtle.color(color)
  turtle.setheading(0)
  turtle.up()
  turtle.goto(x, y)
  turtle.begin_fill()
  for _ in range(4):
    turtle.forward(size)
    turtle.right(90)
  turtle.end_fill()
```

## Rolling the Die

<img src="https://cdn.hackclub.com/01a28fe9-a2ba-738b-8f1d-46a2b1b384a5/0screenshot__1429_.png" width="380" alt="Dots on the Box">

The little dots on a die are called pips. Imagine a three-by-three grid over the square. Number the columns from left to right and the rows from top to bottom, both starting at zero. The top-left cell is `(0, 0)` and the center is `(1, 1)`.

Look at a die. Odd rolls need a center pip. Every roll from two up needs the first diagonal, four and up need the other diagonal, and six needs two more pips in the middle row. Add this function below `drawBox`:

```py
def rolls(x, y, size, radius, color, roll):
  turtle.color(color)
  turtle.up()
  pips = []
  if roll in (1, 3, 5):
    pips.append((1, 1))
  if roll >= 2:
    pips.extend([(0, 0), (2, 2)])
  if roll >= 4:
    pips.extend([(2, 0), (0, 2)])
  if roll == 6:
    pips.extend([(0, 1), (2, 1)])

  cell = size / 3
  for column, row in pips:
    turtle.goto(x + (column + 0.5) * cell, y - (row + 0.5) * cell)
    turtle.dot(2 * radius, color)
```

`append` adds a single position and `extend` adds a pair. Try tracing a five. Which two cells stay empty on the middle row?

Each cell spans a third of the square. Adding 0.5 aims for the center of the cell. Rows increase downward, so we subtract the distance from `y`. Turtle’s `dot` takes a diameter, twice the radius.

## Putting It All Together

Add `Die` after `rolls`. We pass it the centre of a die, so it subtracts half the size from `x` and adds half to `y` to find the top-left corner. `random.randint(1, 6)` can return either endpoint, just like a real die.
```py
def Die(x, y, size, radius, color1, color2):
  turtle.speed(0)
  turtle.hideturtle()
  x -= (size/2)
  y += (size/2)
  drawBox(x, y, size, color1)
  rolls(x, y, size, radius, color2, random.randint(1, 6))
```

The `drawBox()` and `rolls()` functions are called with their respective parameters.

## You're done!

Save both files. In IDLE, open `main.py` and press F5, or run `python main.py` from the project folder. Click the drawing window and press Space to reroll. To check a particular face, temporarily replace `random.randint(1, 6)` with a number from 1 to 6.

<img src="https://cdn.hackclub.com/01a2b487-e3fe-7415-9bec-be528878ce94/yay.gif" width="380" alt="Yay Gif">

<details>

<summary>Here's the final code:</summary>

## main.py
```py
import dice
import turtle

def reroll():
  turtle.clear()
  turtle.tracer(0, 0)
  dice.Die(0, 0, 100, 10, "black", "red")

  dice.Die(0, 150, 100, 10, "black", "red")

  dice.Die(0, -150, 100, 10, "black", "red")
  turtle.update()

reroll()

turtle.onkey(reroll, "space")

turtle.listen()
turtle.mainloop()
```

## dice.py
```py
import turtle
import random

def drawBox(x, y, size, color):
  turtle.color(color)
  turtle.setheading(0)
  turtle.up()
  turtle.goto(x, y)
  turtle.begin_fill()
  for _ in range(4):
    turtle.forward(size)
    turtle.right(90)
  turtle.end_fill()

def rolls(x, y, size, radius, color, roll):
  turtle.color(color)
  turtle.up()
  pips = []
  if roll in (1, 3, 5):
    pips.append((1, 1))
  if roll >= 2:
    pips.extend([(0, 0), (2, 2)])
  if roll >= 4:
    pips.extend([(2, 0), (0, 2)])
  if roll == 6:
    pips.extend([(0, 1), (2, 1)])

  cell = size / 3
  for column, row in pips:
    turtle.goto(x + (column + 0.5) * cell, y - (row + 0.5) * cell)
    turtle.dot(2 * radius, color)

def Die(x, y, size, radius, color1, color2):
  turtle.speed(0)
  turtle.hideturtle()
  x -= (size/2)
  y += (size/2)
  drawBox(x, y, size, color1)
  rolls(x, y, size, radius, color2, random.randint(1, 6))
```

</details>

## More You Can Create

The fun doesn't stop here! Here a few ways you can hack on this project:

- Add Randomized Colors
- Add Nine Possible Choices
- Choose the Number of Dice

Happy hacking!
