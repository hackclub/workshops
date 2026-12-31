---
title: "Rust: Build a Desktop App with egui"
description: "Make a to-do list desktop app in Rust and publish it with GitHub Releases."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://rust.resolution.hackclub.com/guides/egui-app"
ysws: resolution
topics: [Software]
languages: ["Rust"]
difficulty: intermediate
time: "3 hours"
finish: false
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-dfc4-7aab-9acf-e89c7a0f69ce/rust-egui-desktop-app.png"
---

Make a desktop app with egui, then ship it on GitHub Releases using a workflow.

---

If you are new to Rust, start with [Your First Command Line Tool](/guides/rust-getting-started/).

You'll be making a **desktop GUI application** using [egui](https://www.egui.rs) and publishing it via GitHub Releases. We'll walk through building a to-do list app together to teach you the fundamentals, and then you'll go off and build something of your own.

Unlike the first guide, this one is a checklist rather than a step-by-step tutorial. You'll need to read docs, explore examples and figure things out yourself. That's the point!

![Image of Rerun](https://cdn.hackclub.com/01a2b495-1e41-769f-abae-7ed71d15cfe2/a1ddf3058341e134_image.png)

## What is egui?

Before we start writing code, let's talk about what egui actually is.

You might be used to *retained mode* UI frameworks. In React, for example, you describe your UI once and then update it by changing state. The framework keeps track of the UI tree and works out what to re-render for you.

egui works completely differently. It uses an *immediate mode* paradigm, which means you **redraw the entire UI every single frame**. That means no virtual DOM or diffing behind the scenes! Every single frame, your code runs top to bottom and says "put a button here, put a label there". If the button was clicked, you find out right then and there. It's similar to how games work!

This sounds mad, but it's actually quite nice to work with. Your UI code ends up being very straightforward: it's just a function that draws widgets and responds to interactions, which means you don't need to worry about things like callbacks!

Here's the mental model:

```
loop {
    // This runs ~60 times per second
    draw_heading("My App");
    if draw_button("Click me").was_clicked() {
        do_something();
    }
}
```

That's basically it. egui handles the actual rendering, input and windowing for you. If you're still a bit confused, egui's ["Why immediate mode?"](https://github.com/emilk/egui?tab=readme-ov-file#why-immediate-mode) documentation explains it well.

**eframe** is the framework that wraps egui and handles creating a native window for you. You'll be adding eframe as a dependency, and it re-exports egui so you don't need to add egui separately.

## Building a to-do list app

Let's build a to-do list app together. It won't be anything fancy, and you *will* need to **make a new app** at the end rather than just modifying the finished product like in the first guide, but it'll teach you how eframe apps are structured, how widgets work and how to manage state. After this, you'll take what you've learnt and build your own project.

### 1. Setting up the project

Create a new project and add eframe:

```bash
cargo new todo_app
cd todo_app
cargo add eframe
```

`cargo add` is a handy command that adds a dependency to your `Cargo.toml` and fetches the latest version for you. If you open `Cargo.toml`, you'll see it's added something like this:

```toml
[dependencies]
eframe = "0.38.1"
```

Your version number might be slightly different. This guide was written for 0.38. If you have a much newer one and something doesn't compile, run `cargo add eframe@0.38` to get the version used here.

### 2. The bare minimum eframe app

Before we build the to-do list, let's get the absolute simplest eframe app running. Replace everything in `src/main.rs` with:

```rust
use eframe::egui;

struct TodoApp {}

impl TodoApp {
    fn new(_cc: &eframe::CreationContext<'_>) -> Self {
        Self {}
    }
}

impl eframe::App for TodoApp {
    fn ui(&mut self, ui: &mut egui::Ui, _frame: &mut eframe::Frame) {
        egui::CentralPanel::default().show(ui, |ui| {
            ui.heading("My To-Do List");
        });
    }
}

fn main() -> eframe::Result {
    let native_options = eframe::NativeOptions::default();
    eframe::run_native(
        "To-Do List",
        native_options,
        Box::new(|cc| Ok(Box::new(TodoApp::new(cc)))),
    )
}
```

Run it with `cargo run`. You should see a window pop up with "My To-Do List" as a heading. Brilliant! Let's break this down.

#### The app struct

```rust
struct TodoApp {}

impl TodoApp {
    fn new(_cc: &eframe::CreationContext<'_>) -> Self {
        Self {}
    }
}
```

Every eframe app needs a struct that holds your app's state. Right now ours is empty, but we'll add fields to it shortly. The `new` function takes a `CreationContext` (which you can use to customise fonts, visuals and so on) but we don't need it yet, so the parameter name is prefixed with `_` to tell Rust we're intentionally not using it.

#### The `App` trait

```rust
impl eframe::App for TodoApp {
    fn ui(&mut self, ui: &mut egui::Ui, _frame: &mut eframe::Frame) {
        egui::CentralPanel::default().show(ui, |ui| {
            ui.heading("My To-Do List");
        });
    }
}
```

The `eframe::App` trait has one required method: `ui`. This is where all your UI code goes. Remember the immediate mode model? This function is called **every frame**. Each time it runs, you draw your entire UI from scratch.

A *trait* in Rust is a bit like an interface in other languages. By implementing `eframe::App` for our struct, we're telling eframe "here's how to draw my app". If you want to learn a bit more about traits, check out the [Rust book](https://doc.rust-lang.org/book/ch10-02-traits.html) or this snazzy [explainer](https://rust.resolution.hackclub.com/reference/lazy-generics-and-raii) (which I would highly recommend reading! It'll make your life a lot easier)

Inside `ui`, we use `egui::CentralPanel` to create a panel that fills the whole window. The `.show()` method takes a closure (an inline function) that receives a `ui` handle. You use this `ui` handle to add widgets. Older tutorials call this method `update` and give it a `ctx` instead of a `ui`, because it got a new name in newer versions of eframe.

*"What's a closure?"* It's the `|ui| { ... }` bit. Think of it as an anonymous function. The `|ui|` part is the parameter list (like `(ui)` in a regular function), and the `{ ... }` is the body. Closures are used heavily in egui because each container widget (panels, layouts, scroll areas) needs to know what to draw inside it.

#### The main function

```rust
fn main() -> eframe::Result {
    let native_options = eframe::NativeOptions::default();
    eframe::run_native(
        "To-Do List",
        native_options,
        Box::new(|cc| Ok(Box::new(TodoApp::new(cc)))),
    )
}
```

`eframe::run_native` is what actually opens the window and starts the event loop. It takes three arguments:

1. **The app name** (`"To-Do List"`) - this sets the window title and is used for persistence
2. **Native options** - window configuration like size, position and so on. We're using the defaults for now
3. **An app creator** - a closure that creates your app. The `Box::new(...)` stuff is boilerplate you'll see in every eframe app. Don't worry too much about what `Box` is for now; we'll cover it in a future week

Notice that `main` returns `eframe::Result`. This is because `run_native` can fail (e.g. if it can't create a window), and returning the result lets Rust handle that for us.

### 3. Adding state

A to-do list needs to keep track of, well, to-dos. Let's define what a to-do item looks like and add some state to our app. Update the top of your file:

```rust
use eframe::egui;

struct Todo {
    text: String,
    done: bool,
}

struct TodoApp {
    todos: Vec<Todo>,
    new_todo_text: String,
}

impl TodoApp {
    fn new(_cc: &eframe::CreationContext<'_>) -> Self {
        Self {
            todos: Vec::new(),
            new_todo_text: String::new(),
        }
    }
}
```

We've added two structs:

- `Todo` holds a single to-do item with its text and whether it's been completed
- `TodoApp` now has a `Vec<Todo>` (a list of to-dos) and a `String` to hold what the user is currently typing into the input field

`Vec::new()` creates an empty vector and `String::new()` creates an empty string. These are the initial values when the app launches.

### 4. Building the UI

Now for the fun part. Let's change the `ui` method to draw our actual to-do list interface. Replace the entire `impl eframe::App for TodoApp` block:

```rust
impl eframe::App for TodoApp {
    fn ui(&mut self, ui: &mut egui::Ui, _frame: &mut eframe::Frame) {
        egui::CentralPanel::default().show(ui, |ui| {
            // Let's add a heading for our app!
            ui.heading("My To-Do List");

            ui.add_space(10.0);

            // Input area for adding new to-dos.
            // We use a horizontal layout to keep the input and button together.
            // Otherwise, the button would be on a separate line, which looks weird!
            ui.horizontal(|ui| {
                // The text input field for the new to-do. It's a single-line input.
                let text_input = ui.text_edit_singleline(&mut self.new_todo_text);

                // The "Add" button. It adds the new to-do to the list when clicked or Enter is pressed.
                // We also check that the input is not empty before adding - no point adding an empty to-do!
                if (ui.button("Add").clicked()
                    || (text_input.lost_focus()
                        && ui.input(|i| i.key_pressed(egui::Key::Enter))))
                    && !self.new_todo_text.is_empty()
                {
                    // Okay, so let's add the new to-do to the list.
                    self.todos.push(Todo {
                        text: self.new_todo_text.clone(),
                        done: false,
                    });
                    // And clear the input field for the next to-do.
                    self.new_todo_text.clear();
                    // And add focus back to the input field so the user can add something else!
                    text_input.request_focus();
                }
            });

            // Let's add some space and a separator before the stats.
            ui.add_space(10.0);
            ui.separator();
            ui.add_space(5.0);

            // Now, we're going to add a label with the number of completed todos.
            // Because egui is an Immediate Mode GUI, this label will automatically update whenever the todos change.
            let total = self.todos.len();
            let done_count = self.todos.iter().filter(|t| t.done).count();
            ui.label(format!("{done_count} of {total} tasks completed"));

            ui.add_space(5.0);

            // Let's show a list of todos!
            let mut to_remove: Option<usize> = None;

            for (i, todo) in self.todos.iter_mut().enumerate() {
                ui.horizontal(|ui| {
                    // A checkbox to mark the todo as done.
                    // We use a &mut (mutable reference) so that the checkbox can update the todo in place.
                    ui.checkbox(&mut todo.done, "");

                    if todo.done {
                        ui.label(
                            egui::RichText::new(&todo.text).strikethrough(),
                        );
                    } else {
                        ui.label(&todo.text);
                    }

                    if ui.button("X").clicked() {
                        to_remove = Some(i);
                    }
                });
            }

            // Remove the item outside the loop to avoid borrow issues.
            if let Some(index) = to_remove {
                self.todos.remove(index);
            }

            // And finally, a "clear completed" button.
            // Let's check if we have any completed todos in the first place!
            // The `any` method returns `true` if the closure returns `true` for _any_ element in the iterator.
            if self.todos.iter().any(|t| t.done) {
                // Let's add some space before the button.
                ui.add_space(10.0);
                if ui.button("Clear completed").clicked() {
                    // Here, we're modifying the todos vector to only retain the todos that are `!t.done` (i.e., not done).
                    // The rest get removed!
                    self.todos.retain(|t| !t.done);
                }
            }
        });
    }
}
```

That's a lot of new code! Let's go through it section by section.

#### The input area

```rust
ui.horizontal(|ui| {
    let text_input = ui.text_edit_singleline(&mut self.new_todo_text);

    if (ui.button("Add").clicked()
        || (text_input.lost_focus()
            && ui.input(|i| i.key_pressed(egui::Key::Enter))))
        && !self.new_todo_text.is_empty()
    {
        self.todos.push(Todo {
            text: self.new_todo_text.clone(),
            done: false,
        });
        self.new_todo_text.clear();
        text_input.request_focus();
    }
});
```

`ui.horizontal()` lays out its children in a row rather than stacked vertically (which is the default). Inside, we have:

- `ui.text_edit_singleline(&mut self.new_todo_text)` draws a text input field. The `&mut` means we're giving egui a *mutable reference* to our string so it can update it as the user types. The function returns a `Response` that we store in `text_input` so we can check whether the user pressed Enter.
- `ui.button("Add").clicked()` draws a button and returns `true` on the frame it was clicked. This is the immediate mode magic: drawing the button and checking for clicks happen in the same expression.
- We also check if the user pressed Enter whilst the text input was focused. `text_input.lost_focus()` is `true` when the input *just* lost focus (which happens when you press Enter), and `ui.input(|i| i.key_pressed(egui::Key::Enter))` confirms it was specifically the Enter key.
- `.clone()` makes a copy of the string. We need this because we want to move the text into the new `Todo` whilst keeping `new_todo_text` around to clear it. If you've done the first guide, you might remember that Rust is strict about ownership; `.clone()` is how you say "make a copy rather than moving the original".
- `.clear()` empties the input field, and `.request_focus()` puts the cursor back in the text box so the user can immediately type another item.

#### The stats line

```rust
let total = self.todos.len();
let done_count = self.todos.iter().filter(|t| t.done).count();
ui.label(format!("{done_count} of {total} tasks completed"));
```

Nothing too wild here. `.len()` gives us the number of items in the vector. `.filter(|t| t.done)` keeps only the items where `done` is `true`, and `.count()` counts them up. `ui.label()` draws some non-interactive text.

#### The to-do list

```rust
let mut to_remove: Option<usize> = None;

for (i, todo) in self.todos.iter_mut().enumerate() {
    ui.horizontal(|ui| {
        ui.checkbox(&mut todo.done, "");

        if todo.done {
            ui.label(
                egui::RichText::new(&todo.text).strikethrough(),
            );
        } else {
            ui.label(&todo.text);
        }

        if ui.button("X").clicked() {
            to_remove = Some(i);
        }
    });
}

if let Some(index) = to_remove {
    self.todos.remove(index);
}
```

We use `.iter_mut()` here instead of `.iter()` because we need to *modify* each to-do's `done` field when the checkbox is toggled. `.enumerate()` gives us both the index and the item, just like we used in the HN CLI last week.

For each to-do, we draw a row with:

- A **checkbox** bound to `todo.done`. When the user clicks it, egui flips the boolean for us automatically because we passed `&mut todo.done`.
- A **label** showing the text. If the to-do is done, we use `egui::RichText` to add a strikethrough effect. `RichText` lets you style text with things like bold, italics, colour and size.
- An **"X" button** to delete the item.

The deletion pattern is worth understanding. We can't remove an item from `self.todos` whilst we're iterating over it (Rust won't let you, and for good reason). So instead, we note *which* index to remove using `Option<usize>`, and do the actual removal after the loop finishes.

`if let Some(index) = to_remove` is a pattern match. It says "if `to_remove` is `Some(value)`, extract the value into `index` and run this block". If it's `None` (meaning nothing was deleted), the block is skipped.

#### The "clear completed" button

```rust
if self.todos.iter().any(|t| t.done) {
    ui.add_space(10.0);
    if ui.button("Clear completed").clicked() {
        self.todos.retain(|t| !t.done);
    }
}
```

This button only appears when there are completed items. `.any()` returns `true` if at least one item matches the condition. `.retain()` is the opposite of `.filter()` for vectors: it keeps only the items where the closure returns `true`, removing the rest *in place*.

### 5. Running it

Run `cargo run` and you should have a working to-do list. Try it out:

- Type some tasks and press Enter or click "Add"
- Tick the checkboxes to mark tasks as done (they'll get a strikethrough)
- Click "X" to delete individual items
- Click "Clear completed" to remove all finished tasks

### The full code

Here's the complete `src/main.rs` for reference (excluding comments):

```rust
use eframe::egui;

struct Todo {
    text: String,
    done: bool,
}

struct TodoApp {
    todos: Vec<Todo>,
    new_todo_text: String,
}

impl TodoApp {
    fn new(_cc: &eframe::CreationContext<'_>) -> Self {
        Self {
            todos: Vec::new(),
            new_todo_text: String::new(),
        }
    }
}

impl eframe::App for TodoApp {
    fn ui(&mut self, ui: &mut egui::Ui, _frame: &mut eframe::Frame) {
        egui::CentralPanel::default().show(ui, |ui| {
            ui.heading("My To-Do List");

            ui.add_space(10.0);

            ui.horizontal(|ui| {
                let text_input = ui.text_edit_singleline(&mut self.new_todo_text);

                if (ui.button("Add").clicked()
                    || (text_input.lost_focus()
                        && ui.input(|i| i.key_pressed(egui::Key::Enter))))
                    && !self.new_todo_text.is_empty()
                {
                    self.todos.push(Todo {
                        text: self.new_todo_text.clone(),
                        done: false,
                    });
                    self.new_todo_text.clear();
                    text_input.request_focus();
                }
            });

            ui.add_space(10.0);
            ui.separator();
            ui.add_space(5.0);

            let total = self.todos.len();
            let done_count = self.todos.iter().filter(|t| t.done).count();
            ui.label(format!("{done_count} of {total} tasks completed"));

            ui.add_space(5.0);

            let mut to_remove: Option<usize> = None;

            for (i, todo) in self.todos.iter_mut().enumerate() {
                ui.horizontal(|ui| {
                    ui.checkbox(&mut todo.done, "");

                    if todo.done {
                        ui.label(
                            egui::RichText::new(&todo.text).strikethrough(),
                        );
                    } else {
                        ui.label(&todo.text);
                    }

                    if ui.button("X").clicked() {
                        to_remove = Some(i);
                    }
                });
            }

            if let Some(index) = to_remove {
                self.todos.remove(index);
            }

            if self.todos.iter().any(|t| t.done) {
                ui.add_space(10.0);
                if ui.button("Clear completed").clicked() {
                    self.todos.retain(|t| !t.done);
                }
            }
        });
    }
}

fn main() -> eframe::Result {
    let native_options = eframe::NativeOptions::default();
    eframe::run_native(
        "To-Do List",
        native_options,
        Box::new(|cc| Ok(Box::new(TodoApp::new(cc)))),
    )
}
```

## What you learnt

Let's recap what was covered:

- **Immediate mode UI**: your `ui` function runs every frame and draws the entire UI from scratch. No retained widget tree, no callbacks.
- **The eframe app structure**: a struct for state, `impl eframe::App` with a `ui` method, and `eframe::run_native` to launch it.
- **egui widgets**: `heading`, `label`, `button`, `text_edit_singleline`, `checkbox` and `RichText` for styled text.
- **Layouts**: `ui.horizontal()` to lay out widgets in a row, `ui.add_space()` for spacing and `ui.separator()` for visual dividers.
- **Mutable references in UI**: passing `&mut` to widgets like `text_edit_singleline` and `checkbox` so egui can read and write your state directly.
- **The `.clicked()` pattern**: drawing a widget and checking for interaction in one expression.
- **Iterator methods**: `.filter()`, `.count()`, `.any()` and `.retain()` for working with collections.

## Publish on GitHub Releases

Now let other people download your app. GitHub can build it for Windows, macOS and Linux for you, each time you publish a new version. You describe that in a **workflow**, a file that tells GitHub what to run.

### 1. Put your code on GitHub

Create an empty repository on GitHub, then push your project to it:

```bash
git add .
git commit -m "My to-do app"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/todo_app.git
git push -u origin main
```

### 2. Add the workflow

Make the folders `.github/workflows` in your project, and in there a file called `release.yml`:

```yaml title=".github/workflows/release.yml"
name: Release

on:
  push:
    tags: ["v*"]

permissions:
  contents: write

env:
  GH_TOKEN: ${{ github.token }}
  GH_REPO: ${{ github.repository }}

jobs:
  create:
    runs-on: ubuntu-latest
    steps:
      - name: Create the release
        run: gh release create "$GITHUB_REF_NAME" --title "$GITHUB_REF_NAME" --generate-notes

  build:
    needs: create
    strategy:
      matrix:
        include:
          - os: windows-latest
            built: todo_app.exe
            download: todo-app-windows.exe
          - os: macos-latest
            built: todo_app
            download: todo-app-macos
          - os: ubuntu-latest
            built: todo_app
            download: todo-app-linux
    runs-on: ${{ matrix.os }}
    defaults:
      run:
        shell: bash
    steps:
      - uses: actions/checkout@v4
      - name: Build the app
        run: cargo build --release
      - name: Add the app to the release
        run: |
          cp "target/release/${{ matrix.built }}" "${{ matrix.download }}"
          gh release upload "$GITHUB_REF_NAME" "${{ matrix.download }}"
```

If your project isn't called `todo_app`, change the three `built` lines to your project's name.

This is what it does:

- **`on: push: tags`** starts the workflow when you push a tag that begins with `v`, like `v0.1.0`.
- **`permissions`** lets the workflow write to your repository, because it has to create a release.
- **`create`** makes an empty release first.
- **`build`** then runs three times, once on each system, and adds the finished app to the release.

### 3. Publish a version

Push the workflow, then make a tag and push that too:

```bash
git add .github
git commit -m "Build releases"
git push
git tag v0.1.0
git push origin v0.1.0
```

Open the **Actions** tab of your repository to watch it work. When all jobs have a green tick, your app is under **Releases** on the front page of your repository.

- [ ] The release has three files, one for each system.
- [ ] You can download the one for your system and start it. On macOS and Linux, run `chmod +x` on the file first.

Windows and macOS will warn people that they don't know who made the app. That's normal for an app that isn't signed. If a job has a red cross, click it to see the message, fix the problem and publish `v0.1.1`.

Another cool resource is [hello-egui](https://github.com/lucasmerlin/hello_egui), a list of crates for things like animations, icons, forms, routing, webviews and more!

## Bonus challenges

If you finish early and want to stretch:

- Add a menu bar with `egui::Panel::top`
- Persist your app's state between sessions using `eframe::Storage` or by saving to a file with `serde_json`
- Add keyboard shortcuts
- Style your app with custom fonts or a different `egui::Visuals` theme (dark mode, custom colours, etc.)
