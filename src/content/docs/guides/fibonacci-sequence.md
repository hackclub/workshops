---
title: "Fibonacci Graph Generator"
description: "Build a Fibonacci Graph Generator with Python!"
type: workshop
authors:
  - { name: "iamsid47", github: "iamsid47" }
source: "https://workshops.hackclub.com/fibonacci_sequence/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Data and charts"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fea-7dbf-7fc5-9918-c715c912bd75/0fibonacci-test2.png"
imported: true
last_checked: 2026-12-19
changed: improved
---

In this workshop, we will walk through how to build **a Fibonacci graph generator!**

![Fibonacci graph](https://cdn.hackclub.com/01a28fea-7dbf-7fc5-9918-c715c912bd75/0fibonacci-test2.png)

Yours will be the same kind of picture, in different colours.

The Fibonacci sequence is a peculiar series of numbers from classical mathematics that has found applications in advanced mathematics, nature, statistics, and computer science.

The Fibonacci sequence is a series of numbers where a number is the addition of the last two numbers, starting with 0, and 1. 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55… and so on.

![pascals triangle](https://cdn.hackclub.com/01a28fea-8036-70c8-9a4e-0371edbc0dae/02-pascals-triangle-science-photo-library.jpg)

You may have seen Pascal's Triangle in math class. The numbers along its shallow diagonals add up to the Fibonacci sequence.

You may also notice that the "Fibonacci graph" picture at the beginning of this workshop looks similar to the [Golden ratio](https://en.wikipedia.org/wiki/Golden_ratio). Divide a Fibonacci number by the one before it. As the numbers get bigger, that ratio gets closer to the golden ratio.

Sound interesting? Let's build it with Python!

## Getting started

[Set up Python](/docs/place-to-code/#python) on your own computer and make a file called `main.py`. The drawing opens in its own window, so an online editor won't do.

## Importing Modules

Let's start by importing the libraries we'll need for this workshop. At the top of the `main.py` file, add:

```python
import turtle
import math
```

[turtle](https://docs.python.org/3/library/turtle.html) is a library for Python that allows you to easily draw things. We'll be using it to draw our Fibonacci graph.

`math` is a library that will make some of our mathematical calculations easier.

## Setting up a display screen

Now, let's set up a Turtle screen. Under the import statements you just wrote, add:

```python
wn = turtle.Screen()
wn.setup(1000,800)
wn.bgcolor("white")
```

`turtle.Screen()` sets up a screen for us. `setup()` sets up the size of the screen (in our case, 1000 by 800). `bgcolor()` sets the background color of our screen (we're setting it to white).

## Generating a series of squares

Now that we've set up the window, we're ready to start drawing. Let's start by moving around the screen and generating a series of squares. Under all the code you just wrote, add:

```python
myTur = turtle.Turtle()
myTur.pensize(5)
myTur.color("Blue")
myTur.fillcolor("lightblue")
myTur.shape("turtle")
```

- `turtle.Turtle()` initializes a new Turtle.
- `pensize()` sets the size of the "pen" that we'll draw with. We're setting it to 5.
- `color()` sets the color of the pen. We're setting it to blue.
- `fillcolor()` sets the color used to fill shapes in. We're setting it to light blue.
- `shape()` sets the shape of our turtle. We're setting it to a "turtle", so a turtle-shaped thing will walk around the screen drawing everything!

Now, let's write the code that will calculate the value of the Fibonacci series and move the turtle accordingly. Under all the code, add a function called `main()`, like so:

```python
def main():
    valueOne = 0
    valueTwo = 1
    fib = 1
    myTur.penup()
    myTur.goto(90, 140)
    myTur.pendown()
    for i in range(8):
        drawSq(fib*20)
        # walk to the opposite corner, where the next square starts
        myTur.forward(fib*20)
        myTur.left(90)
        myTur.forward(fib*20)
        fib = valueOne + valueTwo
        valueOne = valueTwo
        valueTwo = fib
```

- First, we define the function.
- Then, we initialize three variables: `valueOne`, `valueTwo`, and `fib`.
- We move the turtle to a starting point, with the pen up so it doesn't draw on the way. This point keeps the finished picture in the middle of the window.
- We loop 8 times:
  - Drawing a square (we haven't defined the `drawSq()` function yet, but we will in a moment), passing in the length of its sides.
  - Walking along two sides of that square to the opposite corner. This leaves the turtle turned 90 degrees to the left, so the next square is built beside the ones before it, without covering them.
  - Resetting the value of `fib` to the sum of `valueOne` and `valueTwo`
  - Setting `valueOne` equal to `valueTwo`
  - Setting `valueTwo` equal to `fib`
  - When we do this 8 times, we draw 8 squares, and we'll start to see the Fibonacci sequence generate.

**Note:** We've multiplied the fib with 20 so that we'll get a magnified graph.

Now let's write the `drawSq()` function that we reference above. Add it under `main()`. Python only needs a function to exist by the time it runs, so it's fine that `main()` mentions it first.

```python
def drawSq(sides):
    myTur.begin_fill()
    for n in range(4):
        myTur.forward(sides)
        myTur.left(90)
    myTur.end_fill()
```

The turtle draws each side and turns left, four times. `begin_fill()` and `end_fill()` color in the shape drawn between them.

So far we've only described the functions. To run them, add these two lines at the very end of the file:

```python
main()
wn.exitonclick()
```

Run `python main.py`, and you'll see squares that grow as they wind around each other. Click the window to close it.

![Green squares of growing size, each one next to the last](https://cdn.hackclub.com/01a2cd3b-e818-7979-be84-8a29c2d86e09/squares.png)

Yay! You've completed the first section of this project!

Now, let's write some functions for creating the Golden Spiral.

## Drawing a Fibonacci spiral

Now that we've written the code to generate the squares, we can draw the Fibonacci spiral. Its quarter circles approximate the shape of a golden spiral.

The easiest way to do this is to create a second turtle for drawing the spiral. Under the previous turtle setup code, but above all of the functions, add:

```python
spiralTurtle = turtle.Turtle()
spiralTurtle.pensize(3)
spiralTurtle.color("red")
```

Next, under your other functions (above the `main()` and `wn.exitonclick()` lines at the end), add a function called `spiral()`

```python
def spiral():
    angle = 90
    spiralTurtle.penup()
    spiralTurtle.setpos(90, 140)
    spiralTurtle.pendown()
    # draw fibonacci spiral
    arc(20, angle)
    arc(20, angle)
    arc(40, angle)
    arc(60, angle)
    arc(100, angle)
    arc(160,angle)
    arc(260,angle)
    arc(420,angle)
```

Since we've magnified the graph by 20 in an earlier step, we set the radius for the curve to be generated within the first two squares to 20. After that, each radius is the next Fibonacci number times 20, the same as the side of the square it sits in. The starting position of the curve is set to (90, 140), the starting point of the first square. A quarter circle whose radius is the side of a square runs from one corner to the opposite one, so each arc ends exactly where the next square begins. Then, we just pass on the radius and the angle as arguments to the function called `arc()`, which we'll define in a moment.

If you're confused about how the value for the radius of the curve is calculated, here's an explanation for that:

<details>

<summary> Explanation </summary>

We're simply multiplying 20 with the numbers that are present in the Fibonacci sequence:<br>
For example:<br>

```
Number in Fibonacci series * 20 = radius
      1  *  20 = 20
      1  *  20 = 20
      2  *  20 = 40
      3  *  20 = 60
      5  *  20 = 100  ....and so on.
```

</details>

Now, let's define the `arc()` function that we invoked in the previous code. A turtle can only walk in straight lines, so this function works out how to split a curve into lots of short ones.

```python
def arc(r, angle):
    arc_length = 2 * math.pi * r * abs(angle) / 360
    n = int(arc_length / 4) + 1
    step_angle = angle / n
    step_length = 2 * r * math.sin(math.radians(step_angle / 2))

    # Begin with half a turn step.
    spiralTurtle.left(step_angle/2)
    arcLine(n, step_length, step_angle)
    spiralTurtle.right(step_angle/2)
```

- This function uses the radius and angle passed on as an argument to it.
- The **arc_length** variable calculates the length of the arc that is to be drawn inside each square.
- **n** is how many short lines to use: about one for every 4 pixels of curve.
- Each short line is a chord. If we split the triangle from the centre of the circle to the ends of that chord in half, we get a right triangle with hypotenuse `r` and angle `step_angle / 2`. Twice its opposite side gives us **step_length**. `math.radians()` converts degrees for `sin()`.
- Similarly, **step_angle** is how far the turtle turns after each one.
- It turns half a step to the left before the arc, and half a step back afterwards. This makes the short lines sit evenly on the curve, so the arc ends in the corner of the square.

Now, we need to define the **arcLine** function which is called in the above code. This is the function that actually draws the arc, one short line and one small turn at a time.

```python
def arcLine(n, length, angle):
    # Draws n line segments.
    for i in range(n):
        spiralTurtle.forward(length)
        spiralTurtle.left(angle)
```

And here is the golden curve it generates!

![Golden Curve with rectangles](https://cdn.hackclub.com/01a28fea-7dbf-7fc5-9918-c715c912bd75/0fibonacci-test2.png)


## Invoking the functions

Almost done! Now, to make this entire project functional and generate the Fibonacci graph, we need to call the spiral too. Change the lines at the very end of the file to:

```python
# main program loop
main()
spiral()
wn.exitonclick()
```

- First, we call the `main()` function we wrote near the beginning of this workshop.
- Then, we will call the `spiral()` function we wrote earlier.
- Finally, we call `wn.exitonclick()`, which will terminate the program whenever the user clicks on the display screen.

Run `python main.py` again. The red line should go from corner to corner through all eight squares. Click the window to close it.

## Voila!

![You did it](https://cdn.hackclub.com/01a2b488-7c78-7ec7-8c57-88a48a568ad4/giphy.gif)

You did it! You just created history's most amazing graph generation application for mathematics, in only around 60 lines of code!

## Hack It ;)

The fun doesn't stop here. Here are some ways you can take this project even further 🚀

- Instead of printing the whole graph, you can just print the number on the *n*th place.
- Draw the graph backwards, starting with the biggest square and winding in to the smallest.
- Ask for the number of elements (**nth value**) first, and draw the Golden Spiral up to that value only.
- Print just the sequence, without the Golden Spiral.
- Count how many of the numbers in the Fibonacci Sequence are prime.

Happy Hacking ♥
