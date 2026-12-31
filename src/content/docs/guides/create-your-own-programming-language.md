---
title: "Create Your Own Programming Language: Start with Easel"
description: "Design a small language, read a source file with Node.js and get ready to turn its code into tokens."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
source: "https://easel.hackclub.com/orpheus-finds-easel"
license: none
ysws: easel
topics: ["Software"]
category: "Build a language or engine"
order: 1
languages: [JavaScript]
difficulty: intermediate
time: "30 minutes"
imported: true
build_next: [easel-writing-a-lexer]
last_checked: 2026-12-30
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c90d-7827-9daf-73cc0612be01/create-your-own-programming-language.png"
---

## What you'll build

How does a computer know whether `ink` is the name of a function or just a word inside a string? In this guide you'll write a little command-line program that reads files in a language called **Easel**. In [the next chapter](/guides/easel-writing-a-lexer/) you'll teach it to tell those two uses apart.

That's the first part of building an **interpreter**, a program that runs code written in another language. Here's how the pieces fit together in Easel.

1. **The lexer** reads the source code as plain text and breaks it into **tokens**, the smallest meaningful pieces: keywords like `prepare`, names, numbers, strings and symbols like `{` or `+`.
2. **The parser** reads the tokens in order and builds a tree that describes the program's structure: this is a variable, this is a loop, this is a function call with these arguments. That tree is called an **abstract syntax tree**, or AST.
3. **The interpreter** walks through the tree and does what each part says: stores variables, calls functions, runs loops.

The language you'll build is called **Easel**. It's a small, friendly language with its own words for familiar ideas, which makes it easy to tell the language you're building apart from the JavaScript you're building it with. Once you understand how Easel works, you can change its keywords, add features or design a language of your own.

**You'll need:** comfort with JavaScript (functions, objects, arrays, classes and `switch` statements), [Node.js](https://nodejs.org) installed, and a terminal. You don't need any experience with compilers or language design.

## A tour of Easel

Take a look at a little Easel program. Can you guess what it prints?

```text
~ Double each number in a list
sketch double needs (n) {
  finished n + n
}

prepare numbers as [2, 4, 6]
loop i through (0, numbers.length) {
  ink(double(numbers[i]))
}
```

It would print `4`, `8` and `12`. Our first job is to read the program as text.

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

Open `package.json` and set `"type"` to `"module"` so you can use `import`. If the file already has a `"type"` entry, change it. Here’s a minimal example.

```json
{
  "name": "easel",
  "version": "1.0.0",
  "type": "module"
}
```

You can keep the other fields that `npm init` wrote.

Now create `easel.js`. This is the entry point: it reads an Easel file from disk and, for now, prints it back out. Type it out rather than copying it, so you get to know each part.

```js
import { readFile, writeFile } from 'node:fs/promises'

const args = process.argv.slice(2)
const debug = args.includes('--dbg')
const location = args.find(arg => arg !== '--dbg')

if (!location) {
  console.error('Run node easel.js <file> [--dbg]')
  process.exit(1)
}

const program = await readFile(location, 'utf8')
console.log(program)
```

- `readFile` and `writeFile` are built into Node.js. We use `await` so we have the file's text before we try to print it.
- `process.argv.slice(2)` skips the paths to Node and `easel.js`, leaving just the arguments you typed.
- `--dbg` is a flag you'll use in the next chapter to save the tokens to a file.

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

You should see `ink("Hello from Easel!")`, including the quotes and parentheses. Try changing the message and running it again. Seeing the exact line you saved means the file reader works.

## Turn the text into tokens

Continue with [Easel: write a lexer](/guides/easel-writing-a-lexer/) to create `lexer.js` in the same folder. You'll be able to inspect every token your program produces.

## Going further

The lexer is only the start. After it, [write a parser](/guides/easel-writing-a-parser/) that turns the tokens into a syntax tree. Then [write an interpreter](/guides/easel-writing-an-interpreter/) that runs the tree, and your language works!

Adapted from the [Easel](https://easel.hackclub.com/orpheus-finds-easel) course by Hack Club.
