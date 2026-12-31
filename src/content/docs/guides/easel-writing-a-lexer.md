---
title: "Easel: write a lexer"
description: "Split source code into tokens."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://easel.hackclub.com/orpheus-writes-lexer"
ysws: easel
topics: [Software]
category: "Build a language or engine"
order: 2
languages: ["JavaScript"]
difficulty: intermediate
time: "2 hours"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a29d45-933c-7293-a31c-fa8f2454c587/english-tokens.png"
---

This chapter carries on from [Create Your Own Programming Language](/guides/create-your-own-programming-language/). Do the setup there first: you need the `easel` folder with `package.json`, `easel.js`, `stdlib.js` and `test.easel` in it.

Now Orpheus fires up the computer our mysterious sender has so graciously included. It's kind of like an actual computer, except mini. Very small.

:::note
Narrator: today I'm craving a smoothie, not tea. You can also have a smoothie. Just saying.
:::

_Wait_, she thinks. _I'm forgetting something_. She swings by the kitchen to pick up some tea. You can't forget the tea. Ambiance is rather important.

![A sketch of Orpheus holding a cup of tea, with the words: You can't forget about the tea](https://cdn.hackclub.com/01a29d45-92c0-7e7b-b324-7827c0838e2a/tea.png)

So it turns out that the first step to writing a language is to write a _lexer_. That's a funny word, but it just represents a tool that divides a language into chunks. These chunks are called _tokens_.

Orpheus thinks this is kind of like speaking English, or Dinoese. You can divide a sentence into tokens, after all.

:::note
I talked to Orpheus about this for quite a while and apparently, Dinoese is
  quite easy. It just involves a lot of *rawr*s of different intensities. Hey hey! Potential programming language?
:::

![The sentence Orpheus likes pizza split into a subject, a verb, a noun and a full stop](https://cdn.hackclub.com/01a29d45-933c-7293-a31c-fa8f2454c587/english-tokens.png)

See? Tokens. Orpheus collects a lot of tokens, actually. Anyways, the point is that you can divide a sentence into multiple chunks that describe the structure of the sentence. It's even easier to do that for a programming language because the syntax is, well, so much easier to describe. No extra edge cases like there are in the English language.

Orpheus picks up the letter and looks at the first program again. How does one go about dividing this language into tokens? Well, it's quite helpful to draw out the important chunks. Luckily, Orpheus already has notes for this something, if she can still find them among her pile of other assorted papers. She's got a really bad habit of always having a bunch of papers on her desk.

:::note
I just took a look at the papers on Orpheus' desk. Apparently, she's running a
  marathon soon? Wish her luck. No, no, not luck running the marathon, she can
  absolutely do that... it's the other participants I'm slightly worried for.
:::

Found it!

![The code sketch painting { split into three tokens, each with a value, line and column](https://cdn.hackclub.com/01a29d45-93e7-76d0-874d-c77f37b5bb9a/placeholder.png)

There! That makes a lot more sense, hopefully. These are some of the different kinds of tokens we can represent. So how do we write code to represent this? Well, that's what Orpheus is going to do right now, in `lexer.js`:

```js
export const TOKENS = {
  LeftParen: 'LeftParen',
  RightParen: 'RightParen',
  LeftBrace: 'LeftBrace',
  RightBrace: 'RightBrace',
  LeftBracket: 'LeftBracket',
  RightBracket: 'RightBracket',
  Period: 'Period',
  Comma: 'Comma',
  Colon: 'Colon',
  Keyword: 'Keyword',
  Identifier: 'Identifier',
  String: 'String',
  Number: 'Number',
  Boolean: 'Boolean',
  Or: 'Or',
  Not: 'Not',
  And: 'And',
  Equiv: 'Equiv',
  NotEquiv: 'NotEquiv',
  Gt: 'Gt',
  Gte: 'Gte',
  Lt: 'Lt',
  Lte: 'Lte',
  Plus: 'Plus',
  Minus: 'Minus',
  Asterisk: 'Asterisk',
  Slash: 'Slash',
  EOF: 'EOF'
}

export class Token {
  constructor(type, value, content, line, column) {
    this.type = type  // Any value in TOKENS
    this.value = value
    this.content = content
    this.line = line
    this.column = column
  }

  toString() {
    return this.value
  }
}
```

:::note
Some programming languages let you use
  [enums](https://www.reddit.com/r/learnprogramming/comments/yk8d84/whats_the_point_of_enums/).
  JavaScript doesn't come with enums so we're doing this somewhat redundantly.
:::

Coolio. Now that we have tokens, how do we go about creating a lexer? That's a bit of a harder thing to do. We know this:

![A program goes into the lexer and tokens come out](https://cdn.hackclub.com/01a29d45-9506-7e97-ad0b-76806debd5e7/lexer-diagram.png)

So we know we take a program, pass it into a lexer, and we get tokens out. We just need to figure out what's in that black box exactly.

Now, the idea is to read every character one by one. If a set of characters form a token that we can recognize, then we add it to a list of tokens we have.

Sounds pretty simple, innit? Woah there. Where'd you get a British accent out of the blue from, Orpheus?

:::note
Quite a long tale, actually. Apparently, Orpheus got stuck with some British
  bloke once for two weeks in the same hostel (she's been to quite a few
  places!)
:::

Anyways. This means we need some extra useful functions to read the characters and determine when we can combine a bunch of them together. Let's start by just creating a class for our lexer:

```js
import { EaselError } from './stdlib.js'

export class Lexer {
  constructor(program) {
    this.program = program
    this.tokens = []
    this.current = 0
    this.line = 1
    this.column = 0
  }

  error(msg) {
    throw new EaselError(`Error on ${this.line}:${this.column}: ${msg}`)
  }
}
```

From here on, `// ...` stands for code you already have. Add each new method inside your existing `Lexer` class. Keep the `export` and declare the class only once.

What we really need is to start reading each character in our program. Let's do that with `scanTokens`:

```js
class Lexer {
  // ...

  scanTokens() {
    while (this.peek() !== '\0') this.scanToken()
    this.tokens.push(new Token(TOKENS.EOF, null, null, this.line, this.column))
    return this.tokens
  }
}
```

:::note
`\0` is the null character. Some languages, like C, put it at the end of a
  string to mark where it stops. JavaScript strings don't, so we return it
  ourselves as a signal for "there are no more characters".
:::

All `scanTokens` does is run a method called `scanToken` again and again while we haven't reached the end of the program. Now, before we get to `scanToken`, we've got to take a look at `peek`. This is the first of our useful utility functions for peeking ahead and checking what the next character is:

```js
class Lexer {
  // ...

  peek() {
    if (this.current >= this.program.length) return '\0'
    return this.program[this.current]
  }

  scanTokens() {
    // ...
  }
}
```

Cool! Now we can see what the next character is. The most logical step, now that we can peek at the next character, is to actually move to the next character. Let's call this advancing. It'll look pretty similar to `peek()`, except we'll update what character we're on rather than just looking ahead:

```js
advance() {
  if (this.current >= this.program.length) return '\0'
  this.column++
  return this.program[this.current++]
}
```

## scanToken

Ok. Let's start writing this `scanToken` method. Every `case` in the rest of this chapter goes inside its `switch`:

```js
class Lexer {
  // ...

  scanToken() {
    const char = this.advance()

    switch (char) {
      case '(': {
        return this.tokens.push(
          new Token(TOKENS.LeftParen, '(', '(', this.line, this.column)
        )
      }
      case ')': {
        return this.tokens.push(
          new Token(TOKENS.RightParen, ')', ')', this.line, this.column)
        )
      }
      case '{': {
        return this.tokens.push(
          new Token(TOKENS.LeftBrace, '{', '{', this.line, this.column)
        )
      }
      case '}': {
        return this.tokens.push(
          new Token(TOKENS.RightBrace, '}', '}', this.line, this.column)
        )
      }
      case '[': {
        return this.tokens.push(
          new Token(TOKENS.LeftBracket, '[', '[', this.line, this.column)
        )
      }
      case ']': {
        return this.tokens.push(
          new Token(TOKENS.RightBracket, ']', ']', this.line, this.column)
        )
      }
      case '.': {
        return this.tokens.push(
          new Token(TOKENS.Period, '.', '.', this.line, this.column)
        )
      }
      case ',': {
        return this.tokens.push(
          new Token(TOKENS.Comma, ',', ',', this.line, this.column)
        )
      }
      case ':': {
        return this.tokens.push(
          new Token(TOKENS.Colon, ':', ':', this.line, this.column)
        )
      }
      case '+': {
        return this.tokens.push(
          new Token(TOKENS.Plus, '+', '+', this.line, this.column)
        )
      }
      case '-': {
        return this.tokens.push(
          new Token(TOKENS.Minus, '-', '-', this.line, this.column)
        )
      }
      case '*': {
        return this.tokens.push(
          new Token(TOKENS.Asterisk, '*', '*', this.line, this.column)
        )
      }
      case '/': {
        return this.tokens.push(
          new Token(TOKENS.Slash, '/', '/', this.line, this.column)
        )
      }
    }
  }

  scanTokens() {
    // ...
  }
}
```

:::note
Repetitive but fun!
:::

Perfect. Let's take a look at our tokens. LeftParen, check. RightParen, check. LeftBrace, check. RightBrace, check. LeftBracket, check. RightBracket, check. Period, check. Comma, check. Colon, check. Keyword, Identifier - we'll get to those later.

Strings! Let's add a case to take care of strings now. The idea is that we'll keep going until we reach a matching closing quote. That looks something like:

```js
case "'":
case '"': {
  // String
  let string = []
  while (this.peek() !== char) {
    if (this.peek() === '\0')
      // String wasn't closed
      this.error('Unexpected end of file; expected a closing quote')
    if (this.peek() === '\n') this.error('Expected a closing quote before the newline')
    string.push(this.advance())
  }
  this.advance() // Skip closing quote
  string = string.join('')
  return this.tokens.push(
    new Token(TOKENS.String, string, string, this.line, this.column)
  )
}
```

We remember to deal with both quotes and if we reach the end of the file without finding a closing quote, that's a problem and we make sure to let the user know. Pretty solid, eh?

Cool. String, check. Number, Boolean - we'll get to those later. Or - let's work on Or! The operator has two pipe characters. That means we need to see the next-next character. A smarter way of doing this, actually, is to introduce a new helper method, called `match()`, that will try to move to the next character but only if it matches up with what we expect the next character to be:

```js
match(char) {
  if (this.peek() === char) return this.advance()
  return false
}
```

That packs a double suckerpunch like so:

```js
case '|': {
  if (this.match('|'))
    return this.tokens.push(
      new Token(TOKENS.Or, '||', '||', this.line, this.column)
    )
  this.error("Expected '||'")
}
```

The last line matters. In a `switch`, a case that doesn't `return`, `break` or `throw` carries straight on into the next one, so without it a single `|` would be read as some other token. `this.error` throws, which stops that.

Pretty ingenious. We can take care of a bunch of other tokens using this strat too:

```js
case '>': {
  if (this.match('='))
    return this.tokens.push(
      new Token(TOKENS.Gte, '>=', '>=', this.line, this.column)
    )
  return this.tokens.push(
    new Token(TOKENS.Gt, '>', '>', this.line, this.column)
  )
}
case '<': {
  if (this.match('='))
    return this.tokens.push(
      new Token(TOKENS.Lte, '<=', '<=', this.line, this.column)
    )
  return this.tokens.push(
    new Token(TOKENS.Lt, '<', '<', this.line, this.column)
  )
}
case '=': {
  if (this.match('='))
    return this.tokens.push(
      new Token(TOKENS.Equiv, '==', '==', this.line, this.column)
    )
  this.error("Expected '=='. To set a variable, use 'as'")
}
case '&': {
  if (this.match('&'))
    return this.tokens.push(
      new Token(TOKENS.And, '&&', '&&', this.line, this.column)
    )
  this.error("Expected '&&'")
}
case '!': {
  if (this.match('='))
    return this.tokens.push(
      new Token(TOKENS.NotEquiv, '!=', '!=', this.line, this.column)
    )
  return this.tokens.push(
    new Token(TOKENS.Not, '!', '!', this.line, this.column)
  )
}
```

That takes care of most of our possible tokens.

Finally. What if our character doesn't match any of these tokens? In that case, a set of characters might match up to an appropriate token - I'm thinking either a Number, Identifier, or Keyword. Let's deal with all of this in our default branch!

```js
default:
  // Let's fill this in!
```

Ok. Let's fill this in one by one with all the cases. How about numbers first? The criteria is easy: numbers are made up of numeric digits. Because we don't distinguish between ints and floats, a number could also include a singular period. Thus, we can do something like this:

```js
default:
  if (isNumber(char)) {
    let number = [char]
    while (isNumber(this.peek()) || (this.peek() === "." && !number.includes(".")))
      number.push(this.advance())
    number = number.join("")
    return this.tokens.push(
      new Token(
        TOKENS.Number,
        number,
        Number(number),
        this.line,
        this.column
      )
    )
  }
```

Our first number is our current character. Then, we keep eating the next character while it's a number or it's the first period we encounter. When we finally hit a character that doesn't meet either criteria, we have a Number token!

This relies on a helper function we don't have yet, `isNumber`. Let's nest that function inside `scanToken()`, above the `switch`. The two helpers after it go in the same place:

```js
const isNumber = char => char >= '0' && char <= '9'
```

Ok, the next obvious next step is to read a string without spaces in. That's what identifiers and keywords are all about - the only extra thing we'll need to do for keywords is check if they belong to a list of reserved keywords. Let's set up that list first at the top of `lexer.js`:

```js
export const KEYWORDS = {
  prepare: 'prepare',
  as: 'as', // Variables
  brush: 'brush',
  prep: 'prep',
  has: 'has', // Structs
  sketch: 'sketch',
  needs: 'needs',
  finished: 'finished', // Functions
  loop: 'loop',
  through: 'through',
  while: 'while', // Loops
  if: 'if',
  elif: 'elif',
  else: 'else' // Conditionals
}
```

Now that we've got that, we can deal with identifiers and keywords:

```js
if (isNumber(char)) {
  // ...
} else if (isChar(char)) {
  // Identifier or keyword
  let identifier = [char]
  while (isAlphanumeric(this.peek())) identifier.push(this.advance())
  identifier = identifier.join('')
  if (Object.keys(KEYWORDS).includes(identifier))
    return this.tokens.push(
      new Token(
        TOKENS.Keyword,
        identifier,
        KEYWORDS[identifier],
        this.line,
        this.column
      )
    )
  else if (identifier === 'true' || identifier === 'false')
    return this.tokens.push(
      new Token(
        TOKENS.Boolean,
        identifier,
        identifier === 'true',
        this.line,
        this.column
      )
    )
  return this.tokens.push(
    new Token(TOKENS.Identifier, identifier, identifier, this.line, this.column)
  )
} else this.error('Unexpected symbol ' + char)
```

Notice how it's not an else statement but an else-if statement that checks if the current character meets the criteria of `isChar()`. We don't want to accept all characters for our identifiers and keywords - for example, `?` shouldn't count as a name, and so we have a final else statement that will throw an error if we encounter an unexpected symbol. Let's see what we can accept in `isChar()`:

```js
const isChar = char =>
  (char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z') || char === '_'
```

Inside the else-if statement though, we use a different function, `isAlphanumeric`, since our identifiers can have numbers in them (just not the first character!):

```js
const isAlphanumeric = char => isNumber(char) || isChar(char)
```

Awesome. This is all that we really need for our lexer, but there are just two cases we need to deal with: comments and whitespace. Since Easel doesn't rely on whitespace, it makes sense to just ignore any characters that are whitespace-related. Let's deal with these two cases:

```js
case '~': {
  // Comments
  while (this.peek() !== '\n' && this.peek() !== '\0') this.advance()
  return
}
case ' ':
case '\t':
case '\r': {
  // Ignore whitespace
  return
}
case '\n': {
  // Also ignore, but update line
  this.line++
  this.column = 0
  return
}
```

The code came in many pieces, so here's the whole file to compare with yours.

<details>
<summary>The whole lexer.js</summary>

```js
import { EaselError } from './stdlib.js'

export const TOKENS = {
  LeftParen: 'LeftParen',
  RightParen: 'RightParen',
  LeftBrace: 'LeftBrace',
  RightBrace: 'RightBrace',
  LeftBracket: 'LeftBracket',
  RightBracket: 'RightBracket',
  Period: 'Period',
  Comma: 'Comma',
  Colon: 'Colon',
  Keyword: 'Keyword',
  Identifier: 'Identifier',
  String: 'String',
  Number: 'Number',
  Boolean: 'Boolean',
  Or: 'Or',
  Not: 'Not',
  And: 'And',
  Equiv: 'Equiv',
  NotEquiv: 'NotEquiv',
  Gt: 'Gt',
  Gte: 'Gte',
  Lt: 'Lt',
  Lte: 'Lte',
  Plus: 'Plus',
  Minus: 'Minus',
  Asterisk: 'Asterisk',
  Slash: 'Slash',
  EOF: 'EOF'
}

export class Token {
  constructor(type, value, content, line, column) {
    this.type = type  // Any value in TOKENS
    this.value = value
    this.content = content
    this.line = line
    this.column = column
  }

  toString() {
    return this.value
  }
}

export const KEYWORDS = {
  prepare: 'prepare',
  as: 'as', // Variables
  brush: 'brush',
  prep: 'prep',
  has: 'has', // Structs
  sketch: 'sketch',
  needs: 'needs',
  finished: 'finished', // Functions
  loop: 'loop',
  through: 'through',
  while: 'while', // Loops
  if: 'if',
  elif: 'elif',
  else: 'else' // Conditionals
}

const isNumber = char => char >= '0' && char <= '9'

const isChar = char =>
  (char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z') || char === '_'

const isAlphanumeric = char => isNumber(char) || isChar(char)

export class Lexer {
  constructor(program) {
    this.program = program
    this.tokens = []
    this.current = 0
    this.line = 1
    this.column = 0
  }

  error(msg) {
    throw new EaselError(`Error on ${this.line}:${this.column}: ${msg}`)
  }

  peek() {
    if (this.current >= this.program.length) return '\0'
    return this.program[this.current]
  }

  advance() {
    if (this.current >= this.program.length) return '\0'
    this.column++
    return this.program[this.current++]
  }

  match(char) {
    if (this.peek() === char) return this.advance()
    return false
  }

  scanToken() {
    const char = this.advance()

    switch (char) {
      case '(': {
        return this.tokens.push(
          new Token(TOKENS.LeftParen, '(', '(', this.line, this.column)
        )
      }
      case ')': {
        return this.tokens.push(
          new Token(TOKENS.RightParen, ')', ')', this.line, this.column)
        )
      }
      case '{': {
        return this.tokens.push(
          new Token(TOKENS.LeftBrace, '{', '{', this.line, this.column)
        )
      }
      case '}': {
        return this.tokens.push(
          new Token(TOKENS.RightBrace, '}', '}', this.line, this.column)
        )
      }
      case '[': {
        return this.tokens.push(
          new Token(TOKENS.LeftBracket, '[', '[', this.line, this.column)
        )
      }
      case ']': {
        return this.tokens.push(
          new Token(TOKENS.RightBracket, ']', ']', this.line, this.column)
        )
      }
      case '.': {
        return this.tokens.push(
          new Token(TOKENS.Period, '.', '.', this.line, this.column)
        )
      }
      case ',': {
        return this.tokens.push(
          new Token(TOKENS.Comma, ',', ',', this.line, this.column)
        )
      }
      case ':': {
        return this.tokens.push(
          new Token(TOKENS.Colon, ':', ':', this.line, this.column)
        )
      }
      case '+': {
        return this.tokens.push(
          new Token(TOKENS.Plus, '+', '+', this.line, this.column)
        )
      }
      case '-': {
        return this.tokens.push(
          new Token(TOKENS.Minus, '-', '-', this.line, this.column)
        )
      }
      case '*': {
        return this.tokens.push(
          new Token(TOKENS.Asterisk, '*', '*', this.line, this.column)
        )
      }
      case '/': {
        return this.tokens.push(
          new Token(TOKENS.Slash, '/', '/', this.line, this.column)
        )
      }
      case "'":
      case '"': {
        // String
        let string = []
        while (this.peek() !== char) {
          if (this.peek() === '\0')
            // String wasn't closed
            this.error('Unexpected end of file; expected a closing quote')
          if (this.peek() === '\n') this.error('Expected a closing quote before the newline')
          string.push(this.advance())
        }
        this.advance() // Skip closing quote
        string = string.join('')
        return this.tokens.push(
          new Token(TOKENS.String, string, string, this.line, this.column)
        )
      }
      case '|': {
        if (this.match('|'))
          return this.tokens.push(
            new Token(TOKENS.Or, '||', '||', this.line, this.column)
          )
        this.error("Expected '||'")
      }
      case '>': {
        if (this.match('='))
          return this.tokens.push(
            new Token(TOKENS.Gte, '>=', '>=', this.line, this.column)
          )
        return this.tokens.push(
          new Token(TOKENS.Gt, '>', '>', this.line, this.column)
        )
      }
      case '<': {
        if (this.match('='))
          return this.tokens.push(
            new Token(TOKENS.Lte, '<=', '<=', this.line, this.column)
          )
        return this.tokens.push(
          new Token(TOKENS.Lt, '<', '<', this.line, this.column)
        )
      }
      case '=': {
        if (this.match('='))
          return this.tokens.push(
            new Token(TOKENS.Equiv, '==', '==', this.line, this.column)
          )
        this.error("Expected '=='. To set a variable, use 'as'")
      }
      case '&': {
        if (this.match('&'))
          return this.tokens.push(
            new Token(TOKENS.And, '&&', '&&', this.line, this.column)
          )
        this.error("Expected '&&'")
      }
      case '!': {
        if (this.match('='))
          return this.tokens.push(
            new Token(TOKENS.NotEquiv, '!=', '!=', this.line, this.column)
          )
        return this.tokens.push(
          new Token(TOKENS.Not, '!', '!', this.line, this.column)
        )
      }
      case '~': {
        // Comments
        while (this.peek() !== '\n' && this.peek() !== '\0') this.advance()
        return
      }
      case ' ':
      case '\t':
      case '\r': {
        // Ignore whitespace
        return
      }
      case '\n': {
        // Also ignore, but update line
        this.line++
        this.column = 0
        return
      }
      default:
        if (isNumber(char)) {
          let number = [char]
          while (isNumber(this.peek()) || (this.peek() === "." && !number.includes(".")))
            number.push(this.advance())
          number = number.join("")
          return this.tokens.push(
            new Token(
              TOKENS.Number,
              number,
              Number(number),
              this.line,
              this.column
            )
          )
        } else if (isChar(char)) {
          // Identifier or keyword
          let identifier = [char]
          while (isAlphanumeric(this.peek())) identifier.push(this.advance())
          identifier = identifier.join('')
          if (Object.keys(KEYWORDS).includes(identifier))
            return this.tokens.push(
              new Token(
                TOKENS.Keyword,
                identifier,
                KEYWORDS[identifier],
                this.line,
                this.column
              )
            )
          else if (identifier === 'true' || identifier === 'false')
            return this.tokens.push(
              new Token(
                TOKENS.Boolean,
                identifier,
                identifier === 'true',
                this.line,
                this.column
              )
            )
          return this.tokens.push(
            new Token(TOKENS.Identifier, identifier, identifier, this.line, this.column)
          )
        } else this.error('Unexpected symbol ' + char)
    }
  }

  scanTokens() {
    while (this.peek() !== '\0') this.scanToken()
    this.tokens.push(new Token(TOKENS.EOF, null, null, this.line, this.column))
    return this.tokens
  }
}
```

</details>

## Test your lexer

Add this import at the top of `easel.js`.

```js
import { Lexer } from './lexer.js'
```

Keep the line that reads `program`. Replace only `console.log(program)` with this block.

```js
const lexer = new Lexer(program)
try {
  const tokens = lexer.scanTokens()
  if (debug) await writeFile('tokens.json', JSON.stringify(tokens, null, 2))
  else console.log(tokens)
} catch (err) {
  console.error(err.message)
  process.exitCode = 1
}
```

Run `node easel.js test.easel --dbg`. Nothing is printed, but a new file, `tokens.json`, appears. With `ink("Hello from Easel!")` in `test.easel`, it holds these five tokens (shown here one per line to save space):

```json
[
  { "type": "Identifier", "value": "ink", "content": "ink", "line": 1, "column": 3 },
  { "type": "LeftParen", "value": "(", "content": "(", "line": 1, "column": 4 },
  { "type": "String", "value": "Hello from Easel!", "content": "Hello from Easel!", "line": 1, "column": 23 },
  { "type": "RightParen", "value": ")", "content": ")", "line": 1, "column": 24 },
  { "type": "EOF", "value": null, "content": null, "line": 1, "column": 24 }
]
```

The `column` is where each token ends. If your editor adds a new line at the end of the file, the `EOF` token says line 2, column 0 instead.

`value` is the text of the token and `content` is what it means. They differ for numbers and booleans: in `prepare age as 11`, the number token has the `value` `"11"` (a string) and the `content` `11` (a number). Try that line, then try a line with something Easel doesn't know, such as `?`, and check that you get an "Unexpected symbol" error.

Isn't that cool? We've done that in a little more than 200 lines of code. That's pretty cool. The next step is to start combining tokens into a grammar that represents our programming language, which is what writing a parser will do for us.

_The Easel repository has its own [lexer.js](https://github.com/hackclub/easel/blob/main/languages/easel/lexer.js) to compare with. It differs from this chapter in a few details._

Try `prepare ready as false` and run the same command. Look for a `Boolean` token with the content `false`. Then try `true`. You’ve got a working lexer!

Next, [write a parser](/guides/easel-writing-a-parser/) that turns these tokens into a syntax tree.
