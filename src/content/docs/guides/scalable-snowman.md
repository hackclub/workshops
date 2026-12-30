---
title: "Scalable Snowman"
description: "Create your own scalable snowman using Python Turtle!"
type: workshop
authors:
  - { name: "JakeGerber", github: "JakeGerber" }
source: "https://workshops.hackclub.com/scalable_snowman/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Graphics and art"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28ff0-8f2f-7af2-8785-f6aa9d9d64f2/0image.png"
imported: true
last_checked: 2026-12-19
changed: rewritten
---

<img src="https://cdn.hackclub.com/01a28ff0-836b-7f48-8577-55f3c47341aa/0screenshot__1406_.png" width="900" alt="Snowman Example">

Have you ever had a dream where you used Python's turtle library to draw snowmen to your computer screen that you can control with your keyboard? Probably not (it would be really weird if you did) but who cares because that's what we're going to make today! It's cool I swear. Let's create your own scalable snowmen to move around the screen!

<img src="https://cdn.hackclub.com/01a2b495-2181-7f18-bcc6-745015c9728b/693c5ec302f67ef040ad65f21bb25684.gif" width="380" alt="Snoopy Winter Gif">

## Setting up

[Set up Python](/docs/place-to-code/#python) on your own computer and make a file called `main.py`. The drawing opens in its own window, so an online editor won't do.

## Initial Statements

Let's Begin! Here are some initial statements that we want to add for our program.

<img src="https://cdn.hackclub.com/01a2b495-222c-793f-be8e-07dae8f0358f/giphy.gif" width="380" alt="Frosty the Snowman Gif">

*Note: all the following code should be added in the `main.py` file.*

```py
import turtle
```

Import the [turtle library](https://docs.python.org/3/library/turtle.html). We will be using this to draw to the screen.

```py
radius1 = float(input("What radius for the first circle?: "))
radius2 = float(input("What radius for the second circle?: "))
radius3 = float(input("What radius for the third circle?: "))
```

Each `input()` gives us text, so `float()` turns it into a number. Give the head, middle and bottom one positive radius each. Try `25`, `35` and `45` to start.

```py
turtle.speed(0)
turtle.hideturtle()
turtle.bgcolor("black")
```

- Set the turtle speed to zero (so it draws instantly), hide the cursor, and make the background black (or any color you want).

## Snowman Function

Okay! Now we're ready to start drawing. Add the next four blocks in order. They make up **one** function.

### Head and Body Pieces

<img src="https://cdn.hackclub.com/01a2b495-22e2-7b78-98e8-73cf002d6806/giphy.gif" width="380" alt="Snowman Gif">

```py
def Snowman(x, y, radius1, radius2, radius3):
    turtle.up()
    turtle.color("lightblue")
    top = y + 2 * radius1
    for radius in (radius1, radius2, radius3):
        turtle.goto(x, top - radius)
        turtle.dot(2 * radius)
        top -= 2 * radius
```

Imagine the point `(x, y)` where the snowman's head sits on his body. We start two head radii above that point. Each time around the loop, we go down one radius to the centre of the next snowball. `dot()` takes a **diameter**, so we give it twice the radius. Subtract that same amount from `top` and we're ready for the next snowball!

### Drawing the Eyes

<img src="https://cdn.hackclub.com/01a28ff0-85a5-735f-9ba5-b4fcb713dc87/0screenshot__1409_.png" width="380" alt="Snowman Head and Body">

```py
    eye_y = y + 1.2 * radius1
    for offset in (-radius1 / 2, radius1 / 2):
        turtle.goto(x + offset, eye_y)
        turtle.dot(radius1 / 3, "blue")
```

The head is centred at `(x, y + radius1)`. We want the eyes a little higher, so we go up 1.2 head radii. The two offsets put one eye half a radius to the left and one to the right.

### Drawing the Nose

<img src="https://cdn.hackclub.com/01a28ff0-8823-71b6-8a0c-95aaed08ea35/0screenshot__1410_.png" width="380" alt="Snowman Eyes">

```py
    turtle.goto(x, y + radius1)
    turtle.setheading(270)
    turtle.color("orange")
    turtle.down()
    turtle.begin_fill()
    for side in range(3):
        turtle.forward(radius1 / 2)
        turtle.left(120)
    turtle.end_fill()
    turtle.up()
```

Start in the middle of the face and point straight down (270 degrees). Three equal sides and three 120-degree turns give us a little orange triangle. Lift the pen afterwards so the carrot doesn't trail down to the buttons!

### Drawing the Buttons

<img src="https://cdn.hackclub.com/01a28ff0-8a92-7c56-9076-d5ce2efe7308/0screenshot__1411_.png" width="380" alt="Snowman Nose">

```py
    for i in range(1, 4):
        turtle.goto(x, y - i * radius2 / 2)
        turtle.dot(radius2 / 3, "orange")
```

The middle snowball starts at `y` and is two radii tall. Three half-radius steps put our buttons evenly down the middle.

## Calling the Snowman Function

Back at the left margin, add this new function.

```py
def draw():
    turtle.clear()
    spacing = 2 * max(radius1, radius2, radius3) + 20
    for offset in (-spacing, 0, spacing):
        Snowman(x + offset, y, radius1, radius2, radius3)
    turtle.update()
```

We draw three snowmen side by side. Spacing them by the biggest diameter plus 20 leaves a little gap, even when you change their sizes. `clear()` erases the last frame and `update()` shows the new one.

## Movement

```py
def left():
    global x
    x -= 10
    draw()

def right():
    global x
    x += 10
    draw()
```

Both functions change the same `x` position, so we use `global x`. Subtracting ten moves everyone left. Adding ten moves them right.

You're sooooooo close to finishing! Add this at the very end of the file.

```py
x = 0
y = radius2 + radius3 - radius1
turtle.tracer(0)
draw()
turtle.onkeypress(left, "a")
turtle.onkeypress(right, "d")
turtle.listen()
turtle.mainloop()
```

The starting `y` centres the stack vertically. `tracer(0)` lets `draw()` update the whole window at once. Pass `left` and `right` without parentheses so Turtle can call them when a key is pressed. `listen()` gives the window keyboard focus and `mainloop()` keeps it open.

Run `python main.py`, enter `25`, `35` and `45`, then click the drawing window. Press **A** or **D** to move the whole row. Run it again with smaller radii and see how the faces and spacing scale too!

## Final Code

You're fully equipped to create an army of snowmen.

<details>
<summary>Final code</summary>

```py
import turtle
radius1 = float(input("What radius for the first circle?: "))
radius2 = float(input("What radius for the second circle?: "))
radius3 = float(input("What radius for the third circle?: "))
turtle.speed(0)
turtle.hideturtle()
turtle.bgcolor("black")

def Snowman(x, y, radius1, radius2, radius3):
    turtle.up()
    turtle.color("lightblue")
    top = y + 2 * radius1
    for radius in (radius1, radius2, radius3):
        turtle.goto(x, top - radius)
        turtle.dot(2 * radius)
        top -= 2 * radius

    eye_y = y + 1.2 * radius1
    for offset in (-radius1 / 2, radius1 / 2):
        turtle.goto(x + offset, eye_y)
        turtle.dot(radius1 / 3, "blue")

    turtle.goto(x, y + radius1)
    turtle.setheading(270)
    turtle.color("orange")
    turtle.down()
    turtle.begin_fill()
    for side in range(3):
        turtle.forward(radius1 / 2)
        turtle.left(120)
    turtle.end_fill()
    turtle.up()

    for i in range(1, 4):
        turtle.goto(x, y - i * radius2 / 2)
        turtle.dot(radius2 / 3, "orange")

def draw():
    turtle.clear()
    spacing = 2 * max(radius1, radius2, radius3) + 20
    for offset in (-spacing, 0, spacing):
        Snowman(x + offset, y, radius1, radius2, radius3)
    turtle.update()

def left():
    global x
    x -= 10
    draw()

def right():
    global x
    x += 10
    draw()

x = 0
y = radius2 + radius3 - radius1
turtle.tracer(0)
draw()
turtle.onkeypress(left, "a")
turtle.onkeypress(right, "d")
turtle.listen()
turtle.mainloop()
```

</details>

## Hacking

Here are some examples of ways you can take this project further:

- Random Colors
- Random Sizes
- Adding Trees
