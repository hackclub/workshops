---
title: "Making your first TUI with Bubble Tea"
description: "A todo app in your terminal using Go and Bubble Tea."
type: guide
authors:
  - { name: "readsack", github: "readsack" }
source: "https://github.com/hackclub/tty/blob/main/guides/bubbletea.mdx"
license: MIT
ysws: tty
topics: [Terminal]
category: "Terminal apps"
languages: ["Go"]
difficulty: beginner
time: "1 hour"
imported: true
---

Hello and Welcome!

In this guide, we will be learning how to build TUIs using Go and the powerful Bubble Tea framework, by building a simple TODO application!

TUIs are applications which execute in the terminal, having all sorts of UI elements like inputs, menus, views etc. and perform all kinds of complex functions. Some popular examples of TUIs are [Claude Code](https://claude.com/product/claude-code), [LazyGit](https://github.com/jesseduffield/lazygit) (Git client), [Neovim](https://neovim.io/), and so much [more](https://github.com/rothgar/awesome-tuis)

### Prerequisites
- A working knowledge of programming in The Go Programming Language.
	- If you don't have any idea about Go, check [this](https://go.dev/tour/welcome/1) out,
- An installation of [Go](https://go.dev/) and a code editor of your choice. (I'm using Go 1.27, but newer versions should also work just fine. Also, I like using [VSCode](https://code.visualstudio.com/) as my code editor)
	- To ensure that Go is installed, run `go version` and the output should have `go version go1.xx.x`

### 3... 2... 1... and GO!

Bubble Tea is a Go framework for building beautiful TUIs!
It is primarily based on the functional design paradigms of [The Elm Architecture](https://guide.elm-lang.org/architecture/) for building applications. 

It is very fleshed out, with a variety of libraries to make the developer's job easy.

In this guide, we will be focusing on building a simple TODO application!


## The Elm Architecture

Before we get started, I'll run you through a quick introduction to The Elm Architecture, just so we are on the same page. 

![Elm Architecture Diagram](https://cdn.hackclub.com/01a2b5bd-dc9d-7e03-aec2-fdf8b857a9da/elm-architecture.png)

This basic diagram explains the Elm Architecture as it is. The **App** produces the view that will be displayed. The **Display**, in-turn, sends any updates in the form of messages, back to the **App**, which makes the **App** update the View as required.

It can be broken down into three parts.
- **MODEL**: The current state of the application. 
- **VIEW**: A method to turn the **Model** (the state of the App) into the display, that will be shown
- **UPDATE**: A method to receive the messages from the **View** and update the **Model** as required.

It will be more clear, once we get to actually developing the application.
## The Basics
Now that we're on the same page, let's get started with the TODO application.
We'll now set up the basic Go project.

1. Create a folder named todo-app. Go inside and open the terminal to this folder. 
2. Now run the following commands inside the folder.
![Create the go project named todo-app](https://cdn.hackclub.com/01a2b5bd-dd79-7862-9a9c-578fc6dc9dc7/creation.png)
3. Assuming that these commands gave no errors, now create a file named 'main.go' inside the folder. 
4. Inside the main.go file, write the following code.
```go
package main

import (
	"fmt"
	"os"
	tea "charm.land/bubbletea/v2"
)

func main(){
	
}
```

5. Now, in the terminal, run:
![A terminal with the commands go mod tidy and go run main.go](https://cdn.hackclub.com/01a2b5bd-de29-7523-aa0d-0a32874e9058/imports.png)
If you followed everything correctly, there should be no errors!

## Part 1: The Structure
Now, We'll get started with the MODEL. 

The MODEL contains the 'state' of the application. The state consists of all pieces of data which are dynamic or user-dependent.

For our todo application, that would be the to-do's themselves! So let's get on with it.

```go
package main

type task struct {
	title string
	marked bool
}
type model struct {
	tasks []task
	cursor int
}

func main(){
}
```

Here, I've defined two structs. The `task` struct represents one TODO. And the `model` struct is our main MODEL. It has a list of tasks and it also has a cursor. The cursor represents the currently selected line.

Moving on,
```go
...
type model struct {
	tasks []task
	cursor int
}

func initalModel() model {
	return model{
		tasks: []task{
			{
				title: "Task 1",
				marked: false,
			},
			{
				title: "Task 2",
				marked: false,
			},
			{
				title: "Task 3",
				marked: false,
			},
		},
		cursor: 0,
	}
}

func (m model) Init() tea.Cmd {
	return nil
}

func (m model) Update(msg tea.Msg) (tea.Model, tea.Cmd) {
	return m, nil
}

func (m model) View() tea.View {
	return tea.NewView("TODO")
}
func main(){
}
```

Now, that is a lot to take in, so let's break it down
- The `initialModel` method returns a model instance with some initial, dummy values.
- The `Init` function is for any initial commands. However we have none at the moment, so let's just return nil.
- The `Update` function is the same as the one we defined above. It receives a messages from the VIEW, via the `msg tea.Msg` parameter.
- The `View` function is the same as the one we defined above. It returns a `tea.View` instance, which is then rendered onto the terminal. Currently, we're just showing the text 'TODO'

## Part 2: A View!

We'll now define the `Update` & `View` methods one by one, going forward. 
```go
func (m model) Update(msg tea.Msg) (tea.Model, tea.Cmd) {
	switch msg := msg.(type) {
	case tea.KeyPressMsg:
		switch msg.String() {
		case "ctrl+c":
			return m, tea.Quit
		}
	}
	return m, nil;
}
```

Here, we're running a switch-case on the msg parameter, and checking if it's a Key Press. And then we're comparing the msg into a string, and then checking if it's 'ctrl+c'. If it is, we return the `tea.Quit` in place of the command and that exits the application.

So now, pressing "Ctrl + C" exits the application. Moving on,

```go
func (m model) View() tea.View {
	s := ""
	for i, task := range m.tasks {
		c := " "
		if m.cursor == i+1 {
			c = ">"
		}
		mark := "[ ]"
		if task.marked {
			mark = "[x]"
		}
		s += fmt.Sprintf("\n%s %d. %s %s", c, i+1, mark, task.title)
	}
	return tea.NewView("TODO" + s + "\n Press CTRL+C to EXIT")
}
```

Here, we've modified the `View` method. We're printing each task on a new line. It shows a filled box, if the task is marked, and an empty box, if the task isn't marked. We've also added an indicator for the selected line (cursor), though it does nothing for now.

Now, the just a little main method.
```go
func main() {
	p := tea.NewProgram(initalModel())
	if _, err := p.Run(); err != nil {
		fmt.Printf("There has been an err:\n%s", err)
		os.Exit(1)
	}
}
```
This just asks Bubble Tea to run the program, using the `initialMethod()` function we defined earlier, as our starting state. 

You can run your application now. If you did everything correctly, you should see the following terminal output:
![The to-do app in the terminal with three open tasks](https://cdn.hackclub.com/01a2b5bd-df19-77c3-a265-ffe65d907e9a/01-view.png)

## Part 3: The Updates!
Now, let's move on, and do something with our keys! I mean, let's add some keyboard commands. It's as simple as adding more switch-cases to the Update method. Here we go:
```go
func (m model) Update(msg tea.Msg) (tea.Model, tea.Cmd) {
	var cmd tea.Cmd
	switch msg := msg.(type) {
	case tea.KeyPressMsg:
		switch msg.String() {
		case "ctrl+c":
			return m, tea.Quit

		case "up":
			if m.cursor > 0 {
				m.cursor--
			}
		case "down":
			if m.cursor < len(m.tasks) {
				m.cursor++
			}
		case "space":
			if m.cursor > 0 {
				m.tasks[m.cursor-1].marked = !m.tasks[m.cursor-1].marked
			}
		case "d":
			if m.cursor > 0 {
				m.tasks = append(m.tasks[:m.cursor-1], m.tasks[m.cursor:]...)
				m.cursor--
			}
		}

	}
	return m, cmd
}
```

Now, we've added some commands. If you press the up and down arrow keys on your keyboard, you can actually see a little cursor appear in front of the tasks, which we implemented in the previous step!  

![The to-do app with the cursor on task 2, which is ticked](https://cdn.hackclub.com/01a2b5bd-dfb7-7a14-b07c-b324d8b77a31/02-updates.png)
If you press the spacebar on any task, you can see that it'll be marked/unmarked. And when you press 'd' on any task, you can delete that task from the list! 

Moving on, let's add the input box.

## Part 4: The Input
[Bubbles](https://github.com/charmbracelet/bubbles) is a collection of many components like text inputs, spinners, progress bars, etc., all built for the Bubble Tea framework.

In this guide, we'll be using the text input from Bubbles in our application.

Start off by importing it!

```go
import (
	"fmt"
	"os"
	"charm.land/bubbles/v2/textinput"
	tea "charm.land/bubbletea/v2"
)
```

Don't forget to run `$ go mod tidy` after you've added the import.

Now, let's make use of it. First, let's include it in the Model. Modify your `model` struct and `initialModel()` method as follows
```go
...
type model struct {
	textInput textinput.Model
	tasks     []task
	cursor    int
}
func initalModel() model {
	ti := textinput.New()
	ti.Placeholder = "Enter The Task"
	ti.SetVirtualCursor(false)
	ti.Focus()

	return model{
		textInput: ti,
		tasks: []task{
			{
				title:  "Task 1",
				marked: false,
			},
			{
				title:  "Task 2",
				marked: false,
			},
			{
				title:  "Task 3",
				marked: false,
			},
		},
		cursor: 0,
	}
}
...
```

Now, let's make it so that the text input can gain/lose focus! To do that, we'll have to modify the Update method. Add this small bit of code at the end of your Update method!
```go
func (m model) Update(msg tea.Msg) (tea.Model, tea.Cmd) {   
    (...rest of the code) 
    if m.cursor == 0 {
            m.textInput.Focus()
        } else {
            m.textInput.Blur()
        }
    m.textInput, cmd = m.textInput.Update(msg)
    return m, cmd
}
```
However, if you run your app now, you won't see anything. This is because we haven't actually added the inputbox to the View.   
We aren't actually rendering it right now. Let's fix that by modifying the View method!

```go
func (m model) View() tea.View {
	s := ""
	for i, task := range m.tasks {
		c := " "
		if m.cursor == i+1 {
			c = ">"
		}
		mark := "[ ]"
		if task.marked {
			mark = "[x]"
		}
		s += fmt.Sprintf("\n%s %d. %s %s", c, i+1, mark, task.title)
	}
	return tea.NewView("TODO\n" + m.textInput.View() + s + "\n Press CTRL+C to EXIT")
}
```
Run your app and try it now! You'll be able to see a text input appear at the very top, which you can enter, leave and type in!
![The to-do app with the text field Enter The Task above the tasks](https://cdn.hackclub.com/01a2b5bd-e06c-7023-bbf3-700d2eae795d/03-final.png)
But right now, the text input doesn't do very much. It just sits there.
So let's change that, by making it so that pressing enter will add a new TODO. 

To achieve that, we'll have to modify the Update method. Add a new switch-case to the Update method!

```go
...
case "enter":
	if m.cursor == 0 {
	    m.tasks = append(m.tasks, task{m.textInput.Value(), false})
		m.textInput.SetValue("")
	}
...		
```

If you go ahead and run your app now, you will see that now you can add new tasks to the list, by typing in the text input and hitting Enter.

## Part 5: Conclusion
We've now reached the end of this guide! Congrats on making it to the end. You're now left with a very simple TODO application made in Go + Bubble Tea.

There are a lot of ways to proceed from here, I'll name a few:
- Make your app really POP using the [LipGloss](https://github.com/charmbracelet/lipgloss), the styling toolkit for Bubble Tea
- Instead of the tasks disappearing after you quit the app, store the tasks in the local system!
- Explore [Bubbles](https://github.com/charmbracelet/bubbles) for more components, and [Harmonica](https://github.com/charmbracelet/harmonica) for adding animations to your app! Experiment with these to make your app really feel alive.
- Check out more [examples](https://github.com/charmbracelet/bubbletea/tree/main/examples) in the Bubble Tea repo! Also, here are the Bubble Tea [docs](https://pkg.go.dev/charm.land/bubbletea/v2)
