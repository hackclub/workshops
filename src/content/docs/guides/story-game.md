---
title: "Crafting a Build Your Own Adventure Game!"
description: "Make a Choose Your Own Adventure game in Python, with music and choices."
type: jam
authors:
  - { name: "necode2", github: "necode2" }
source: "https://jams.hackclub.com/jam/story-game"
topics: [Games, Terminal]
languages: ["Python"]
difficulty: beginner
time: "2 hours"
thumbnail: "https://cdn.hackclub.com/01a28fe5-d5ed-7dcc-a6b1-bfecf67eaf28/story-game.webp"
slides: "https://www.figma.com/proto/GzkGDAybZ9hO1AHfWMMvAR/CYOA-New-Jam-Presentation?node-id=5-2343&scaling=min-zoom&page-id=0%3A1"
slides_source: "https://www.figma.com/file/GzkGDAybZ9hO1AHfWMMvAR/CYOA-New-Jam-Presentation?node-id=0%3A1"
slides_pdf: "https://cdn.hackclub.com/01a2b69c-a3ef-7b28-bf68-023ffaab0c3c/cyoa_new_jam_presentation.pdf"
poster: "https://cdn.hackclub.com/019c5a65-0aee-7186-ba44-5cf0782dcf8d/build_a_choose_your_own_adventure_game_.pdf"
video: "https://cdn.hackclub.com/01a2b69c-ad0d-7bf4-835c-ce88a0a98712/0coose_your_own_adventure_game.mp4"
imported: true
changed: improved
---

Let's make a story where the player chooses what happens next! In Level 1 you'll build a pizza shop in the terminal. In Level 2 you can add a soundtrack and effects. In Level 3 we'll take the same ideas to a new setting, a summer camp with buttons and a scoreboard.

You'll need Python on your own computer. You can stop after any level and still have a playable game.

## Level 1: The Storyteller's Forge
### Create your Text-Based Adventure Game

Building a Choose Your Own Adventure Game is kinda like making a **pizza**! First, the base! The most important part, and the thing that
holds everything up... *drum roll please...* the storyline!

![The storyline, the base of all games, is like the dough of a pizza. ](https://cdn.hackclub.com/01a28ff1-b2c9-70a3-93ae-0f3e6e7ad8a8/0copy_of_copy_of_arial.gif)

## Game Design

![Branches in the story show the choices a player can make](https://cdn.hackclub.com/01a28ff1-b5a6-7074-b370-5daf0805b4cf/0story2.gif)

### Choosing a Theme or Setting!

Start brainstorming different themes or settings for your story! It could be a mysterious haunted mansion, fantastical forest, or anything
that sparks your imagination! Here are some ideas to get started:

- You discover a secret cave with mysterious tunnels each housing... peculiar creatures
- You and a group of friends decide to go to a haunted mansion, but things aren't at all what they seem
- You're being chased and have to escape a maze
- You're opening your own pizza shop
- You're stranded on a desert island
- You're the mayor of a small and... quiet... town
- Create a short "what  ___ am I?" quiz
- Create a realistic roleplay
- Each person is gifted a special power... what's yours?

The best part is the sky's the limit! Keep brainstorming until you find something you want to start with.

Also consider the potential story choices, depth, and player engagement.

### Planning Game Structure!
![Planning a player's journey](https://cdn.hackclub.com/01a28ff1-b812-7781-bf88-bf5c408750b6/0untitled_design-removebg-preview.png)

Start by deciding on the overall goal that players will strive to achieve. It can be finding treasure, surviving
on an abandoned island, solving a mystery, or saving the world!

In this stage determine the key challenges, events, or puzzles the players will face through their journey. You can also take this time to
divide your game into different chapters/levels if you would like.

Now figure out your player's choices. Imagine a tree, and each choice is a different branch of the story. Identify these "branching off"
points in the narrative where the player's choices will affect the outcome.

### Characters!
![Characters](https://cdn.hackclub.com/01a28ff1-bbb6-7b56-9cce-07e00ef761af/0untitled_design__2_.gif)

This is also a good time to figure out any potential non-player characters (NPC's). These are characters that the player can interact with
and can make the storyline richer.

Give a character a goal that sometimes conflicts with the player's. Maybe the chef wants to try a new recipe, but the customer orders the same pizza every day. What would each of them say if you added potatoes?

## Setting Up Python

[Set up Python](/docs/place-to-code/#python) on your own computer, and make a file called `main.py` for your game. To play it, open a terminal in the same folder and run `python main.py`.

### Main Game loop

Use a `while` loop so the player can restart. A single `=` assigns a value. The double `==` checks whether two values match. Here we assign `"yes"` once before the loop, then let the player change it. Type `yes` to play again or anything else to quit.

```py
gameStart = "yes"

while gameStart == "yes":
    gameStart = input("Would you like to restart? ")

```

## Let's Make Our Game Design Come to Life!

### Input System

Let's say for this game we are crafting a pizza and have different choices for special edition toppings: Potatoes or Champignon Mushrooms
using the `print` function.

```py
gameStart = "yes"

while gameStart == "yes":

    # this is a comment, something that will not appear in the final game
    # It is great for taking notes and explaining code!
    # add all game-related content inside this loop

    print("Welcome to La Mia Pizzeria Preferita!")
    print("What would you like for your toppings? Potatoes or Champignon Mushrooms")

    gameStart = input("Would you like to restart? ")

```

### Choices

Use `input` to ask the player a question and store their answer in `pizza_choice`. The `if` and `elif` branches handle the two choices. The `else` branch catches unexpected answers.

Replace the loop example in `main.py` with this code. Capitalisation matters here, so try typing `Potatoes`, then `potatoes`.

```py
gameStart = "yes"

while gameStart == "yes":

    # this is a comment, something that will not appear in the final game
    # It is great for taking notes and explaining code!
    # add all game related content inside this loop

    print("Welcome to La Mia Pizzeria Preferita!")
    print("What would you like for your toppings? Potatoes or Champignon Mushrooms")

    pizza_choice = input("Please choose one > ")

    if pizza_choice == "Potatoes":
        print("You chose " + pizza_choice + "! That's delicious! Coming right up!")

    elif pizza_choice == "Champignon Mushrooms":
        print("You chose " + pizza_choice + "! It is a fan favorite!")

    else:
        print("Sorry we do not have that item. Come back another time.")

    gameStart = input("Would you like to restart? ")

```

### Point Systems

Place these definitions **above** the game loop. `points` starts at zero, and `global` lets `add_points` update the same counter each round.

```py
points = 0

def add_points(number_of_points):
  global points
  points += number_of_points

def print_points():
  print("You have {} adventure points.".format(points))
```

To reward players who try potatoes, put these two lines inside the `if pizza_choice == "Potatoes":` branch, just below its `print`. Keep them indented by eight spaces. Try ordering potatoes twice. Do your points add up?

```py
        add_points(30)
        print_points()
```

With this base, you can now use a combination of while loops, conditionals, print, and input functions to build fabulous tales!

## Congratulations!

You have successfully finished ***Level 1: The Storyteller's Forge***! You now have your own Adventure Game which you can publish, share
with family and friends, and play!

#### Want to take your build to the next level?

Let's add some music and customization options (like colors and text animation!)
Go to the next level now!

## Level 2: Sonic Sagas
### Adding Music and Style to your Text-Based Adventure Game

![Adding music and style](https://cdn.hackclub.com/01a28ff1-c646-719c-b3b6-7e273aa8f77d/0copy_of_arial.gif)

Once again, great job in finishing ***Level 1: The Storyteller's Forge***. Now we're moving on to the second layer of the **pizza**, the
*sauce*! A cool add-on that gives a kick of flavor! In this level, we will be learning how to add background music, sound effects, text
animation, and color!

<video src="https://cdn.hackclub.com/019c5a94-d175-7999-a0bc-f897b8fa8712/level_2_cyoa.mp4" controls="controls" style="width: 100%"></video>

## Add your own audio

This part is optional. Pick two recordings you made or have permission to use. Put them next to `main.py` as `background.wav` and `pop.wav`. For the pop, try recording the sound of a spoon tapping a glass.

In the same Python environment as your game, install [pygame-ce](https://pyga.me/) from a terminal.

```sh
python -m pip install pygame-ce
```

Add this to the top of `main.py`, above the loop. `play(-1)` repeats the music until you stop it. A short sound effect can play over it.

```py
import pygame

pygame.mixer.init()
pygame.mixer.music.load("background.wav")
pygame.mixer.music.play(-1)
pop = pygame.mixer.Sound("pop.wav")
```

Put `pop.play()` on its own line just after `add_points(30)`, with the same indentation. Run the game from the folder containing the recordings. You should hear a pop only when you score.

## Text animation

Let's give the welcome message a typewriter effect. Define this function above the loop, even if you skipped the audio. `end=""` keeps all the letters on one line. `flush=True` shows each letter immediately instead of waiting for the whole line.

```py
import time

def typewriter(text):
    for letter in text:
        print(letter, end="", flush=True)
        time.sleep(0.05)
    print()
```

Replace the welcome message inside the loop with `typewriter("Welcome to La Mia Pizzeria Preferita!")`. What happens when you change the delay?

## Colour the text

If you like, install `termcolor` with `python -m pip install termcolor`. Add `import termcolor` at the top of `main.py` and change the message in the `else` branch to `termcolor.cprint("Sorry, we do not have that item.", "red")`. Try ordering something off the menu in a terminal that supports colour.

Lost track of where things go? Here's the whole game with points, sound and typing text.

<details>
<summary>The whole pizza game</summary>

```python
import time

import pygame

pygame.mixer.init()
pygame.mixer.music.load("background.wav")
pygame.mixer.music.play(-1)
pop = pygame.mixer.Sound("pop.wav")

gameStart = "yes"
points = 0

def typewriter(text):
    for letter in text:
        print(letter, end="", flush=True)
        time.sleep(0.05)
    print()

def add_points(number_of_points):
    global points
    points += number_of_points

def print_points():
    print("You have {} adventure points.".format(points))

while gameStart == "yes":
    typewriter("Welcome to La Mia Pizzeria Preferita!")
    typewriter("What would you like for your toppings? Potatoes or Champignon Mushrooms")

    pizza_choice = input("Please choose one > ")

    if pizza_choice == "Potatoes":
        print("You chose " + pizza_choice + "! That's delicious! Coming right up!")
        add_points(30)
        pop.play()
        print_points()

    elif pizza_choice == "Champignon Mushrooms":
        print("You chose " + pizza_choice + "! It is a fan favorite!")

    else:
        print("Sorry we do not have that item. Come back another time.")

    gameStart = input("Would you like to restart? ")
```

</details>

## Level 3: GUI, the Final Boss

![Putting everything together](https://cdn.hackclub.com/01a28ff1-cae5-7b85-b1d5-9e6ecc5113bc/0arial.gif)

Let's give the player buttons! This time our adventure is set at Camp Wildwood. Leave `main.py` alone and start a new file named `camp.py`. Run `python -m tkinter` first. If a test window opens, close it. If it doesn't open, install Tk support for your Python distribution before continuing.

Copy each Python block from here on into `camp.py` in order. Tkinter waits for a click and calls the function connected to that button, so we won't need `input()` or a `while` loop.

## Point system and story text

```py
import tkinter as tk

points = 0

def add_points(amount):
    global points
    points += amount
    points_label.config(text=f"Adventure points: {points}")

def tell(text):
    output_text.config(state=tk.NORMAL)
    output_text.insert(tk.END, text + "\n")
    output_text.see(tk.END)
    output_text.config(state=tk.DISABLED)
```

These functions refer to widgets we'll create below. They run only after the player clicks a button. `tell` briefly makes the story editable to append a line, scrolls to the end and locks it again.

## Define the scenes

A frame holds the controls for a scene. The Start button hides the welcome frame using `pack_forget()`, then shows the name frame using `pack()`. Entering a non-empty name earns the player their first ten points.

```py
def start_game():
    welcome_frame.pack_forget()
    name_frame.pack()

def submit_name():
    name = name_entry.get().strip()
    if not name:
        tell("Enter your name first.")
        return
    add_points(10)
    tell(f"Hey {name}, choose a morning activity!")
    name_frame.pack_forget()
    activity_frame.pack()
```

Now write one function for the three activity buttons. Two choices lead to an ending. The beach trip leads to one more decision.

```py
def select_activity(activity):
    activity_frame.pack_forget()
    if activity == "swimming":
        add_points(10)
        tell("The beach is closed, so you join a boat trip. The motor stops!")
        tell("Do you signal for help or ask the skipper to fix it?")
        helpSwim_frame.pack()
    elif activity == "hiking":
        add_points(5)
        tell("You reach the lookout just in time for sunrise. The end!")
    else:
        add_points(5)
        tell("You help set up the camp library and find a favourite book. The end!")

def submit_helpSwim():
    choice = helpSwim_entry.get().strip().lower()
    if choice == "sos":
        tell("Another boat spots your flag and tows you back. The end!")
    elif choice == "fix":
        tell("The skipper finds a loose cable. You're back in time for lunch! The end!")
    else:
        tell("Type SOS or fix, then press Submit.")
        return
    helpSwim_frame.pack_forget()
    add_points(30)
```

The `return` in the last `else` keeps the input visible after a typo. Hiding the frame after a valid answer prevents a player from collecting the same points twice.

## Creating Main Window and Frames!

We've been talking a lot about windows and frames-- but what are they and what's the difference? Lastly, *how* do we *MAKE* them?

![Comparing windows and frames](https://cdn.hackclub.com/01a28ff1-cf50-7037-85ab-82d706b39b8a/0digital.png)

This might sound crazy but imagine a house. The window is like an entire house. It has its own structure, windows and doors (title bar,
and controls), walls (size of window), etc. and it is the main thing that the user interacts with.

Let's start by creating the `window` object and setting it `=` to the `Tk()` constructor from the `tk` module. This will create the main
window of the application.
```py
window = tk.Tk()
```
Next, let's make the `title` bar by writing `window.title("")` and in the `""` writing our title.

While we're at it, let's set the size of the window by writing `window.geometry("")`, and in the `""` we can specify the size. For now,
let's make it `("600x400")` pixels.

This is more of a style choice, but I do not want the window to keep resizing depending on the amount of content inside it. To do this
let's write `window.resizable()`. Inside the parentheses, it has two arguments width and height. Let's make sure that they *do not* get
resized by making them both `False`.

By the end we should have something like this:
```py
window.title("Camp Wildwood Adventure")
window.geometry("600x400")
window.resizable(False, False)
```

Next are frames! Building off of our house concept, frames are like the rooms inside of a house. They have their own walls, supports,
etc., and are areas where you can arrange your "furniture" items and other decor like text, input, buttons, etc.

Each new event that happens in our game will have a `Frame`.
To create a frame, first, make a variable for example `welcome_frame`, and set it `=` to `tk.Frame(window)`.

Continue this for each scene change you have in the game. Here is what we have in our example:
```py
welcome_frame = tk.Frame(window)
name_frame = tk.Frame(window)
activity_frame = tk.Frame(window)
helpSwim_frame = tk.Frame(window)
```

## Add the controls

Use `window` as the parent of the score so it stays visible throughout the game. Put each button in the frame where it belongs. Pass the function itself as `command`. Writing `start_game()` would call it immediately!

```py
points_label = tk.Label(window, text="Adventure points: 0")
points_label.pack()
tk.Button(welcome_frame, text="Start", command=start_game).pack()

tk.Label(name_frame, text="What's your name?").pack()
name_entry = tk.Entry(name_frame)
name_entry.pack()
tk.Button(name_frame, text="Continue", command=submit_name).pack()

for activity in ("swimming", "hiking", "volunteer"):
    tk.Button(activity_frame, text=activity.title(),
              command=lambda choice=activity: select_activity(choice)).pack()
```

Each button remembers its own activity because `choice=activity` saves the current value when we create the button.

### Crafting Labels!

First step is to create a `label` that `=` its respective `frame`, displaying specified `text` like the question we want to ask the user
to answer. Then we want to make sure our `label` is organized and displayed within our frame using the `.pack` method:

```py
helpSwim_label = tk.Label(helpSwim_frame,
                        text="SOS (signal for help) or fix (ask the skipper)?")

helpSwim_label.pack()
```

### User Text-Input!

Second step let's make this answer have a text input, to do that let's create a text `Entry()` widget, connect it to our `frame`, and make
sure it displays by using the `.pack` method:

```py
helpSwim_entry = tk.Entry(helpSwim_frame)
helpSwim_entry.pack()
```

### Buttons!

Next, let's create a submit button (this button format will also work if you're asking your user to choose a button rather than add text
input like above).

First, let's create a button widget using the `Button()` class from the `tk` library. The button widget is used to show different
scenarios when clicked by the user. We also need to connect it to its set `frame`, and make sure we have `text` displayed on the button,
that `= "Submit"` in this case.

We also need our button to be called when it is clicked. To do that we need to use the `command` parameter and set it `=` to our `def`
function, in this case `submit_helpSwim` which we defined earlier.

Let's also make things fun and change the button color! To do this we use `bg` and set it `=` to a color name. Let's just use `"purple"`
for now.

Like before, our *last step* is using `.pack()` to make sure it is displayed correctly~ we should have something like this:

```py
helpSwim_button = tk.Button(helpSwim_frame, text="Submit", command=submit_helpSwim, bg="purple")

helpSwim_button.pack()
```

### Text Widgets!

Let's also make sure that our storyline has a place to get displayed by creating a `Text` widget that can display multi-line text that is
set to read-only (so that our users can not alter it).

Let's create a variable called `output_text` which creates our text widget. Let's use the `Text()` parameter from the `tk` library. We
need to make sure it is placed in our `window` so that it always appears, and set our `height =` to what we want, and our `width =` to
what we want.

We also want to make sure our text is pleasing to look at, and if a word exceeds the width it should go to a new line. To do that we'll
use the `wrap` parameter that does just that and set it `=` to `tk.WORD` so that it doesn't break apart words and ensures that whole words
are shown on a single line.

It should look something like this:

```py
output_text = tk.Text(window, height=10,
                     width=50, wrap=tk.WORD)
```

As said before we want to make sure our text is on *read-only*. To do that we will configure or `config()` the state of the `output_text`
widget and set it `=` to `tk.DISABLED` which doesn't allow the user to edit it.

Lastly we *need* to `.pack` it to make sure it displays properly:

```py
output_text.config(state=tk.DISABLED)
output_text.pack()
```

## Displaying Frames and Starting Loop

Finally, it's time for our open house! We can now display the welcome frame and start the GUI event loop using `mainloop()`:
```py
welcome_frame.pack()
window.mainloop()
```

Run `python camp.py`. Click Start, type your name, choose Swimming and try a typo before entering `SOS`. You should finish with 50 points. Close the window, run it again and pick Hiking. What changed?

Something doesn't work? Compare your file with the whole camp game.

<details>
<summary>The whole camp game</summary>

```python
import tkinter as tk

points = 0

def add_points(amount):
    global points
    points += amount
    points_label.config(text=f"Adventure points: {points}")

def tell(text):
    output_text.config(state=tk.NORMAL)
    output_text.insert(tk.END, text + "\n")
    output_text.see(tk.END)
    output_text.config(state=tk.DISABLED)

def start_game():
    welcome_frame.pack_forget()
    name_frame.pack()

def submit_name():
    name = name_entry.get().strip()
    if not name:
        tell("Enter your name first.")
        return
    add_points(10)
    tell(f"Hey {name}, choose a morning activity!")
    name_frame.pack_forget()
    activity_frame.pack()

def select_activity(activity):
    activity_frame.pack_forget()
    if activity == "swimming":
        add_points(10)
        tell("The beach is closed, so you join a boat trip. The motor stops!")
        tell("Do you signal for help or ask the skipper to fix it?")
        helpSwim_frame.pack()
    elif activity == "hiking":
        add_points(5)
        tell("You reach the lookout just in time for sunrise. The end!")
    else:
        add_points(5)
        tell("You help set up the camp library and find a favourite book. The end!")

def submit_helpSwim():
    choice = helpSwim_entry.get().strip().lower()
    if choice == "sos":
        tell("Another boat spots your flag and tows you back. The end!")
    elif choice == "fix":
        tell("The skipper finds a loose cable. You're back in time for lunch! The end!")
    else:
        tell("Type SOS or fix, then press Submit.")
        return
    helpSwim_frame.pack_forget()
    add_points(30)

window = tk.Tk()

window.title("Camp Wildwood Adventure")
window.geometry("600x400")
window.resizable(False, False)

welcome_frame = tk.Frame(window)
name_frame = tk.Frame(window)
activity_frame = tk.Frame(window)
helpSwim_frame = tk.Frame(window)

points_label = tk.Label(window, text="Adventure points: 0")
points_label.pack()
tk.Button(welcome_frame, text="Start", command=start_game).pack()

tk.Label(name_frame, text="What's your name?").pack()
name_entry = tk.Entry(name_frame)
name_entry.pack()
tk.Button(name_frame, text="Continue", command=submit_name).pack()

for activity in ("swimming", "hiking", "volunteer"):
    tk.Button(activity_frame, text=activity.title(),
              command=lambda choice=activity: select_activity(choice)).pack()

helpSwim_label = tk.Label(helpSwim_frame,
                        text="SOS (signal for help) or fix (ask the skipper)?")

helpSwim_label.pack()

helpSwim_entry = tk.Entry(helpSwim_frame)
helpSwim_entry.pack()

helpSwim_button = tk.Button(helpSwim_frame, text="Submit", command=submit_helpSwim, bg="purple")

helpSwim_button.pack()

output_text = tk.Text(window, height=10,
                     width=50, wrap=tk.WORD)

output_text.config(state=tk.DISABLED)
output_text.pack()

welcome_frame.pack()
window.mainloop()
```

</details>

#### What's next from here?

Well, adventurers, there is nowhere to go but up from here! The sky's the limit to what *YOU* can create! Some fun ideas might be to

- continue your coloring journey
- add pictures, maybe videos or gifs
- try out different storylines, quizzes, etc.

Most importantly USE YOUR RESOURCES!
There are plenty of amazing YouTube videos to learn more about programming with Python, more jams to create, lessons, books, and much more!

The [Python documentation](https://docs.python.org/3/tutorial/) can also play a great role in your exploration.

Feeling stuck? Want new challenges or prompts? Head on over to Hack Club's Slack where you can connect with a wonderful community of
creators and get feedback and help!
