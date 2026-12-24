---
title: "Create Your Own Programming Language"
description: "Build an interpreter for Easel, a small programming language, in JavaScript: a lexer, a parser and an evaluator that run real programs."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
source: "https://easel.hackclub.com/orpheus-finds-easel"
license: "none"
topics: ["Software"]
category: "Build a language or engine"
order: 5
languages: [JavaScript]
difficulty: advanced
time: "4-6 hours"
imported: true
last_checked: "2026-12-19"
---

This guide was made for Easel, a Hack Club event that has ended, so its prizes are closed. The tutorial itself still works.

## What you'll build

You're going to write your own programming language. More exactly, you'll write an **interpreter**: a program that reads code written in your language and runs it. You'll build it in JavaScript, run it with Node.js, and by the end it will run a full program like Conway's Game of Life.

Every interpreter does the same three jobs, and each one gets its own chapter:

1. **The lexer** reads the source code as plain text and breaks it into **tokens**, the smallest meaningful pieces: keywords like `prepare`, names, numbers, strings and symbols like `{` or `+`.
2. **The parser** reads the tokens in order and builds a tree that describes the program's structure: this is a variable, this is a loop, this is a function call with these arguments. That tree is called an **abstract syntax tree**, or AST.
3. **The interpreter** walks through the tree and does what each part says: stores variables, calls functions, runs loops.

The language you'll build is called **Easel**. It's a small, friendly language with its own words for familiar ideas, which makes it easy to tell the language you're building apart from the JavaScript you're building it with. Once you understand how Easel works, you can change its keywords, add features or design a language of your own.

**You'll need:** comfort with JavaScript (functions, objects, arrays, classes and `switch` statements), [Node.js](https://nodejs.org) installed, and a terminal. You don't need any experience with compilers or language design.

## A tour of Easel

Here's Conway's Game of Life written in Easel. Each square on a 64 by 64 grid is a cell that lives or dies based on how many living neighbours it has:

```text
prepare rows as 64
prepare cols as 64

brush Cell has { x, y, live }

~ Exercise: try setting a custom pattern instead of randomness!
sketch seed {
  prepare cells as []
  loop x through (0, rows) {
    loop y through (0, cols) {
      prepare live as false
      prepare chance as random(0, 100)
      if (chance < 10) {
        prepare live as true
      }
      cells.add(prep Cell(x: x, y: y, live: live))
    }
  }
  finished cells
}

prepare cells as seed()

sketch getNeighbors needs (cells, index) {
  ~ Get neighbors around a cell
  prepare neighbors as []

  ~ Populate neighbors
  if (index - rows - 1 > 0) {
    neighbors.add(cells[index - rows - 1])
  }
  if (index - rows > 0) {
    neighbors.add(cells[index - rows])
  }
  if (index - rows + 1 > 0) {
    neighbors.add(cells[index - rows + 1])
  }
  if (index > 0) {
    neighbors.add(cells[index - 1])
  }
  if (index < cells.length - 1) {
    neighbors.add(cells[index + 1])
  }
  if (index + rows - 1 < cells.length - 1) {
    neighbors.add(cells[index + rows - 1])
  }
  if (index + rows < cells.length - 1) {
    neighbors.add(cells[index + rows])
  }
  if (index + rows + 1 < cells.length - 1) {
    neighbors.add(cells[index + rows + 1])
  }

  prepare alive as []
  loop i through (0, neighbors.length) {
    if (neighbors[i].live) {
      alive.add(neighbors[i])
    }
  }
  finished alive
}

sketch painting {
  ~ This loop runs every iteration and must be in every program
  loop i through (0, cells.length) {
    prepare cell as cells[i]
    prepare neighbors as getNeighbors(cells, i)
    if (cell.live) {
      if (neighbors.length < 2 || neighbors.length > 3) {
        ~ Any live cell with fewer than two neighbors dies, as if by underpopulation
        ~ Any live cell with more than three live neighbors dies, as if by overpopulation
        prepare cell.live as false
      }
    } else {
      if (neighbors.length == 3) {
        ~ Any dead cell with exactly three live neighbors becomes a live cell, as if by reproduction
        prepare cell.live as true
      }
    }

    if (cell.live) {
      ~ Now draw the cell if it's alive!
      prepare color as prep Color(r: 255, g: 0, b: 0)
      Canvas.fill(cell.x, cell.y, color)
    } else {
      ~ If it's dead, turn the cell off
      Canvas.erase(cell.x, cell.y)
    }
  }
}
```

You can probably already spot most of Easel's features. Here they are one by one.

### Variables

Create or change a variable with `prepare` and `as`: `prepare [name] as [value]`. Values can be strings, numbers, booleans or arrays.

```text
prepare name as "Orpheus"
prepare age as 11
prepare friends as ["Heidi", "Wyatt"]
```

### Comments

A comment starts with a tilde, `~`, and runs to the end of the line. The interpreter skips it.

```text
~ This line is a comment
```

### Structs

A struct is like an object with a fixed list of keys. Define one with `brush` and `has`, and make one with `prep`:

```text
brush Cell has { x, y, live }
prepare cell as prep Cell(x: 1, y: 1, live: false)
```

You're "prepping a brush", which fits a language named after an easel.

### Functions

Functions are called **sketches**. Define one with `sketch`, list its parameters after `needs`, and return a value with `finished`:

```text
sketch add needs (a, b) {
  finished a + b
}

ink(add(2, 3))
```

`ink` prints a value, like `console.log` in JavaScript.

### Loops and conditions

`loop i through (start, end)` counts from `start` up to, but not including, `end`. Conditions use `if`, `elif` and `else`, with the usual operators: AND `&&`, OR `||` and NOT `!`.

```text
sketch includes needs (array, value) {
  loop i through (0, array.length) {
    if (array[i] == value) {
      finished true
    }
  }

  finished false
}

prepare test as ["hello", "world", "fox"]

if (!(false && includes(test, "foxes"))) {
  ink("NOT (false AND includes foxes in test) evaluates to true")
}
```

### Drawing

Easel programs can draw on a grid of pixels. `Canvas.fill(x, y, color)` colours one square, `Canvas.erase(x, y)` clears it, and a sketch named `painting` runs again and again, once per frame, like the game loop in a game.

## Set up the project

Open a terminal and start a new Node.js project:

```bash
mkdir easel
cd easel
npm init -y
```

Open the `package.json` file that was just created and add a `"type"` line, so you can use the modern `import` syntax:

```json
{
  "name": "easel",
  "version": "1.0.0",
  "type": "module"
}
```

Keep the other lines that `npm init` wrote. Only the `"type": "module"` line is new.

Now create `easel.js`. This is the entry point: it reads an Easel file from disk and, for now, prints it back out. Type it out rather than copying it, so you get to know each part.

```js
import fs from 'fs'

const readFile = location =>
  new Promise((resolve, reject) =>
    fs.readFile(location, 'utf-8', (err, data) => {
      if (err) return reject(err)
      resolve(data.toString())
    })
  )

const writeFile = (location, data) =>
  new Promise((resolve, reject) =>
    fs.writeFile(location, data, err => {
      if (err) return reject(err)
      resolve()
    })
  )

;(async () => {
  let argv = process.argv.slice(2)
  const debug = argv.find(cmd => cmd === '--dbg') ? true : false
  argv = argv.filter(arg => arg !== '--dbg')

  const location = argv[0]
  if (location) {
    const program = await readFile(location)
    console.log(program)
  } else {
    // Interactive REPL time!
  }
})()
```

What it does:

- `readFile` and `writeFile` wrap Node's file functions in Promises, so you can use `await` with them.
- `process.argv` holds the words typed after `node` in the terminal. `slice(2)` drops the first two (the path to Node and the path to `easel.js`), leaving your own arguments.
- `--dbg` is a flag you'll use later to print what the lexer and parser produce, which helps a lot when something goes wrong.
- If you give it a file name, it reads that file. Later chapters add an interactive mode for when you don't.

Next, add an error type of your own. When something goes wrong, it tells you whether the mistake is in the Easel program (an `EaselError`) or a bug in your interpreter (any other JavaScript error). Create `stdlib.js`:

```js
export class EaselError extends Error {
  constructor(msg) {
    super()
    this.message = msg
  }

  toString() {
    return this.message
  }
}
```

Finally, make a test program. Create `test.easel` with one line:

```text
ink("Hello from Easel!")
```

Run it:

```bash
node easel.js test.easel
```

For now it only prints the file back. In the next chapter, your interpreter starts to understand it.

## The chapters

The rest of the course is on the Easel site, one chapter per part of the interpreter:

1. [Orpheus writes a lexer](https://easel.hackclub.com/orpheus-writes-lexer): turn source code into tokens.
2. [Orpheus writes a parser](https://easel.hackclub.com/orpheus-writes-parser): turn tokens into a syntax tree.
3. [Orpheus writes an interpreter](https://easel.hackclub.com/orpheus-writes-interpreter): run the tree.
4. [Orpheus decodes the program, and extras](https://easel.hackclub.com/orpheus-decodes-program): run the finished interpreter, plus resources for going further.

The chapters follow Orpheus, Hack Club's dinosaur, as she works out the language, so expect a story along with the code.

## Ideas for your own language

Once your interpreter runs, make the language your own:

- Rename the keywords. Every keyword lives in the lexer, so changing `prepare` to `let` or to a word in your own language is a small change.
- Add a feature Easel doesn't have, like `while` loops, string methods or a `%` operator.
- Write better error messages that point to the line and column where the mistake is.
- Write a program in your language that you'd want to show people, like a game, a drawing or a small puzzle.

Adapted from the [Easel](https://easel.hackclub.com/orpheus-finds-easel) course by Hack Club. Its source repository has no licence, so the chapters after setup stay on the Easel site and are linked above.
