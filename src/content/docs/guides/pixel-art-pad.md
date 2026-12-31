---
title: "Pixel Art Pad"
description: "Build a pixel art pad in Java with Processing, and draw with it in its own window."
type: workshop
authors:
  - { name: "hackyguru", github: "hackyguru" }
source: "https://workshops.hackclub.com/pixel_art_pad/"
license: "CC BY-SA 4.0"
topics: [Software]
languages: ["Java"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fee-6a7a-7b83-bd34-48a31be03a13/0pixelpad.png"
last_checked: "2026-12-19"
changed: improved
---

Java has earned a bit of a negative reputation among young people. After all, many college classes and even AP Computer Science in high schools introduce beginners to the world of programming by teaching them how to write boring, outdated desktop applications using Java. But just because computer science classes make Java boring doesn't mean it has to be! In this workshop, you're going to use Java for creative coding, by making your own pixel art pad.

Here's what it'll look like:

![homepage](https://cdn.hackclub.com/01a28fee-6a7a-7b83-bd34-48a31be03a13/0pixelpad.png)

This workshop will take about an hour. The whole code is at the end, so you can compare.

## Part 1: Prerequisites

This workshop assumes you have a basic understanding of Java, including:

- the concept of object-oriented programming and how you can work with objects in Java
- defining a class and constructor
- methods and return types

I've included some snippets explaining some Java concepts that we run into throughout in case you're a little rusty, but if you don't have a basic understanding of these concepts, you may get lost.

We'll write it in Processing, a free app that's made for drawing with Java. You write a few lines, press a button, and your drawing opens in its own window.

## Part 2: Getting started

1. Download Processing from [processing.org/download](https://processing.org/download) and install it.
2. Open it. You see an empty editor, called a *sketch*, with a round play button at the top.
3. Choose **File** and **Save As**, and name the sketch `PixelArtPad`.

Try it before you go on. Type this and press the play button:

```java
void setup()
{
  size(500, 500);
}
```

An empty gray window should open. Close it and delete those lines again, because we'll write our own.

## Part 3: Building the pixel art pad

#### The Tile class

The pad is a grid of small squares. We call each square a tile.

In your sketch, create a class called `Tile` with the following code:

```java
class Tile
{
  int x, y;
  color fillColor;
  
  Tile(int x, int y, color fillColor)
  {
    this.x = x;
    this.y = y;
    this.fillColor = fillColor;
  }
}
```

Here, we're setting up that the `Tile` class needs to be initialized with two integer variables `x` and `y`, and a color. `color` is a type that Processing adds to Java.

*In case you're new to Java: the weird function-looking thing that starts with `Tile(int x, int y, color fillColor)` is called a [constructor](https://www.w3schools.com/java/java_constructors.asp).*

Under the `Tile` constructor, but inside the `Tile` class, create a method called `Display()`.

```java
void Display()
{ 
  fill(fillColor);

  if (!show) noStroke();
  else stroke(180);

  rect(x * 20, y * 20, 20, 20);
}
```

This method uses some handy functions—`fill()`, `noStroke()`, `stroke()`, and `rect()`—from Processing to display a tile. As a general rule throughout this workshop, if you see a random function that you haven't previously written suddenly appear in the code, it's probably from Processing. I recommend having the [Processing reference](https://processing.org/reference/) open in your browser so that you can find out what each function does if you're curious.

<details>
  
<summary>If you're new to Java:</summary>

All Java methods must specify a "return type", or the type of variable that the function will "return" once completed. For example, if you wanted to write a method that would add two numbers, here's how it would look:

```java
int addNumbers(int a, int b) {
  return a + b; // since a and b are integers, the return type is also an integer, which is consistent with the return type we declared
}
```

And if you wanted to write a method that combined two strings, it would look something like this:

```java
String combineStrings(String a, String b) {
  return a + b;
}
```

Our `Display()` function's return type is `void`, which means it doesn't return anything.

</details>

#### Specifying the grid size

And with that, your `Tile` class is completed! Now, let's work with it.

After the end of the `Tile` class, add:

```java
Tile grid[][] = new Tile[25][25];
```

This initializes a square grid of 25x25 tiles. Once you finish this workshop, though, come back and try changing these numbers!

#### Specifying the colors in color palette

![A variety of colors](https://cdn.hackclub.com/01a2b495-1bf5-718b-b0ed-8fce2ac05c38/giphy.gif)

Let's add the color options we'll want to use for the pixel art pad. I'll give you 9 colors to start with, but I recommend choosing your own colors! Google "rgb color picker" and you'll find a tool that lets you pick a color and get its RGB value.

Under the grid, add:

```java
color colors[] = {
  color(165, 42, 42),
  color(255, 0, 0),
  color(255, 165, 0),
  color(255, 255, 0),
  color(0, 150, 0),
  color(0, 0, 255),
  color(255, 0, 200),
  color(100),
  color(255)
};

color selected = color(255);
boolean show = true;
```

#### the `setup()` function

Processing includes two main functions:

- `setup()`, which is run once when you first run your code and is meant for setting up your canvas
- `draw()`, which runs continuously and is meant for making things happen on your canvas

After the previous bit of code you just wrote, add:

```java
void setup()
{

}
```

Now, let's initialize the tiles on our canvas:

```java
void setup()
{
  size(500, 500);
  
  for (int a = 0; a < grid.length; ++a)
  {
    for (int b = 0; b < grid[a].length; ++b)
      grid[a][b] = new Tile(a, b, color(100));
  }
}
```

In this code:

- First, we set the size of the canvas—500 pixels by 500 pixels. You're welcome to change this if you want!
- Then, we loop through the grid of `Tile`s we just created and add a new `Tile` object, colored gray.

#### The `draw()` function

Under the `setup()` function, add the `draw()` function:

```java
void draw()
{

}
```

Then, inside the function, add the following code:

```java
void draw()
{ 
  for (int a = 0; a < grid.length; ++a)
  {
    for (int b = 0; b < grid[a].length; ++b)
      grid[b][a].Display();
  }
  
  if (show)
  {
    for (int a = 0; a < colors.length; ++a)
    {
      fill(colors[a]);
      stroke(0);
      ellipse(50, (a * 50) + 50, 30, 30);
    }
  }
}
```

Remember, the `draw()` function runs continuously. In here, we're calling the `Display()` method on each `Tile`. Then, we display each color option near the left of the canvas.

#### Responding to mouse input

When the user clicks a tile, they want one of two things:

1. to select a color
2. to draw on a tile

Let's write some code that draws on a tile when the user clicks on it. At the end of the `draw()` function, but before its closing brace, add the following code:

```java
if (mousePressed && mouseButton == LEFT)
{
  for (int a = 0; a < grid.length; ++a)
  {
    for (int b = 0; b < grid[a].length; ++b)
    {
      if (mouseX >= (b * 20) && mouseX <= 20 + (b * 20) && mouseY >= (a * 20) && mouseY <= 20 + (a * 20))
      {
        if (show)
        {
          for (int c = 0; c < colors.length; ++c)
          {
            if (dist(mouseX, mouseY, 50, (c * 50) + 50) <= 30)
              return;
          }
        }

        grid[b][a].fillColor = selected;
      }
    }
  }
}
```

Wow! Check out all of those for loops and if statements. Look through this piece of code closely. Do you understand what it's doing? It's a little difficult to wrap your head around, so if you don't, stick around and I'll show you how to figure it out.

#### Selecting a color

We're almost done! There's just one more thing we need to do: right now, you'll be able to draw, but you won't be able to select a color. So, let's add that.
  
After the `draw()` function, at the end of the file, add a function called `mousePressed()`:

```java
void mousePressed()
{

}
```

`mousePressed()` is another function Processing gives us. The code we write in this function will automatically run whenever it detects that the mouse has been pressed.

Inside the `mousePressed()` function, add the following code:

```java
void mousePressed()
{
  if (show)
  {
    for (int a = 0; a < colors.length; ++a)
    {
      if (dist(mouseX, mouseY, 50, (a * 50) + 50) <= 30)
        selected = colors[a];
    }
  }
}
```

#### Running the code

<details>

<summary>Your final code should look something like this:</summary>

```java
// Setting up Tile class
class Tile
{
  int x, y;
  color fillColor;
  
  Tile(int x, int y, color fillColor)
  {
    this.x = x;
    this.y = y;
    this.fillColor = fillColor;
  }
  
  // Function to display tiles
  void Display()
  { 
    fill(fillColor);
    
    if (!show) noStroke();
    else stroke(180);
    
    rect(x * 20, y * 20, 20, 20);
  }
}

// Grid size
Tile grid[][] = new Tile[25][25];

// Color palette
color colors[] = {
  color(165, 42, 42),
  color(255, 0, 0),
  color(255, 165, 0),
  color(255, 255, 0),
  color(0, 150, 0),
  color(0, 0, 255),
  color(255, 0, 200),
  color(100),
  color(255)
};

color selected = color(255);
boolean show = true;

// Setting up the canvas size
void setup()
{
  size(500, 500);
  
  for (int a = 0; a < grid.length; ++a)
  {
    for (int b = 0; b < grid[a].length; ++b)
      grid[a][b] = new Tile(a, b, color(100));
  }
}

void draw()
{ 
  for (int a = 0; a < grid.length; ++a)
  {
    for (int b = 0; b < grid[a].length; ++b)
      grid[b][a].Display();
  }
  
  if (show)
  {
    for (int a = 0; a < colors.length; ++a)
    {
      fill(colors[a]);
      stroke(0);
      ellipse(50, (a * 50) + 50, 30, 30);
    }
  }
  

  // Function for painting with mouse press
  if (mousePressed && mouseButton == LEFT)
  {
    for (int a = 0; a < grid.length; ++a)
    {
      for (int b = 0; b < grid[a].length; ++b)
      {
        if (mouseX >= (b * 20) && mouseX <= 20 + (b * 20) && mouseY >= (a * 20) && mouseY <= 20 + (a * 20))
        {
          if (show)
          {
            for (int c = 0; c < colors.length; ++c)
            {
              if (dist(mouseX, mouseY, 50, (c * 50) + 50) <= 30)
                return;
            }
          }
          
          grid[b][a].fillColor = selected;
        }
      }
    }
  }

}
void mousePressed()
{
  if (show)
  {
    for (int a = 0; a < colors.length; ++a)
    {
      if (dist(mouseX, mouseY, 50, (a * 50) + 50) <= 30)
        selected = colors[a];
    }
  }
}
```

</details>

And with that, you've finished! Save and press the play button. Your pad opens in its own window. If all goes well, you should see something like this:

![The pixel art pad with a column of colors on the left](https://cdn.hackclub.com/01a28fee-6a7a-7b83-bd34-48a31be03a13/0pixelpad.png)

If you don't see it, that's okay! There are a bunch of tiny mistakes that break everything. Processing shows the first mistake it finds in red at the bottom, with its line. Take a few minutes to debug your code. If you're having trouble figuring it out, ask your club leader.

So now that it's running, what's the deal with those big code blocks that are difficult to understand? If you haven't figured out how they work yet, now's the time to figure it out! Start by commenting out all of the code inside the if statement that starts with `(mousePressed && mouseButton == LEFT)` and run the program. Then, comment out all of the code in the `mousePressed()` function and see what happens. Then, comment out individual lines and if statements.

## Part 4: The End

Congrats! You've built your own pixel art pad using Java! Crazy, right?

![Minnions celebrating](https://cdn.hackclub.com/01a2b488-3040-739b-b302-44b3dd2bb5eb/giphy.gif)

Take a few minutes to play around and make your own pixel art. Then share it with the rest of your club. Here are a few things I made:

![Smiley Smiley](https://cdn.hackclub.com/01a28fee-7776-7cd5-9227-790fc3a6edc3/0art2.png)

![Pixel Heart](https://cdn.hackclub.com/01a28fee-7a19-7205-a3bc-8322e618dc35/0art1.png)

![Pixel Tree](https://cdn.hackclub.com/01a28fee-7c7c-7fec-bcf4-dd68c529edba/0art3.png)

![Pixel Hack Club Logo](https://cdn.hackclub.com/01a28fee-7ef5-7b20-bf16-aed72b215127/0art4.png)

## What's next? 🚀

![Artist with a canvas](https://cdn.hackclub.com/01a2b495-2582-701a-ae40-f8eebe7677d1/giphy.gif)

Now that you've finished, make it your own! Here are a few things you could work on to expand this project:

- Add an erase feature
- Save the pixel art as an image when you press a key. Look up `save()` and `keyPressed()` in the reference
- More colors or a custom color palette
- Hide the colors and the lines when you press a key, by setting `show` to `false`
- Add a clear button to clear the drawing from the grid

Once you've finished, join the [Hack Club Slack](https://hackclub.com/slack) (if you aren't there already) and share your work in the `#scrapbook` channel!
