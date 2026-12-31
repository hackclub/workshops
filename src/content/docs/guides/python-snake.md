---
title: "Snake Game"
description: "The classic snake game recreated in Python."
type: workshop
authors:
  - { name: "kyryloren", github: "kyryloren" }
source: "https://workshops.hackclub.com/python_snake/"
license: "CC BY-SA 4.0"
topics: ["Games"]
category: "Games in the terminal"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fef-9125-76e5-b256-bd6000e9e262/0snake.png"
imported: true
last_checked: "2026-12-19"
changed: rewritten
---

:::caution[Terminal requirements]
This game uses `curses` to draw in a terminal, so it cannot run in a browser-only editor. `curses` is included with Python on macOS and most Linux systems. On Windows, install its compatibility package with `python -m pip install windows-curses`.
:::

Snake is a game that most of us have played on those old Nokia phones. It's also a classic coding challenge for learning a new programming language. Let's make our own terminal version. You'll steer with the arrow keys and press Q to quit.

![Snake game demo](https://cdn.hackclub.com/01a28fef-81d6-78ec-8f0a-ae97dbad516c/0snakereplit.gif)

# Getting started

Create a Python file named `main.py` in your editor. Run it from a terminal with `python main.py` (or `python3 main.py` on systems where that is the Python 3 command).

## Declare dependencies

We're going to use the `random` and `curses` libraries to help us out. `random` is a module that will allow us to give random positions to the fruits that will spawn on the map. `curses` is how we will be handling the user interface and game mechanics.

Import these two libraries by adding the following lines at the top of the `main.py` file:

```python
import random
import curses
```


## Initialize the screen

We'll put the game in a function called `play`. At the end we'll use `curses.wrapper` to call it. The wrapper gives us a window, turns off key echo, and lets us read arrow keys without pressing Enter. When the game ends, the wrapper restores the terminal, even if the game hits an error.

```python
def play(w):
    sh, sw = w.getmaxyx()
    if sh < 5 or sw < 12:
        return "Make your terminal bigger and try again."
    w.timeout(100)
    w.border()
```

`getmaxyx()` gives us the number of rows first, then the number of columns. We need room for a border and a three-block snake. The timeout tells `getch()` to wait at most 100 milliseconds for a key, so the snake keeps moving even when you don't press anything.

## Initialize the snake and food

Keep the next block inside `play`. Think of the snake as a list of squares. Each square is a pair of integers in the order `(row, column)`. The first square is the head. The next two start to its left.

```python
    x, y = sw // 4, sh // 2
    snake = [(y, x), (y, x - 1), (y, x - 2)]
    food = (sh // 2, sw // 2)
    for row, col in snake:
        w.addch(row, col, '#')
    w.addch(*food, '*')
    w.refresh()
```

`//` divides and rounds down to a whole number, so the coordinates work even in a window with an odd number of rows. `w.addch(*food, '*')` unpacks the pair into two coordinates, then draws a star there. `refresh()` displays the changes.

## Handle movement

Below that, still inside `play`, give each arrow key a direction. Rows increase as you move down, so going up means adding -1 to the row. We start out moving right.

```python
    directions = {
        curses.KEY_RIGHT: (0, 1),
        curses.KEY_LEFT: (0, -1),
        curses.KEY_UP: (-1, 0),
        curses.KEY_DOWN: (1, 0),
    }
    dy, dx = directions[curses.KEY_RIGHT]
    while True:
        key = w.getch()
        if key in (ord('q'), ord('Q'), curses.KEY_RESIZE):
            return "Game over."
        if key in directions and directions[key] != (-dy, -dx):
            dy, dx = directions[key]
```

When there's no key, `getch()` returns -1. Since that's not in `directions`, we keep going the same way. The second check prevents an immediate U-turn into the snake's neck. Resizing the terminal ends this round because the border would move.

Put this next block **inside the loop**. Calculate where the head would land and check the border before drawing anything. On a screen with 24 rows, the border occupies rows 0 and 23. That leaves rows 1 through 22 for the snake.

```python
        row, col = snake[0]
        head = (row + dy, col + dx)
        if not (0 < head[0] < sh - 1 and 0 < head[1] < sw - 1):
            return "Oops, you hit a wall!"
        if head != food:
            tail = snake.pop()
            w.addch(*tail, ' ')
        if head in snake:
            return "Oops, you ran into yourself!"
        snake.insert(0, head)
        w.addch(*head, '#')
```

We remove the tail before checking for a collision so it's okay to move into a square the tail just left. When the head reaches the food, the tail stays put and the snake grows by one square.

## Place the next snack

Finish the loop with this block. We list only squares inside the border and skip those occupied by the snake. That way the food can't land on a wall or on our tail. If there's no space left, you've won!

```python
        if head == food:
            occupied = set(snake)
            free = [(r, c) for r in range(1, sh - 1)
                    for c in range(1, sw - 1) if (r, c) not in occupied]
            if not free:
                return "You filled the board!"
            food = random.choice(free)
            w.addch(*food, '*')
        w.refresh()
```

Finally, go back to the left margin, **outside** the function. This starts the game and prints the message it returns after `curses` restores the terminal.

```python
print(curses.wrapper(play))
```

## The final product

Here's the complete `main.py`. Run it in a terminal, then let the snake move straight ahead until it eats the first star. It should grow by one square. Turn before you reach the border!

```python
import random
import curses

def play(w):
    sh, sw = w.getmaxyx()
    if sh < 5 or sw < 12:
        return "Make your terminal bigger and try again."
    w.timeout(100)
    w.border()

    x, y = sw // 4, sh // 2
    snake = [(y, x), (y, x - 1), (y, x - 2)]
    food = (sh // 2, sw // 2)
    for row, col in snake:
        w.addch(row, col, '#')
    w.addch(*food, '*')
    w.refresh()

    directions = {
        curses.KEY_RIGHT: (0, 1),
        curses.KEY_LEFT: (0, -1),
        curses.KEY_UP: (-1, 0),
        curses.KEY_DOWN: (1, 0),
    }
    dy, dx = directions[curses.KEY_RIGHT]
    while True:
        key = w.getch()
        if key in (ord('q'), ord('Q'), curses.KEY_RESIZE):
            return "Game over."
        if key in directions and directions[key] != (-dy, -dx):
            dy, dx = directions[key]

        row, col = snake[0]
        head = (row + dy, col + dx)
        if not (0 < head[0] < sh - 1 and 0 < head[1] < sw - 1):
            return "Oops, you hit a wall!"
        if head != food:
            tail = snake.pop()
            w.addch(*tail, ' ')
        if head in snake:
            return "Oops, you ran into yourself!"
        snake.insert(0, head)
        w.addch(*head, '#')

        if head == food:
            occupied = set(snake)
            free = [(r, c) for r in range(1, sh - 1)
                    for c in range(1, sw - 1) if (r, c) not in occupied]
            if not free:
                return "You filled the board!"
            food = random.choice(free)
            w.addch(*food, '*')
        w.refresh()

print(curses.wrapper(play))
```

You should now be able to play Snake in the terminal. Run `python main.py` (or `python3 main.py`) from the project folder.

![Hacking](https://cdn.hackclub.com/01a28fef-8e63-7225-b9fb-8d0972280a94/0hacking.gif)

# Hacking
Now you have control over this code. Go ahead and tinker with it to see if you can find ways to make it more fun. Here are some ideas:

- Add a play again option
- Add colors to the snake
- Create a score

Enjoy playing and getting those apples! Happy hacking!
