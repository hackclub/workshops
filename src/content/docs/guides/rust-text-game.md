---
title: "Text Adventure Game in Rust"
description: "Make a text adventure game while writing your first Rust program!"
type: workshop
authors:
  - { name: "panos", github: "panos" }
  - { name: "cfanoulis", github: "cfanoulis" }
source: "https://workshops.hackclub.com/rust_text_game/"
license: "CC BY-SA 4.0"
topics: [Games]
category: "Games in the terminal"
languages: ["Rust", "Bash"]
difficulty: beginner
time: "1 hour"
imported: true
last_checked: 2026-12-19
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e0f7-7ee5-8718-8ba0a020a91d/rust-text-game.png"
---

Does programming and/or Rust intrigue you, yet you have no idea how to get started? Do you want to treat the nostalgia for a period that you most likely didn't get to live in?

Welp, in that case, this workshop is just for you! It doesn't matter if you're a beginner or already familiar with Rust - The entire process is being written with as much detail as possible, and I've made sure to include a lot of additional resources throughout the workshop, just in case!

**Note:** This workshop was authored with all sorts of different skill levels in mind and may take 30 minutes up to an hour and a half, depending on the level of familiarity.

- If you're familiar with programming, feel free to just glimpse over the first part of _Part 3_.
- If you're also familiar with the basics of Rust and creating a new project in Rust, skip to _Part 4_.
- If you're going to work with others on this workshop, please make sure that you are familiar with their skill level. This workshop explains everything that's being done with detail to accommodate everyone, but that shouldn't be a setback

## Demo

You can view a demonstration of an example we prepared on [asciinema.org](https://asciinema.org/a/8ZB2tvI4NlNkCpKdkY7Wrn8KC).

The full code can be viewed [on GitHub](https://github.com/hackropolis/stickerquest).

## Part 1: Setup 🔰

We'll need a Rust project to get ourselves running quicker.

### Setting up your project

Use any editor and a terminal. Install Rust with [rustup](https://rust-lang.org/tools/install/) using the instructions for your system. It includes Cargo. Reopen your terminal, run `cargo --version` and check that it prints a version number.

From the folder where you keep your projects, run these commands one at a time.

```bash
cargo new rust-text-app
cd rust-text-app
cargo run
```

You should see `Hello, world!`. Stay in this folder when you run the commands below.

## Part 2: File structure and the Cargo package manager 🏗

Your Rust project, at the bare minimum, should look at least like this:

```
Cargo.toml
src
 └── main.rs
```

[**Cargo**](https://doc.rust-lang.org/cargo/) is the [package manager](https://en.wikipedia.org/wiki/Package_manager) that's used among the vast majority of Rust developers (also known as "Rustaceans"). It's a convenient tool that handles a lot of things, including, but not limited to the following:

- **Building** runs the Rust compiler (`rustc`) to translate your code into a program you can run.

- **Installing software libraries ("crates") and dependencies**: Software depends on other software libraries. Cargo allows you to download software libraries that you've found on the internet for your projects. For example, fellow Hack Clubber [@anirudhb](https://github.com/anirudhb) used the [Serenity](https://crates.io/crates/serenity) library to interact with Discord in a much easier manner.

- **Distributing your programs**: Sharing is caring! **Cargo** can also help you publish your code on [crates.io](https://crates.io) alongside a couple of additional details that I'll get into in a bit. It's particularly useful in situations where you wish to be credited for your work or if you want to use [versions](https://en.wikipedia.org/wiki/Software_versioning). All of these details are included in the `Cargo.toml` file, which I'll get into in a bit.

### Part 2.1: The Manifest (Cargo.toml)

The `Cargo.toml` file is your project's manifest, which describes your project & its dependencies. Here's how an example `Cargo.toml` file would look like:

`Cargo.toml`:

```toml
[package]
name = "rust-text-app"
version = "0.1.0"
authors = ["John Doe <john.doe@example.com>"]
edition = "2024"
```

- `name` defines how your program is called.
- `version` defines the version of your program. It's particularly useful if you want to issue updates to the people who are using your program!
- `authors` is an optional field where you put in the names of the people who wrote the program.
- `edition` selects a set of language and compiler compatibility rules. For a new project, use the current edition (`2024`); older editions remain useful when maintaining existing projects.

If you wish to add more than one author, you should separate each author with a comma and use quotation marks:

```toml
authors = ["John Doe <john.doe@example.com>", "Jane Doe <jane.doe@example.com>"]
```

There are also a couple of additional _tables_ and _keys_ that you should look into, such as `license` or `[[bin]]`. You can read up more about the manifest here: https://doc.rust-lang.org/cargo/reference/manifest.html

## Part 3: Getting started with Rust 💫

Hurray! Now that the bureaucracy is out of the way, we can finally get to the fun part: Writing code!

For starters, let's start with something simple to get cozy by writing a ["Hello, World!"](https://en.wikipedia.org/wiki/%22Hello,_World!%22_program) program.

If you're familiar with the essentials of programming and Rust, feel free to skip this section.

- Open the `src/main.rs` file. You'll see the following (or something similar):

```rust
fn main() {
  println!("Hello, World!");
}
```

Let's have a quick rundown as to what's going on here:

- `fn main()` defines a new "function" called **_main()_**.

This is quite an important function! When programs are executed, they generally do whatever the main() tells them to do.

- `println!` is a macro that prints a line of text on the screen. Notice the exclamation mark.

It's called "print" because running a program didn't always involve screens— Instead, actual printers were involved!

- _Semicolons_ mean the instruction ends there. They are there to give a sense of order and coherence to our code.

In order to understand the importance of semicolons, I'll have the computer print two different lines in one function:

`src/main.rs`:

```rust
fn main() {
  println!("Hello, World");
  println!("It's a wonderful day outside!");
}
```

Each semicolon ends a statement. Save the file and run `cargo run`. You should see your two messages on separate lines.

## Part 4: Writing the game ✍

Alright, our goal is to write a program that will essentially narrate a story to the player, by giving them specific prompts. The player will be able to affect the course of the story with their decisions that they will enter into the program.

Let's get started!

### Part 4.1: Output some text

Replace the contents of `src/main.rs` with this question.

```rust
fn main() {
  println!("Hello brave explorer! Want to embark on an adventure?");
}
```

Run `cargo run` again. The game asks a question, but it exits before you can answer!

### Part 4.2: User input

We'll write a function to read the answer. Anything starting with Y or y counts as yes, even "Yellow". Anything else counts as no.

Add this block **above** `fn main()` in `src/main.rs`.

```rust
use std::io;

fn prompt() -> bool {
  let mut input = String::new();
  io::stdin().read_line(&mut input).unwrap();

  return input.to_ascii_lowercase().starts_with("y");
}
```

Now, I know that this is a lot to take in, but don't fret! Let's just go through what's happening here once more, line-by-line:

- `use std::io;`

  Importing libraries allows us to use code either installed by cargo, or bundled with Rust (standard library). By importing `std::io` (where `std` means standard library aka included with Rust), we gain access to more functions that allow us to perform "input/output" operations (like `println!()`, but more advanced!).

- `fn prompt() -> bool {`

  `prompt` returns a boolean. A `bool` has two possible values, `true` and `false`.

- `let mut input = String::new();`

  We start with an empty string. The `mut` keyword lets us change it when the player types an answer.

- `io::stdin().read_line(&mut input).unwrap();`

  `read_line` waits for the player to press Enter. The `&mut input` argument lets it write directly into our string. `unwrap()` stops the program if reading the line fails.

- `return input.to_ascii_lowercase().starts_with("y");`

  And finally, we check if an all-lowercase counterpart of the input's value starts with `y`. If it does, it means the input was yes (or similar), and returns `true`. If it doesn't, it's safe to assume that the player replied negatively. Therefore, we return the value `false`.

### Part 4.3: Checking the answer!

Add this line inside `main`, just after the `println!` that asks the question.

```rust
let answer = prompt();
```

You now have an (immutable) variable called `answer`, whose type is a boolean (either `true` or `false`). We can now check the player's answer and take a different course of action accordingly:

Let's evaluate the answer that the player gave us!

```rust
// If the player's answer was yes, print a message
if answer {
  println!("Yay! Your aspirations will give you some very good karma later in your life.");
// else, if the answer is no (or anything else!)
// print a different, less friendly message
} else {
  println!("Boo, you're such a buzzkill!");
}
```

Try `cargo run` twice, answering yes and then no. Check that you see a different response each time.

### Part 4.4: Rust modules

Wow... that's a lot of lines written already. If we were to add even 1 more prompt, this would get messy very fast! Since we're about to write a lot of different prompts that will all appear depending on the choices that the player makes anyway, it may be worth to split our game across different files, instead of just putting everything in `src/main.rs`!

So, let's create a new file in the `src/` folder called `prompts.rs`! Our directory's structure should now look like this:

```
Cargo.toml
src
 ├── main.rs
 └── prompts.rs
```

Move the code from `src/main.rs` into `src/prompts.rs`. Rename `fn main()` to `pub fn intro()`. The new file should look like this.

`src/prompts.rs`

```rust
use std::io;

fn prompt() -> bool {
  let mut input = String::new();
  io::stdin().read_line(&mut input).unwrap();

  return input.to_ascii_lowercase().starts_with("y");
}

pub fn intro() {
  println!("Hello brave explorer! Want to embark on an adventure?");
  let answer = prompt();
  // If the player's answer was yes, print a message
  if answer {
    println!("Yay! Your aspirations will give you some very good karma later in your life.");
  // else, if the answer is no (or anything else!)
  // print a different, less friendly message
  } else {
    println!("Boo, you're such a buzzkill!");
  }
}

```

You'll notice that the code is similar, but it does have some minor changes:

- The `mod prompts;` declaration belongs in `main.rs`; it does not go in `prompts.rs`.
- `intro` is our name for the opening scene. The program still starts in `main`.
- We also added the `pub` modifier to `intro`, which allows `main.rs` to call it through `prompts::intro()`.

Now put these lines in the empty `src/main.rs`. The declaration `mod prompts;` tells Rust where to find the module.

`src/main.rs`:

```rust
mod prompts;

fn main() {
  prompts::intro();
}
```

Run `cargo run` once more. You should still get the same two possible responses.

### Part 4.5: Writing a full game

Leave `src/main.rs` as it is and replace `src/prompts.rs` with the longer story below.

`src/main.rs`:

```rust
mod prompts;

fn main() {
  prompts::intro();
}
```

`src/prompts.rs`:

```rust
use std::io;

// returns a boolean, accepts text input
fn prompt() -> bool {
  let mut input = String::new();
  io::stdin().read_line(&mut input).unwrap();
  return input.to_ascii_lowercase().starts_with("y");
}

// first prompt
pub fn intro() {
  println!("Someone's calling you, do you answer?");

  // if prompt() returns true, that's enough for rust to carry on!
  // a few other expressions that also amount to true are 2 == 2,
  // 1 > 0, or just the word true.
  if prompt() {
    phone_answered();
  } else {
    println!("You hung up the phone. You didn't find out what was all that about. Maybe you will. One day...");
  }
}

// second prompt
fn phone_answered() {
  println!("You hear the caller say: 'Hey, I know it's been a long time, you down to meet up?'");
  println!("Her voice seems vaguely familiar, and she sounds a bit distressed. Do you accept?");

  if prompt() {
    challenge_accepted();
  }
  else {
    println!("You hung up the phone. You didn't find out what was all that about. Maybe you will. One day...");
    println!("YOU WON! To be continued...");
  }
}

// third prompt
fn challenge_accepted() {
  println!("You meet up with the old friend, and she hands you a bag full of cash.");
  println!("Your friend says: 'Here, don't ask questions, thanks.'");
  println!("Congratulations! You are now rich and have sufficiently covered your material necessities, but does that amount to true happiness? You may have won the game, but you haven't won at life.");
  println!("GAME OVER!");
}
```

What's happening here is fairly straightforward: If the player answers their phone (`phone_answered()`), they proceed. If they don't, they lose. After listening to what the caller has to say, they will lose if they accept the caller's proposition (`challenge_accepted()`), but they will win if they don't.

Not only do we trick the player by making them make the most obvious decisions, and then dropping them this moral nuclear bomb right on their faces, but we also get to set the ground for a sequel, should they decide that being given a lot of cash for free is _too good to be true!_

Run `cargo run` three times. Try N, then Y followed by N, then Y followed by Y. Which path leads to `YOU WON!`? To make the game your own, change one ending into another question.

Congrats! You've just written your first game in Rust. 🎉

![GIF of a movie character saying "Welcome to the club!" inside of a club, from the movie "Scott Pilgrim vs. The World"](https://cdn.hackclub.com/01a2b495-1e79-7809-880f-5721618f1224/welcome)

### Part 5: Ideas! 💡

Here's a bunch of ideas that will help you go a step further:

- Can you make a dice game where the player can roll a dice if they enter the word "roll"?
- Can you include more options in your game for the player to pick from? (**Tip**: Booleans only take two values. Could return another sort of value that will allow you to enter more answers, then evaluate the answer in the prompt itself?)
- Can you make a game where your program comes up with a random number, has the player try to guess it, and congratulates them if they guess correctly? (**Tip:** Instead of a boolean, the function `prompt()` should return a number instead)
- Can you make a luck-based game, where you pick dice sizes and have to roll a higher number than the computer?
- What if you could build entire games **_with graphics_** instead?

Here are a few pointers:

- [The Rust Programming Language - Data Types](https://doc.rust-lang.org/book/ch03-02-data-types.html)
- [The Rust Programming Language - Patterns and Matching](https://doc.rust-lang.org/book/ch19-00-patterns.html)
- [Are we game yet?](https://arewegameyet.rs)

### Part 6: Further Reading 📖

- [The Rust Programming Language - an in-depth guide to Rust. This workshop has been inspired by Chapter 2 of the book](https://doc.rust-lang.org/book)
- [Rust By Example - For those that prefer code examples rather than pages of documentation](https://doc.rust-lang.org/stable/rust-by-example/)
- [Rust's learning resources page - including guides to advanced courses on other topics](https://www.rust-lang.org/learn)
