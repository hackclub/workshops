---
title: "Build a terminal app with Textual"
description: "Make an advent calendar that runs in your terminal, style it and publish it to TestPyPI."
type: guide
authors:
  - { name: "Niko Yu" }
source: "https://github.com/hackclub/haxmas/blob/main/src/content/day-9.md"
topics: ["Terminal"]
category: "Terminal apps"
languages: ["Python"]
ysws: haxmas
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b5bd-ac39-7a9a-9123-1846dc00aee2/e19940be2ca83b4c_screenshot_2025-12-20_at_23.53.34.avif"
---

Hi, I’m Niko! Let’s build an advent calendar you can open in your terminal using Textual.

## Prerequisites

You’ll need [Python](https://www.python.org/downloads/) 3.13 or newer, a terminal and a text editor. Only the optional publishing step needs a [TestPyPI account](https://test.pypi.org/).

## Intro to a TUI

There are three main types of ways for users to interact with apps: GUI, TUI, and CLI. A GUI is like VSCode, a "Graphical User Interface", normally using windows and visual elements. A TUI is an app which has many GUI elements but runs in a terminal. A CLI is a text only app where users type in text and receive text-based output which performs actions. Today, we will be making a simple advent calendar TUI using Textual, a Python framework for building TUI apps!

## Getting started

Open a new folder in your editor and start a terminal there. A virtual environment keeps the calendar’s packages separate from other projects.

On macOS or Linux:

```sh
python3 -m venv .venv
source .venv/bin/activate
```

On Windows in PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Now run `python -m pip install textual-dev` in the same terminal.

We are now ready to begin developing our TUI! Let's start by creating a `main.py` file inside our folder. This is going to be the file which we run! Next, add these lines:

```python
from textual.app import App, ComposeResult
from textual.widgets import Footer, Header

class AdventCalendarApp(App):
    """A Textual app for an advent calendar!"""

    BINDINGS = [("d", "toggle_dark", "Toggle dark mode")]

    def compose(self) -> ComposeResult:
        """Create child widgets for the app."""
        yield Header()
        yield Footer()

    def action_toggle_dark(self) -> None:
        """An action to toggle dark mode."""
        self.theme = (
            "textual-dark" if self.theme == "textual-light" else "textual-light"
        )

def main():
    app = AdventCalendarApp()
    app.run()
    
if __name__ == "__main__":
    main()
```

Remember that indentation is a must in python!

Here, we're mostly just setting up our outline! Let's go through step by step here.

Firstly, we import four things:
- App
- ComposeResult
- Footer
- Header

App is simply our app! ComposeResult is for typing. Typing in python simply lets the app know what the intended response type for a given function should be.

Next, Footer and Header are what are known as "widgets" in Textual! Think of these as self contained, reusable UI elements which act like mini apps and can display content! `Header()` and `Footer()` are both built in widgets, but later onwards we will make our own.

Continuing on, we define a class here. Imagine a class as a blueprint to create an instance of it. For example, we might have the class `Dog` for dogs and then we can create "instances" of the class for each dog that we actually have! Here, we define a blueprint for our app that is later created and ran.

Inside we define three things:

First, `BINDINGS`, which allows Textual to bind certain key presses to actions in code! Here, you see we have a Toggle dark mode action. Here is what another binding might look like:

`("key", "do_something", "Do Something")`

This is the structure that all of your keybinds will be in!

Next, we define a function called `compose` which takes in a self parameter (which is necessary for this to function! All functions in a class must take a self parameter), and returns a ComposeResult. Textual knows to run this function to create UI! **TLDR: This is what renders our UI elements!**

Finally, we define a function called `action_toggle_dark`. This is because we defined our toggle dark keybind as `("d", "toggle_dark", "Toggle dark mode")`. The second element is the most important one here, as it tells Textual what function to look for! Functions that bind to keybinds look something like this:

`def action_do_something(self) -> None:`

Again, you may notice the `-> None:` portion! This tells Python to not expect anything to be returned upon invoking this function.

Finally, we create an instance of our app and run it if we ran our file directly! We're doing this by defining a main function then running it.

That was long, but heres a TLDR for you:

1. We import what we need from Textual
2. Create a class that will be our app
3. Define some keybinds and their functions
4. Create UI elements
5. Run our app!

In the terminal with your virtual environment active, run `python main.py`. Press **D** to toggle the theme and **Ctrl+Q** to exit.

Here's what your app should look like:

![Image of app](https://cdn.hackclub.com/01a2b5bd-ab30-741d-a757-1b798d4825c9/c83e3c275d0f57c5_screenshot_2025-12-20_at_23.22.06.avif)

Looking quite empty, no? That's fine! Now, we're going to create some custom widgets in order to actually create our advent calendar! Let's start by adding this to your code. Ideally, after your imports and before your app is defined. Let's replace your code with this:

```python
from textual.app import App, ComposeResult
from textual.widgets import Footer, Header, Button
from textual.containers import Grid

class AdventCalendarApp(App):
    """A Textual app for an advent calendar."""
    
    BINDINGS = [("d", "toggle_dark", "Toggle dark mode")]
    
    def compose(self) -> ComposeResult:
        """Create child widgets for the app."""
        yield Header()
        with Grid():
            for day in range(1, 13):
                yield Button(str(day), id=f"day-{day}")
        yield Footer()
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        """Handle button clicks."""
        button = event.button
        if not button.has_class("opened"):
            button.add_class("opened")
            day = button.label
            self.notify(f"Day {day} opened!")
    
    def action_toggle_dark(self) -> None:
        """An action to toggle dark mode."""
        self.theme = (
            "textual-dark" if self.theme == "textual-light" else "textual-light"
        )

def main():
    app = AdventCalendarApp()
    app.run()
    
if __name__ == "__main__":
    main()
```

Okay, a bit more complicated. Let's go through what changed!

First, we import a new thing called a Grid! This is aptly named, because it is simply an element which organizes other widgets into a grid.

Finally, we get to the meat of our changes. Firstly, it initializes a grid container, and then loops through the numbers 1 through 12. For each number, it creates a button! You may notice it is `range(1, 13)`. This is because in Python, the end of the range is noninclusive, meaning that if we want 12 days, we'll have to add one to get numbers 1 through 12.

Next, you may notice a new function called `on_button_pressed`! This is what handles the functionality after our button is pressed. Firstly, we get the button which was responsible for emitting the event. Then, if the class `opened` was not already applied to it, we apply it and notify the user they opened that day! 

You may be noticing similarities to web development. That is because Textual is intended to be similar to web development, just for the TUI! You may notice concepts we've covered before like classes and CSS pop up later on.

Okay, now try running your app again!

![Image of our app!](https://cdn.hackclub.com/01a2b5bd-abb7-7967-b2ee-b336db85f3ef/ef8837be37a92767_screenshot_2025-12-20_at_23.42.31.avif)

Okay, starting to look better. Now, we have some sort of calendar! But, it's not great either, since we lack styling. Here's where TCSS comes in!

You may have worked with CSS before. Think of TCSS as a subset of CSS which is modified to work with Textual! A lot of the CSS which you have used before will appear here.

Before `BINDINGS` but after you define your class, put this into your file:

```python
    CSS = """
    Grid {
        grid-size: 4 3;
        grid-gutter: 1 2;
    }
    
    Grid Button {
        width: 100%;
        height: 100%;
    }
    
    Grid Button:hover {
        background: $secondary;
    }
    
    Grid Button.opened {
        background: $success;
    }
    """
```

You may notice our selectors and modifiers coming back again! grid-size defines the size of our grid horizontally and vertically (4x3). Gutter defines spacing between buttons. 

Next, on our Button selector, we make it take up all available space! Finally, we add a color for when the button is hovered over (`$secondary`), and finally add a different color for when a day is opened. We can do this because remember, we add the opened class when the button is opened! `$success` is a variable which Textual makes available to us to use in our CSS! You will see this when we run our app again.

Let's try running our app again now!

![Image of a much better looking grid!](https://cdn.hackclub.com/01a2b5bd-ac39-7a9a-9123-1846dc00aee2/e19940be2ca83b4c_screenshot_2025-12-20_at_23.53.34.avif)

Hey, that looks better now, and our calendar actually reacts to us opening stuff! If your app isn't working or your CSS is broken, take a look at checkpoint 1.

### Checkpoint 1

This was really content heavy. If you wish, you can go back and reread everything!

Let's see what our code should look like right now.

```python
from textual.app import App, ComposeResult
from textual.widgets import Footer, Header, Button
from textual.containers import Grid

class AdventCalendarApp(App):
    """A Textual app for an advent calendar."""
    
    CSS = """
    Grid {
        grid-size: 4 3;
        grid-gutter: 1 2;
    }
    
    Grid Button {
        width: 100%;
        height: 100%;
    }
    
    Grid Button:hover {
        background: $secondary;
    }
    
    Grid Button.opened {
        background: $success;
    }
    """
    
    BINDINGS = [("d", "toggle_dark", "Toggle dark mode")]
    
    def compose(self) -> ComposeResult:
        """Create child widgets for the app."""
        yield Header()
        with Grid():
            for day in range(1, 13):
                yield Button(str(day), id=f"day-{day}")
        yield Footer()
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        """Handle button clicks."""
        button = event.button
        if not button.has_class("opened"):
            button.add_class("opened")
            day = button.label
            self.notify(f"Day {day} opened!")
    
    def action_toggle_dark(self) -> None:
        """An action to toggle dark mode."""
        self.theme = (
            "textual-dark" if self.theme == "textual-light" else "textual-light"
        )

def main():
    app = AdventCalendarApp()
    app.run()
    
if __name__ == "__main__":
    main()
```

The content is not over yet though! Let's keep trudging onwards.

---

Now, you might wonder: How do we stop people from going to any arbitrary day and skipping ahead? This is where a benefit of using Textual comes in: you can also run logic here!

Let's import a new module. At the top of your file, add the line:

```python
import datetime
```

For testing, make today the first day so you can try both an open and a locked door.

Add this line after BINDINGS but before your compose function.

```python
    START_DATE = datetime.date.today()  # for testing only
```

The first button unlocks on the start date. Each subsequent button unlocks one day later.

Modify your `on_button_pressed` function to look something like this:

```python
    def on_button_pressed(self, event: Button.Pressed) -> None:
        """Handle button clicks."""
        button = event.button
        day = str(button.label)
        unlock_day = self.START_DATE + datetime.timedelta(days=int(day) - 1)
        
        if datetime.date.today() < unlock_day:
            self.notify(f"You will be able to unlock day {day} on {unlock_day}")
            return None
        
        if not button.has_class("opened"):
            button.add_class("opened")
            self.notify(f"Day {day} opened!")
```

Here's what we've changed:

- We moved defining the button and day outside of the opened check
- We define a unlock day based on the start date plus how many days it has been
    - You may notice that we subtract one. This is needed because for example, if you attempt to open day one, it would fail since it would think that it opens on what is actually day two!
    - You may also notice we need to use `self.START_DATE`! This is because instead of the variable belonging to the function, it belongs to the class instance that is passed to each function as `self`, which is why we must use `self.START_DATE` instead of just `START_DATE`!
- We check to see if the current day is earlier than the unlock day
    - If yes, then we let them know they cannot open it and stop execution early
    - If no, then we add the opened class and "open" the day!

Now, let's run our app again and test our code!

![App blocking opening day 10](https://cdn.hackclub.com/01a2b5bd-ace3-7793-909f-29e9bd55391f/a7d680debadae539_screenshot_2025-12-21_at_00.32.48.avif)

Day 1 should open and day 2 should show tomorrow’s date. With `today()`, day 1 resets every time you restart the app. For a real calendar, replace that line with a fixed start date, such as `START_DATE = datetime.date(2027, 12, 13)`. Choose your own year, month and day.

### Checkpoint 2

Here comes another checkpoint!

```python
from textual.app import App, ComposeResult
from textual.widgets import Footer, Header, Button
from textual.containers import Grid
import datetime

class AdventCalendarApp(App):
    """A Textual app for an advent calendar."""
    
    CSS = """
    Grid {
        grid-size: 4 3;
        grid-gutter: 1 2;
    }
    
    Grid Button {
        width: 100%;
        height: 100%;
    }
    
    Grid Button:hover {
        background: $secondary;
    }
    
    Grid Button.opened {
        background: $success;
    }
    """
    
    BINDINGS = [("d", "toggle_dark", "Toggle dark mode")]
    
    START_DATE = datetime.date.today()  # for testing only
    def compose(self) -> ComposeResult:
        """Create child widgets for the app."""
        yield Header()
        with Grid():
            for day in range(1, 13):
                yield Button(str(day), id=f"day-{day}")
        yield Footer()
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        """Handle button clicks."""
        button = event.button
        day = str(button.label)
        unlock_day = self.START_DATE + datetime.timedelta(days=int(day) - 1)
        
        if datetime.date.today() < unlock_day:
            self.notify(f"You will be able to unlock day {day} on {unlock_day}")
            return None
        
        if not button.has_class("opened"):
            button.add_class("opened")
            self.notify(f"Day {day} opened!")

    def action_toggle_dark(self) -> None:
        """An action to toggle dark mode."""
        self.theme = (
            "textual-dark" if self.theme == "textual-light" else "textual-light"
        )

def main():
    app = AdventCalendarApp()
    app.run()
    
if __name__ == "__main__":
    main()
```

---

Now, let's add a modal!

"A what?" you might ask. Don't worry! Think of a modal as a popup which will cover our screen. We'll use this to actually display the contents of our screen! At the top, add this line with your imports:

```python
from textual.screen import Screen
```

Also, modify the line which says `from textual.containers import Grid` to become `from textual.containers import Grid, Vertical, Center`.

Finally, modify `from textual.widgets import Footer, Header, Button` to become `from textual.widgets import Footer, Header, Button, Label`.

Then, add this code above the `AdventCalendarApp` class but below all your imports:

```python
class DayScreen(Screen):
    """Screen for a day of the advent calendar!"""

    def __init__(self, day: int) -> None:
        self.day = day
        super().__init__()
    
    def compose(self) -> ComposeResult:
        with Vertical(id="dialog"):
            yield Label(f"This is a test popup for day {str(self.day)}")
            with Center():
                yield Button("Close", id="close")
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        self.dismiss()
        event.stop()
```

Here's what this code does:

- Creates a new class called `DayScreen` which inherits from `Screen`. Think of this like another "app" on top of your app!
- `__init__` runs when you create a new DayScreen. It takes one parameter: day, which is a number. It then assigns it to itself, then calls the parent `Screen`'s initializer, which allows it to inherit the screen properties
- Creates a label widget and a button to close the screen, both contained in a vertical container. The button is also contained in a center container to center it.
- Dismisses the screen when any button is pressed (which can only be our close button here, as the buttons on our other screen are not accessible.)
    - You may also notice an event.stop(). This stops the button pressed event from propagating to parent handlers, like on our main screen! If it propagates, it will end up causing an error, so this is very important.

Next, let's add some CSS! Add this in `DayScreen`.

```python
    CSS = """
    DayScreen {
        align: center middle;
    }
    
    #dialog {
        width: 50;
        height: auto;
        border: thick $primary;
        background: $surface;
        padding: 2;
        align: center middle;
    }
    
    #dialog Label {
        width: 100%;
        text-align: center;
        margin-bottom: 1;
    }
    
    #dialog Button {
        width: auto;
    }
    """
```

Finally, modify your `on_button_pressed` handler in the `AdventCalendarApp` class. You'll need to replace the `self.notify` in the `if not button.has_class("opened")` section with the following:

```python
self.push_screen(DayScreen(int(day)))
```

We need to do this so that instead of notifying the user the day has been opened, we actually open the page for them! We're also passing in what day it is so that our screen can dynamically update the content inside of it. Neat, huh?

Finally, you'll want to make sure that the `self.push_screen(DayScreen(int(day)))` line is not indented within the `if not button.has_class("opened")` section. Instead, it should be at the same indentation level as the if statement. This allows people to re-open days they've already opened! Here's what it should look like:

```python
if not button.has_class("opened"):
    button.add_class("opened")
self.push_screen(DayScreen(int(day)))
```

As a fun fact, Textual organizes its screens using stacks! A stack is a data structure where the last object in is the first object out. 

### Checkpoint 3

Okay, here's another checkpoint! If you've gotten lost, now is a good time to quickly catch up.

```python
from textual.app import App, ComposeResult
from textual.widgets import Footer, Header, Button, Label
from textual.containers import Grid, Vertical, Center
from textual.screen import Screen
import datetime

class DayScreen(Screen):
    """Screen for a day of the advent calendar!"""
    
    CSS = """
    DayScreen {
        align: center middle;
    }
    
    #dialog {
        width: 50;
        height: auto;
        border: thick $primary;
        background: $surface;
        padding: 2;
        align: center middle;
    }
    
    #dialog Label {
        width: 100%;
        text-align: center;
        margin-bottom: 1;
    }
    
    #dialog Button {
        width: auto;
    }
    """
    
    def __init__(self, day: int) -> None:
        self.day = day
        super().__init__()
    
    def compose(self) -> ComposeResult:
        with Vertical(id="dialog"):
            yield Label(f"This is a test popup for day {str(self.day)}")
            with Center():
                yield Button("Close", id="close")
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        self.dismiss()
        event.stop()

class AdventCalendarApp(App):
    """A Textual app for an advent calendar."""
    
    CSS = """
    Grid {
        grid-size: 4 3;
        grid-gutter: 1 2;
    }
    
    Grid Button {
        width: 100%;
        height: 100%;
    }
    
    Grid Button:hover {
        background: $secondary;
    }
    
    Grid Button.opened {
        background: $success;
    }
    """
    
    BINDINGS = [("d", "toggle_dark", "Toggle dark mode")]
    START_DATE = datetime.date.today()  # for testing only
    
    def compose(self) -> ComposeResult:
        """Create child widgets for the app."""
        yield Header()
        with Grid():
            for day in range(1, 13):
                yield Button(str(day), id=f"day-{day}")
        yield Footer()
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        """Handle button clicks."""
        button = event.button
        day = str(button.label)
        unlock_day = self.START_DATE + datetime.timedelta(days=int(day) - 1)
        if datetime.date.today() < unlock_day:
            self.notify(f"You will be able to unlock day {day} on {unlock_day}")
            return None
        if not button.has_class("opened"):
            button.add_class("opened")
        self.push_screen(DayScreen(int(day)))
    
    def action_toggle_dark(self) -> None:
        """An action to toggle dark mode."""
        self.theme = (
            "textual-dark" if self.theme == "textual-light" else "textual-light"
        )

def main():
    app = AdventCalendarApp()
    app.run()
    
if __name__ == "__main__":
    main()
```

---

Okay. We're in the home stretch now!

Instead of displaying a test popup, let's try to display an actual gift (or task) for them! Let's use a dictionary to store this. Think of a dictionary as a pair of keys and values, similar to how in a dictionary, a word might pair to a definition!

Start by defining a variable called "gifts" in `DayScreen`. It should look something like this:

`gifts = {}`

The curly brackets tell Python that this is a dictionary! Now, let's try adding some days. Keep all of your "keys" as integers! For example, heres what I would do to define the gift for day 1:

```python
    gifts = {
        1: "React Workshop!"
    }
```

Then, if I wanted to add a day 2, I would simply change it to look something like this:

```python
gifts = {
    1: "React Workshop!",
    2: "Model a ring!"
}
```

Each key-value pair is separated by a comma at the end, and the key and value are separated by a colon. Define as many gifts as you have days on your advent calendar!

Now, you'll want to change what your `compose` function looks like in `DayScreen`. Change it to look something like this:

```python
def compose(self) -> ComposeResult:
    with Vertical(id="dialog"):
        yield Label(f"Here's what's in day {str(self.day)}: {self.gifts.get(self.day)}")
        with Center():
            yield Button("Close", id="close")
```

All we did here was to update the text. Again, since gifts belongs to `DayScreen` and not `compose`, we must use self.gifts. Finally, .get is a method to get a "key" from a dictionary and return either the value or `None` if there was no key found that matched.

We're pretty much done here!

### Checkpoint 4

Final checkpoint! Here's what your code should be looking like at this point.

```python
from textual.app import App, ComposeResult
from textual.widgets import Footer, Header, Button, Label
from textual.containers import Grid, Vertical, Center
from textual.screen import Screen
import datetime

class DayScreen(Screen):
    """Screen for a day of the advent calendar!"""
    
    CSS = """
    DayScreen {
        align: center middle;
    }
    
    #dialog {
        width: 50;
        height: auto;
        border: thick $primary;
        background: $surface;
        padding: 2;
        align: center middle;
    }
    
    #dialog Label {
        width: 100%;
        text-align: center;
        margin-bottom: 1;
    }
    
    #dialog Button {
        width: auto;
    }
    """

    gifts = {
        1: "React Workshop!",
        2: "Model a ring!",
        3: "Keyring with Onshape!",
        4: "Hono Backend!",
        5: "Full Stack App with Flask!",
        6: "3D Printable Ruler!",
        7: "Interactive Christmas Tree!",
        8: "Animate a winter scene!",
        9: "TUI in Textual!",
        10: "Design a postcard!",
        11: "Draw a snowflake!",
        12: "Share your calendar with a friend!"
    }
    
    def __init__(self, day: int) -> None:
        self.day = day
        super().__init__()
    
    def compose(self) -> ComposeResult:
        with Vertical(id="dialog"):
            yield Label(f"Here's what's in day {str(self.day)}: {self.gifts.get(self.day)}")
            with Center():
                yield Button("Close", id="close")
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        self.dismiss()
        event.stop()

class AdventCalendarApp(App):
    """A Textual app for an advent calendar."""
    
    CSS = """
    Grid {
        grid-size: 4 3;
        grid-gutter: 1 2;
    }
    
    Grid Button {
        width: 100%;
        height: 100%;
    }
    
    Grid Button:hover {
        background: $secondary;
    }
    
    Grid Button.opened {
        background: $success;
    }
    """
    
    BINDINGS = [("d", "toggle_dark", "Toggle dark mode")]
    START_DATE = datetime.date.today()  # for testing only
    
    def compose(self) -> ComposeResult:
        """Create child widgets for the app."""
        yield Header()
        with Grid():
            for day in range(1, 13):
                yield Button(str(day), id=f"day-{day}")
        yield Footer()
    
    def on_button_pressed(self, event: Button.Pressed) -> None:
        """Handle button clicks."""
        button = event.button
        day = str(button.label)
        unlock_day = self.START_DATE + datetime.timedelta(days=int(day) - 1)
        if datetime.date.today() < unlock_day:
            self.notify(f"You will be able to unlock day {day} on {unlock_day}")
            return None
        if not button.has_class("opened"):
            button.add_class("opened")
        self.push_screen(DayScreen(int(day)))
    
    def action_toggle_dark(self) -> None:
        """An action to toggle dark mode."""
        self.theme = (
            "textual-dark" if self.theme == "textual-light" else "textual-light"
        )

def main():
    app = AdventCalendarApp()
    app.run()

if __name__ == "__main__":
    main()
```

---

## Make it your own

Okay, now here's where you get to make it your own! Try changing around or adding bindings, changing the CSS, adding more features, etc.

Here are some ideas:

- Change the grid size
- Change the color of each button
- Change the background colors
- Add a reset days keybind
- Add a counter showing how many days are done

You don't have to go completely overboard, but please use common sense and don't just copy and paste this guide. A great resource is [Textual's website](https://textual.textualize.io). References can be found [here](https://textual.textualize.io/reference/). 

## Optional publishing to TestPyPI

Let's start by refactoring what our file structure looks like! We'll need it to look closer to this:

```
advent-calendar/
  - LICENSE
  - pyproject.toml
  - README.md
  - src/
      - advent_calendar_YOUR_USERNAME/
          - __init__.py
          - main.py
  - tests/
```

Replace `YOUR_USERNAME` in the folder name and in `pyproject.toml` with the same lowercase name. Use letters, numbers and underscores so Python can import the package. Put your finished app in that folder’s `main.py`.

After you have created this file structure, you will want to follow [this guide](https://packaging.python.org/en/latest/tutorials/packaging-projects/#choosing-a-build-backend) beginning from the section linked. At the end, you should have a link to your project on TestPyPi. You can also find your projects by going to the top right, clicking on your username, then clicking "Your Projects". If you would like, you can also upload this to the [regular PyPi](https://pypi.org)! There are instructions at the very end of that guide to do so.

Here's what an example pyproject.toml might look like if you're stuck.

```toml
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "advent_calendar_YOUR_USERNAME"
version = "0.0.1"
dependencies = [
    "textual",
]

[project.scripts]
advent-calendar = "advent_calendar_YOUR_USERNAME.main:main"
```

Before sharing, replace the testing date in your final file with the fixed date you chose. Install your project locally with `python -m pip install .` from the folder containing `pyproject.toml`. Run `advent-calendar` to check that the command opens your app.

Alright, that's it!

As a side note, if you liked this workshop, Textual also has a lot of guides that if you would like to take a look at, can be found [here](https://textual.textualize.io/guide/)!
