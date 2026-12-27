---
title: "Set up a place to code"
description: "Pick the language your workshop uses and get from nothing to a running file, in the browser or on your own computer."
type: guide
authors:
  - { name: "Hack Club" }
topics: ["Tools", "Web"]
category: "Software"
languages: ["HTML", "JavaScript", "Python", "C#", "Java", "Rust"]
difficulty: beginner
time: "15 minutes"
---

Every workshop starts with the same question: where do I type this? Find your language below, follow its few steps, and go back to the workshop with a file that runs.

You only need one section. Everything here is free.

| The workshop makes | Go to |
| --- | --- |
| A web page or a browser game | [A web page](#a-web-page) |
| A server, a bot or a command-line tool in JavaScript | [Node.js](#nodejs) |
| Anything in Python, turtle drawings included | [Python](#python) |
| A C# program | [C#](#c) |
| A Java program | [Java](#java) |
| A Rust program | [Rust](#rust) |

## A web page

You need three files that know about each other: `index.html` for what's on the page, `style.css` for how it looks and `script.js` for what it does.

### In your browser

1. Open a [blank web page on StackBlitz](https://stackblitz.com/fork/web-platform). Your files are on the left, and the page itself is on the right.
2. Delete `page2.html`, and rename `styles.css` to `style.css`. Empty `style.css` and `script.js`.
3. Replace everything in `index.html` with the starter below.
4. Save with <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> on a Mac). The page on the right updates each time you save.

Sign in to StackBlitz if you want to keep your project. To add a picture or a sound, drag it from your computer onto the list of files.

### On your own computer

1. Install [VS Code](https://code.visualstudio.com), make a new folder and open it with **File > Open Folder**.
2. Make three files in it: `index.html`, `style.css` and `script.js`. Paste the starter below into `index.html`.
3. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, then click **Go Live** in the bottom right corner. Your page opens in the browser and reloads each time you save.

### The starter

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My project</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

The `<script>` line stays last in the `<body>`, so the page is there before your code goes looking for it.

**Page not changing?** Save the file, then reload. **Code not running?** Press <kbd>F12</kbd> (<kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>I</kbd> on a Mac) and open **Console**. The mistake is written there in red, with its line number.

### Put your page online

Download your project first if it's on StackBlitz: the cloud with an arrow, above the list of files. Then drop the unzipped folder on [Netlify Drop](https://app.netlify.com/drop), which gives you an address to share. If your code is on GitHub, [GitHub Pages](https://docs.github.com/en/pages/quickstart) does the same from your repository.

## Node.js

Node.js runs JavaScript outside the browser. Servers, bots and command-line tools need it.

### In your browser

Open a [blank Node.js project on StackBlitz](https://stackblitz.com/fork/node). Type commands in the terminal at the bottom. `node index.js` runs your file, and `npm install` followed by a name adds a package. If your code starts a server, its page opens on the right.

### On your own computer

1. Install the LTS version from [nodejs.org](https://nodejs.org).
2. Make a folder, open it in [VS Code](https://code.visualstudio.com) and choose **Terminal > New Terminal**.
3. Run `npm init -y`. It makes `package.json`, the list of packages your project uses.
4. Make `index.js`, write your code in it, and run it with `node index.js`.

Stop a program that keeps running, such as a server, with <kbd>Ctrl</kbd>+<kbd>C</kbd>. Start it again after every change.

### Keep keys secret

Passwords and API keys never go in your code. Put each on its own line in a file called `.env`:

```sh title=".env"
API_KEY=paste-your-key-here
```

Run your program with `node --env-file=.env index.js`, and read the key with `process.env.API_KEY`. If your project is on GitHub, add `.env` to a file called `.gitignore` before your first commit.

## Python

Python comes with its own small editor, IDLE, which is all you need. It can open windows too, so [turtle](https://docs.python.org/3/library/turtle.html) drawings work.

1. Install Python from [python.org](https://www.python.org/downloads/). On Windows, tick **Add python.exe to PATH** on the first screen.
2. Open **IDLE** and choose **File > New File**.
3. Save the empty file as `main.py`, in a new folder of its own.
4. Write your code, save, and press <kbd>F5</kbd> to run it.

If the workshop has more files, save them in the same folder so they can find each other. Never call your own file `turtle.py` or `random.py`: Python would load it in place of the real one.

On Linux, IDLE and turtle can be separate. On Ubuntu and Debian, `sudo apt install idle python3-tk` adds both.

### Add a package

Open a terminal in your project's folder and make a place for its packages:

| Computer | Make it | Turn it on |
| --- | --- | --- |
| Mac and Linux | `python3 -m venv .venv` | `source .venv/bin/activate` |
| Windows | `py -m venv .venv` | `.venv\Scripts\activate` |

Now `python -m pip install requests` adds a package, here `requests`, and `python main.py` runs your code with it. Turn it on again each time you open a new terminal.

## C#

1. Install the [.NET SDK](https://dotnet.microsoft.com/download).
2. Open a terminal and run `dotnet new console -o my-game`, with your own project's name at the end.
3. Open the `my-game` folder in [VS Code](https://code.visualstudio.com). Your code goes in `Program.cs`. Delete what's in it when a workshop gives you a whole file.
4. Run it with `dotnet run`, in a terminal inside that folder.

Older workshops call the file `main.cs`. It's the same file with another name.

## Java

1. Install a [Java JDK](https://adoptium.net).
2. Make a folder, open it in [VS Code](https://code.visualstudio.com) and make a file called `Main.java`.
3. Paste this in, so you can see that it works:

```java title="Main.java"
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello!");
    }
}
```

4. Choose **Terminal > New Terminal** and run `javac *.java`, then `java Main`. The first turns your code into something Java can run, so do both after every change.

## Rust

1. Install Rust with [rustup](https://rustup.rs).
2. Run `cargo new my-project` in a terminal, with your own project's name.
3. Open the `my-project` folder in [VS Code](https://code.visualstudio.com). Your code goes in `src/main.rs`.
4. Run it with `cargo run`.

The first run is slow because Rust builds every package you use. The next ones take a second or two.

## No way to install things?

On a Chromebook or a locked school computer, [GitHub Codespaces](https://github.com/features/codespaces) gives you a whole computer in a browser tab, with a free allowance each month. Python, Node.js, C#, Java and Rust programs that print text all run there. Turtle drawings don't, because there's no screen for the window to open on.
