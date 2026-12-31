---
title: "PyChristmas"
description: "Make Christmas greetings with Turtle graphics in Python."
type: workshop
authors:
  - { name: "raz8153", github: "raz8153" }
source: "https://workshops.hackclub.com/py_christmas/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Graphics and art"
languages: ["Python"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fef-249d-7d89-ad19-fc5699cb3e45/0image.png"
imported: true
changed: improved
---

In this workshop, we make a Christmas greeting using a Python library called [turtle](https://docs.python.org/3/library/turtle.html)!

Here's what we're going to make:

![A green Christmas tree with red balls and a yellow star above the words Merry Christmas, on a maroon background](https://cdn.hackclub.com/01a28fef-249d-7d89-ad19-fc5699cb3e45/0image.png)

# Getting Started

Let me give a brief idea of what we are going to do. We are going to make a greeting card with a maroon-ish background with text written on it saying ***"Merry Christmas"***. We are going to add a Christmas tree above the greeting. That is, we need a green tree with a brown stem, a yellow/golden star on top, and tiny red balls on either side of the tree.


To break it down a bit more, the leaves and stem will be made out of multiple boxes or rectangles, with tiny circles on either end of the rectangle. Finally, a star on top of the center.

![The tree drawn as outlines, so you can see the stacked rectangles it is made of](https://cdn.hackclub.com/01a2cd3b-eddc-732d-8a1c-c47403e1167a/outlines.png)

# Shall we start coding?

[Set up Python](/docs/place-to-code/#python) on your own computer and make a file called `main.py`. The drawing opens in its own window, so an online editor won't do.

We are gonna make 2 python files.
1.  `Figures.py` - A python file in which we code the functions that we will use to create the boxes/rectangles, the tiny circles, and the star.
2.  `main.py` - A python file in which we call the functions of boxes, circles and star to make a Christmas tree. And finally, we will add a greeting on the bottom of the screen as you saw above

Here's how the two files work together. `main.py` creates one turtle and calls it `pen`. Every time it wants a shape, it calls a function from `Figures.py` and hands `pen` over, so the function knows which turtle to draw with.

# Let's code Figures.py first.

In the same folder, create a second file and name it `Figures.py`. (Leave `main.py` for later.)

`Figures.py` doesn't need to import anything, because each function is handed the turtle it should use.

First, let's make a function to draw a rectangle

```python
def box1(pen, color, x, y, width, height):
    pen.penup()
    pen.color(color)
    pen.fillcolor(color)
    pen.goto(x,y)
    pen.pendown()
    pen.begin_fill()
    for i in range(2):
        pen.forward(width)
        pen.left(90)
        pen.forward(height)
        pen.left(90)

    pen.end_fill()
    pen.setheading(0)

```
   Let's break down this code.
```python
def box1(pen, color, x, y, width, height):
```
First we create the function definition with parameters:
1. The turtle to draw with (pen).
2. Color of the rectangle (color).
3. Position of the turtle/where to start drawing the rectangle from (x and y coordinates). The point `0, 0` is the middle of the window.
4. Width and height of the box/rectangle.

```python
    pen.penup()
    pen.color(color)
    pen.fillcolor(color)
    pen.goto(x,y)
    pen.pendown()
```
We use `penup()` and `pendown()` function to move the turtle without drawing anything (just like lifting the pen from the paper and keeping back on paper).
`goto(x,y)` decides the position of the turtle.
```python
    for i in range(2):
        pen.forward(width)
        pen.left(90)
        pen.forward(height)
        pen.left(90)
```
The code above is the one that draws the rectangle. This code moves the turtle to one side by the same distance as the width mentioned. Then, turns it to left (left of the turtle) and moves it to a distance same as the height. This process is repeated twice as it is put in a loop twice. Now we have a complete rectangle.
Are you still with me?

Let's make the star now shall we? Check the code below and see if you understand.

```python
def star(pen, color, x, y, size):
    pen.penup()
    pen.color(color)
    pen.fillcolor(color)
    pen.goto(x, y)
    pen.pendown()
    pen.begin_fill()
    for i in range (5):
        pen.forward(size)
        pen.right(144)
        pen.forward(size)

    pen.end_fill()
    pen.setheading(0)
```
The `size` parameter decides how big the star is.
Here, we move the turtle forward by a distance same as that of the size mentioned. Now, we turn the turtle to right by 144 degrees and move it by the same distance. Repeat the above steps 5 times and you will have a star. Each side of the star is made of two of these moves, so the star is `2 * size` wide. Got it?

Last function in this file to make the tiny balls on either sides of the boxes (green part) of the Christmas tree.
Go through the code.
```python
def balls(pen, color, x, y, radius):
    pen.penup()
    pen.color(color)
    pen.fillcolor(color)
    pen.goto(x, y)
    pen.pendown()
    pen.begin_fill()
    pen.circle(radius)

    pen.end_fill()
    pen.setheading(0)

```
Yes, `turtle` library has a circle function. Made our job pretty easy, didn't it?

 Our functions to make the figures are ready. Let's take a look at the whole code.

```python
def box1(pen, color, x, y, width, height):
    pen.penup()
    pen.color(color)
    pen.fillcolor(color)
    pen.goto(x,y)
    pen.pendown()
    pen.begin_fill()
    for i in range(2):
        pen.forward(width)
        pen.left(90)
        pen.forward(height)
        pen.left(90)

    pen.end_fill()
    pen.setheading(0)



def star(pen, color, x, y, size):
    pen.penup()
    pen.color(color)
    pen.fillcolor(color)
    pen.goto(x, y)
    pen.pendown()
    pen.begin_fill()
    for i in range (5):
        pen.forward(size)
        pen.right(144)
        pen.forward(size)

    pen.end_fill()
    pen.setheading(0)


def balls(pen, color, x, y, radius):
    pen.penup()
    pen.color(color)
    pen.fillcolor(color)
    pen.goto(x, y)
    pen.pendown()
    pen.begin_fill()
    pen.circle(radius)

    pen.end_fill()
    pen.setheading(0)
```
All good?
Now, let's move on to the next file.

# The main.py file
Now open the `main.py` file in your editor.

In this page, we are going to make a brown rectangle which will serve as the tree stem. Then, we are going to make multiple green rectangles stacked above each other. If each rectangle is smaller than the one below it, the whole image will have a Christmas tree like appearance.
Shall we begin?

```python
import turtle
from random import randint
from Figures import box1, star, balls

```
Here, we import the 'turtle' library, the 'randint' function from the 'random' library so that we can use it to generate a random integer, and our three functions from the 'Figures' file (which we just created).
Why do we need a random integer? We'll see.


```python
pen = turtle.Turtle()
pen.speed(0)

bg = turtle.Screen()
bg.setup(800, 640)
bg.bgcolor("#99004D") #Setting background color

y = -100
width = 240

```
`turtle.Turtle()` creates the turtle that will do all the drawing. The `speed()` function determines the speed of the turtle, ie, the speed in which the figures get drawn on the screen. When we set that to zero it moves as fast as it can.

Next, we set the background color to maroon using hexcode (#99004D).
Start the leaves at `y = -100`, just below the middle of the window. We’ll reduce `width` by 20 before drawing each layer, so our first rectangle will be 220 pixels wide.

```python
# Constructing the tree
box1(pen, "#4F4553", -15, y - 40, 30, 40) #Stem of the tree
```
Now we make a stem for the tree by passing desired values for each parameter. Color will be a shade of brown (#4F4553) and the rest as you see above.

![Only the stem of the tree, on the maroon background](https://cdn.hackclub.com/01a2cd3b-eecd-753d-846d-6b5277f3f5fa/stem.png)

Next thing we are gonna make is the tree leaves with tiny balls on either sides.
It is as easy as it sounds. See if the code is understandable.

```python
while width > 20 :
    width = width - 20
    height = randint(20,30)
    x = 0 - width/2
    box1(pen, "#05A167", x, y, width, height) # Box for the leaves of tree
    balls(pen, "#fc045b", x, y, 5) # Decorative balls
    balls(pen, "#fc045b", -x, y, 5) # Decorative balls
    y = y + height

```
Let's break this down.

```python
width = width - 20
height = randint(20,30)
```
In each iteration, the width of the next rectangle gets reduced to a smaller size so that in the end we get a triangle kind of look for the entire leaf part (green portion). We assign a random value for the height as that helps to give the tree an irregular shape rather than a giving same height for all the rectangles. If you would like, you could reduce the width by a random integer too.

```python
x = 0 - width/2
```
This is just to set the starting 'x' coordinate. Starting half a width to the left of the middle keeps every rectangle centred.

```python
box1(pen, "#05A167", x, y, width, height) # Box for the leaves of tree
```
Now we draw one complete green color filled box for first layer of leaves.

![The stem with one green layer on top](https://cdn.hackclub.com/01a2cd3b-ef5e-7edb-8832-fc954105b0d6/leaves.png)

```python
balls(pen, "#fc045b", x, y, 5) # Decorative balls
```
This statement draws a small ball of radius 5 with a shade of red (#fc045b) filled in it.

![The first layer with a red ball at its left end](https://cdn.hackclub.com/01a2cd3b-efe0-7dd5-a7e2-cae94534813a/one-ball.png)

Now we need one more tiny ball on the right end of the christmas tree, right ?

```python
balls(pen, "#fc045b", -x, y, 5)
```
So we draw another ball with the same dimensions but we pass a different value for x coordinate. We pass `-x` instead of `x`. This helps to position the ball on the right end instead of the left.

![The first layer with a red ball at both ends](https://cdn.hackclub.com/01a2cd3b-f067-70a4-a41b-bcb74802bbe9/two-balls.png)

```python
y = y + height
```
Finally, the above line helps to move the turtle up to the top of each rectangle so that the next rectangle it draws will be stacked on top of the one before it.
Repeating the above step over and over again will give us rectangles stacked on top of each other such that the ones on top are slightly smaller than the one directly under it. We also have tiny red balls on either side.

![The whole tree, with a red ball at both ends of every layer](https://cdn.hackclub.com/01a2cd3b-f0f9-72d2-99fc-9ad5b8baca57/tree.png)

Next, let's create a star on top of the tree.
Note that once the loop is done, `y` is the height of the top of the tree.
```python
#Star on the top
star(pen, "#e5f614", 0, y + 12, 20)
```
The above code will draw a yellow star on top of the tree. Our turtle starts halfway along the horizontal stroke of the star. Starting at `x = 0` centres it, and `y + 12` lets its bottom points overlap the top of the tree. You can tweak the parameters to see how the positioning and size varies.

![The tree with a yellow star on top](https://cdn.hackclub.com/01a2cd3b-f182-78dd-ac4f-9d292609415f/star.png)

Wow! The tree is done. Now for the final touch, the greetings.

```python
#Christmas wishes
pen.penup()
pen.color("#ff59ac")
pen.goto(0, -250)
pen.write("Merry Christmas !!!", align="center", font=("Calibri", 50, "bold"))
```
Here, we used the `write()` method to have a text be written on the screen. `align="center"` centres the text on the point we moved to.
Try changing the parameters of the `goto()` , `color()` and `write()` function to see the differences.


```python

pen.hideturtle()

turtle.done()
```
The `hideturtle()` function hides the turtle from the screen. And the `turtle.done()` function keeps the window open until you close it.

Well, guess what? We are done.

One look at the whole code?
```python
# Now we use the figures we have defined to create the CHRISTMAS TREE
import turtle
from random import randint
from Figures import box1, star, balls

pen = turtle.Turtle()
pen.speed(0)

bg = turtle.Screen()
bg.setup(800, 640)
bg.bgcolor("#99004D") #Setting background color

y = -100
width = 240

# Constructing the tree
box1(pen, "#4F4553", -15, y - 40, 30, 40) #Stem of the tree


# Tree
while width > 20 :
    width = width - 20
    height = randint(20,30)
    x = 0 - width/2
    box1(pen, "#05A167", x, y, width, height) # Box for the leaves of tree
    balls(pen, "#fc045b", x, y, 5) # Decorative balls
    balls(pen, "#fc045b", -x, y, 5) # Decorative balls
    y = y + height

#Star on the top
star(pen, "#e5f614", 0, y + 12, 20)

#Christmas wishes
pen.penup()
pen.color("#ff59ac")
pen.goto(0, -250)
pen.write("Merry Christmas !!!", align="center", font=("Calibri", 50, "bold"))

pen.hideturtle()

turtle.done()

```

Now, let's run the code.
# Running the code
Run `main.py` with <kbd>F5</kbd> in IDLE, or `python main.py` in a terminal. A window opens with the turtle graphics that you coded.
If you face any errors, try commenting out each portion of the code and making only a certain section work. This generally helps to figure out the error.

# Hacking

Now that you've completed the Christmas tree, try making your own designs! You can draw almost anything with this.

A few suggestions:

1. Try changing the `speed()` function to '1' (or other values) to see the difference in speed. Try changing color of the parameters in the code. Try `"#ffcc00"` for gold.
2. Try adding some more additions into this code, like, maybe a few giftboxes on the bottom of the tree. For this you could use the same rectangle function.
You could also try adding a few more decorative stuff into the tree or the back ground
3. Try making an entirely different design. Maybe a pet animal or a house or literally anything you wish. The picture given below is a 'Flower Carpet'. A friend of mine coded this flower carpet design using turtle. It is a bit complicated, but super fun.
![alt flower_carpet_turtle](https://cdn.hackclub.com/01a2b495-0db6-7cff-990b-8ede2d0b18dd/FinalPookalam.png)
[Code for the flower carpet made using turtle](https://github.com/FossMec/Code-a-pookalam/tree/master/Nikita%20Menon)
4. Now, I would suggest to try out some other turtle functions that you may find interesting.
   The [turtle documentation](https://docs.python.org/3/library/turtle.html) lists all the functions available in turtle.

Happy hacking!
