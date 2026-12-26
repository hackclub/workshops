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
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28ff1-109f-74ba-8623-0c3eeceaab5c/0screenshot__1446_.png"
imported: true
last_checked: 2026-12-19
---

:::caution[Some tools have changed]
It was written for repl.it (now Replit), which has changed a lot since. The steps work in any editor, such as [vscode.dev](https://vscode.dev) or [CodeSandbox](https://codesandbox.io), though some screens will look different.
:::

We all love spamming the space bar so let's make a game based on it. In this workshop, we will be creating a two space bar games. In the first you have to press 100 times as fast as possible, and in the second you have to press has much as possible in 5 seconds.

<img src="https://cdn.hackclub.com/01a28ff1-109f-74ba-8623-0c3eeceaab5c/0screenshot__1446_.png" width="580" alt="Space Game 1 Example">

<img src="https://cdn.hackclub.com/01a28ff1-12c1-7a5b-b7e0-6e9027554a5a/0screenshot__1449_.png" width="580" alt="Space Game 2 Example">

Here's a demo of what we're going to create!

<img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/eab6cc47-e9ea-4310-88ed-ba829f8f32f1/d9ocrek-b38472b3-ed5c-48fd-b4b8-43e0fe790afd.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOiIsImlzcyI6InVybjphcHA6Iiwib2JqIjpbW3sicGF0aCI6IlwvZlwvZWFiNmNjNDctZTllYS00MzEwLTg4ZWQtYmE4MjlmOGYzMmYxXC9kOW9jcmVrLWIzODQ3MmIzLWVkNWMtNDhmZC1iNGI4LTQzZTBmZTc5MGFmZC5naWYifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6ZmlsZS5kb3dubG9hZCJdfQ.0EL41U6STfj0sg5f6JPVu8fK_P0vw9_uOPPA7oPtErk" width="380" alt="Saitama Gif">

## Code Editor Setup

We're going to use a free, online code editor, such as [vscode.dev](https://vscode.dev), to create the project. Create a new Python project to get started.

<img src="https://cdn.hackclub.com/01a28ff1-1516-72dd-bf89-131a00a503c3/0screenshot__1450_.png" width="600" alt="Python Repl">

## Importing Libraries
Let's begin by importing the turtle and math libraries. We need these to access certain functions!

```python
import time
import turtle
```

We will be drawing to the screen using the turtle library! Turtle allows us to draw to the screen like a whiteboard. We're going to use it to draw text to the screen. More information [here](https://www.geeksforgeeks.org/turtle-programming-python/). The [time library](https://docs.python.org/3/library/time.html) will be used for time! We want this so we can track the time for both of the games.

## Initial Statements
<img src="https://cdn.hackclub.com/01a2b495-7655-7724-8f73-bfbf56599efd/200.gif" width="380" alt="Start Gif">
Initial statements are needed. Don't forget them! Put them right under the import statements.

```python
turtle.hideturtle()
turtle.up()
turtle.goto(-150,0)
```
These initial turtle statements hide the cursor, make the turtle go up to prevent it from drawing when we change locations, and go to a specified location. This location is where we will be drawing some text.

This code goes at the bottom.
```python
start = 0
spacePress = 0
turtle.write("Press Left for Space Game 1 Right for Space Game 2", font=("Arial", 8, "normal"))
```
- The `start` integer is initialized. It will be used in Game 1 to get the user's starting time. This will be subtracted from the ending time to get the total time.
- The `spacePress` integer is initialized. It will be used in both games when the user presses the space bar.
- Finally, the turtle writes to the screen how to start the games.

## Initial Booleans

This code goes at the bottom.
```python
game1Playing = False
game1end = False

game2Playing = False
game2end = False
timerActive = False
timeVal = 0
timerGeneration = 0
```
These booleans are initialized. They will be used later on when the user starts playing a game.

## Left Arrow Press Function
<img src="https://cdn.hackclub.com/01a2b495-79a1-7d25-9fda-0daa1ab01e55/tenor.gif" width="380" alt="Left Gif">
To the left now.

Game 1 is the game where we will be pressing the space bar as fast as possible for 100 times. This function will be at the bottom of the program.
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
  start = time.time()
```
- This code will occur when the user presses the left arrow key to start Game 1, which we will handle later on. 
- We are making some booleans global so we can access and modify them here. When the `global` keyword is used inside of a function, we are able to access the variable and modify it. Without this keyword, we cannot do anything with the variables we created earlier in our program.
- Set `start` to the current time. Remember, this will be used later on to get the total time of the user.

This code goes within the `left` function and right under what we just wrote.
```python
def left():
  #What we just wrote would be here.
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Click Space as Much as Possible", font=("Arial", 10, "normal"))
```
The turtle clears the screen, goes to a specified location, and tells the user the directions for Game 1.

## Right Arrow Press Function
<img src="https://cdn.hackclub.com/01a2b495-8646-7ea5-9013-287414d6de51/giphy.gif" width="380" alt="Right Gif">
To the right now.

Game 2 is the game where we will be pressing the space bar as much as possible in 5 seconds. This function goes right under the `left` function.
```python
def right():
  global game1Playing
  global game2Playing
  global game2end
  global timerActive
  global timerGeneration
  global spacePress
  timerGeneration += 1
  game1Playing = False
  game2Playing = True
  game2end = False
  timerActive = False
  spacePress = 0
```
- This code will occur when the user presses the right arrow key to start Game 2, which we will handle later on. 
- Make the `game2Playing` boolean global so we can access and modify it. In fact, set it to true after we make it global. Without it being global, we would not be able to do this.

This code goes within the `right` function and right under what we just wrote.
```python
def right():
  #What we just wrote would be here.
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Click Space as Much as Possible", font=("Arial", 10, "normal"))
```
The turtle clears the screen, goes to the specified location, and tells the user the directions for Game 2.

## Activate Timer
The timer needs to leave Turtle's event loop free so it can keep responding to space-bar presses. `turtle.ontimer()` schedules the next update without pausing the program. Add these functions below `right()`:

```python
def TimerActivate():
  global game2end
  global timeVal
  global timerGeneration
  timerGeneration += 1
  timeVal = 5
  game2end = False
  updateTimer(timerGeneration)

def updateTimer(generation):
  global game2end
  global game2Playing
  global timerActive
  global timeVal

  if generation != timerGeneration:
    return

  if timeVal <= 0:
    game2end = True
    game2Playing = False
    timerActive = False
    turtle.clear()
    turtle.goto(-15, 0)
    turtle.write(str(spacePress) + " Presses!", font=("Arial", 10, "normal"))
    return

  turtle.clear()
  turtle.goto(-100, 0)
  turtle.write("Seconds Remaining: " + str(timeVal), font=("Arial", 10, "normal"))
  timeVal -= 1
  turtle.ontimer(lambda: updateTimer(generation), 1000)
```

The first update displays 5, then schedules the next one a second later. When the countdown reaches zero, the callback displays the score and stops Game 2. Because it never calls `time.sleep()`, space-bar events continue to be handled during the countdown. The generation number makes callbacks from a previous game stop when the player switches modes or starts a new round.

## Space Bar
<img src="https://cdn.hackclub.com/01a2b495-8c56-79a9-8fe2-dd8953e3ed49/giphy.gif" width="380" alt="Space Bar Gif">

The user's going to be pressing space so let's handle that. This is also where it will check what game is currently being played and have code for both games. This function goes at the bottom of the program.

### Initial Variables
```python
def space():
  global game1Playing
  global spacePress
  global timerActive
  global game2Playing
  spacePressAmt = 100
```
Create a new function and add these global statements so we can use these booleans. The `spacePressAmt` integer is created and set to 100 because the user will have to press the space bar 100 times in Game 1.

### Game 1
<img src="https://cdn.hackclub.com/01a2b495-90b0-762e-8ebb-36c0eaa8f0bb/giphy.gif" width="380" alt="Game 1 Gif">
Onto the first game!

Add this code within our `space` function and right after what we just wrote.
#### Initial Statements

This code goes within the `space` function but after what we just wrote.
```python
def space():
  #What we just wrote should be here.
  if (game1Playing):
    spacePress+=1
    turtle.clear()
    end = time.time()
    turtle.goto(-50,0)
    turtle.write(str(spacePress) + "/" + str(spacePressAmt) + " presses", font=("Arial", 10, "normal"))
```
- We want an if statement to make sure we are playing Game 1. 
- If we are, then increment the `spacePress` amount by one. This keeps track of the amount of times the space bar is pressed.
- Also, update the `end` integer to get the current time. This will be useful if the user ends up finishing the game.
- Go to a specified position and tell the user how much of the way they are to `spacePressAmt`.

#### Ending the Game

This code goes within the `space` function and if statement and right under what we just wrote.
```python
def space():
  #What we already wrote would be here.
  if (game1Playing):
    #What we just wrote would be here.

    if (spacePress >= spacePressAmt):
      end = time.time()
      turtle.clear()
      turtle.goto(-50,0)
      turtle.write("Time is " + str(round(end-start,2)) + " seconds!", font=("Arial", 10, "normal"))
      game1Playing = False
```
If spacePress is greater than or equal to spacePressAmt, then we are updating the end time, writing how long it took the user to complete by subtracting the start from the end, and setting game1Playing to false.

### Game 2
<img src="https://cdn.hackclub.com/01a2b495-9870-7862-b85f-a460a1a72ace/giphy.gif" width="380" alt="Game 2 Gif">
Onto the second game!

This code goes within the `space` function and right under the if statement.
#### Initial Statements
```python
def space():
  #What we already wrote would be here.
  elif (game2Playing):
    spacePress+=1
    if (timerActive == False):
      timerActive = True
      TimerActivate()
```
- If Game 2 is being played, increment spacePress because the user is pressing space!
- If this is your first time entering the if statement, meaning Game 2 just started, then set the timer as active by making `timerActive` true and calling the "TimerActive" function.

#### Ending the Game

The `updateTimer()` callback displays the final score and sets `game2Playing` to `False` when the countdown ends. The result appears even if the player does not press space again.

## Ending Statements
You are so close to finishing. Like really close.

This code goes at the bottom of the program.
```python
turtle.onkey(space, "space")
turtle.onkey(left, "Left")
turtle.onkey(right, "Right")

turtle.listen()
turtle.mainloop()
```
These listeners listen for the space bar, left arrow key, and right arrow keys. They then call the respective functions.

## Final Code
<img src="https://cdn.hackclub.com/01a2b495-9a90-7476-963c-df2af25b14b1/3147e5b7f0ee4c7.gif" width="380" alt="Kermit Happy Gif">
You're done! Let's celebrate!

Happy Hacking!

<details>

<summary> Final source code: </summary>

```python
import time
import turtle


turtle.hideturtle()
turtle.up()
turtle.goto(-150,0)

start = 0
spacePress = 0
turtle.write("Press Left for Space Game 1 Right for Space Game 2", font=("Arial", 8, "normal"))

game1Playing = False
game1end = False

game2Playing = False
game2end = False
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
  start = time.time()
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Click Space as Much as Possible", font=("Arial", 10, "normal"))

def right():
  global game1Playing
  global game2Playing
  global game2end
  global timerActive
  global timerGeneration
  global spacePress
  timerGeneration += 1
  game1Playing = False
  game2Playing = True
  game2end = False
  timerActive = False
  spacePress = 0
  turtle.clear()
  turtle.goto(-100,0)
  turtle.write("Click Space as Much as Possible", font=("Arial", 10, "normal"))


def TimerActivate():
  global game2end
  global timeVal
  global timerGeneration
  timerGeneration += 1
  timeVal = 5
  game2end = False
  updateTimer(timerGeneration)


def updateTimer(generation):
  global game2end
  global game2Playing
  global timerActive
  global timeVal

  if generation != timerGeneration:
    return

  if timeVal <= 0:
    game2end = True
    game2Playing = False
    timerActive = False
    turtle.clear()
    turtle.goto(-15, 0)
    turtle.write(str(spacePress) + " Presses!", font=("Arial", 10, "normal"))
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
  if (game1Playing):
    spacePress+=1
    turtle.clear()
    end = time.time()
    turtle.goto(-50,0)
    turtle.write(str(spacePress) + "/" + str(spacePressAmt) + " presses", font=("Arial", 10, "normal"))

    if (spacePress >= spacePressAmt):
      end = time.time()
      turtle.clear()
      turtle.goto(-50,0)
      turtle.write("Time is " + str(round(end-start,2)) + " seconds!", font=("Arial", 10, "normal"))
      game1Playing = False
  elif (game2Playing):
    spacePress+=1
    if (timerActive == False):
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
