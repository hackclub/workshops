---
title: Run your first Go program
description: Install Go, create a module, write a Hello World program, and run or build it.
type: guide
authors:
  - { name: "BananaJeans", github: "BananaJeanss" }
source: "https://github.com/hackclub/go-ship/blob/main/public/guides/yourfirstgo.md"
license: MIT
ysws: go-ship
topics: ["Software"]
category: "Learn to code"
order: 2
languages: [Go]
difficulty: beginner
time: "30 minutes"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-cd4b-7e25-816c-9b7230cf848d/go-first-program.png"
---

Let's install Go and run your first program with it.

## Install Go

Go to the [Go download page](https://go.dev/dl/) and download the current installer for your computer. Already have Go? Type `go version` in your terminal to check, and skip to [Creating a module](#creating-a-module).

### Windows

1.  Run the downloaded .msi installer and follow the prompts.

2.  After installation, open Command Prompt and verify the installation:

   ```cmd
   go version
   ```

### Mac

1.  Open the package file you downloaded and follow the prompts to install Go
2.  After installation, open Terminal and verify the installation:

   ```bash
   go version
   ```

### Linux

1. If you already installed Go manually into `/usr/local/go`, follow the official guide to remove that old Go installation before replacing it. Do not remove that path if it contains files from anything else.

2. Extract the downloaded archive to `/usr/local`. Replace the example filename with the exact file you downloaded:

   ```bash
   sudo tar -C /usr/local -xzf goVERSION.linux-amd64.tar.gz
   ```

3. Add `/usr/local/go/bin` to your `PATH`. To keep the setting for future terminal sessions, add this line to your shell's startup file (such as `~/.profile`):

   ```bash
   export PATH="$PATH:/usr/local/go/bin"
   ```

   Open a new terminal or reload the file, for example with `source ~/.profile`.

4.  Verify the installation:

   ```bash
   go version
   ```

Stuck? The [official installation guide](https://go.dev/doc/install) has more details.

## Creating a module

1. Open your terminal and make a new directory for your Go project:

   ```bash
   mkdir my-first-go
   cd my-first-go
   ```

2. Initialize a new Go module (this tracks your dependencies and project information):

   ```bash
   go mod init my-first-go
   ```

## Hello World

1. Create a new file called `main.go` in your project directory

2. Open `main.go` in your code editor and add the following code:

   ```go
   package main

   import "fmt"

   func main() {
       fmt.Println("Hello, World!")
   }
   ```

- The "package" line defines the package name, `main` for the entry point, and anything else for libraries you can import later (e.g. `package mylib`, then `import "my-first-go/mylib"`).
- The "import" line imports the `fmt` package, which contains functions for formatting and printing text.
- The `main` function is the entry point of the program, and `fmt.Println` prints "Hello, World!" to the console.

## Running the program

You have a few options to run your Go program:

1. In the terminal, run:

   ```bash
   go run .
   ```

   This compiles and runs the program in one step, but does not create a permanent executable file.

2. To create an executable file, run:

   ```bash
    go build .
   ```

   This will create an executable file named `my-first-go` (or `my-first-go.exe` on Windows) in your project directory. You can then run it from your terminal:

   ```bash
   ./my-first-go
   ```

   On Windows, type `.\my-first-go.exe` instead.

Congratulations, you've just run your first Go program! You should see "Hello, World!" printed in your terminal.

A few things you could try doing next:

- Run an HTTP server using the `net/http` package
- Create a CLI tool using the `flag` package
- Explore Go's concurrency features with goroutines and channels
- Read the [Go documentation](https://go.dev/doc/) for more examples and tutorials!


---

## Source and license

Adapted from the [Go Ship guide](https://github.com/hackclub/go-ship/blob/main/public/guides/yourfirstgo.md) by [BananaJeanss](https://github.com/BananaJeanss). Reused under its MIT license.

```text
MIT License

Copyright 2026 BananaJeanss

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
