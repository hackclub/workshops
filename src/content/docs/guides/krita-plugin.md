---
title: "Write a Krita Plugin in Python"
description: "Script Krita with Python, add actions and a window, then package it as a plugin."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://wrangler.hackclub.com/docs/krita/"
topics: ["Software"]
category: "Graphics and art"
languages: ["Python"]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
---

Before we can make a Krita plugin, we have to learn how to make a script in Krita.

Krita scripts are made with the [Python](https://python.org) programming language. I won't be going over the basics of Python in this guide, but there's many resources online to learn from: I especially like this [short and sweet reference sheet](https://learnxinyminutes.com/python).

Navigate to Settings 🡲 Configure Krita 🡲 Python Plugin Manager and enable the Scripter button. Then navigate to Tools 🡲 Scripts 🡲 Scripter to open the Scripter tab: this is a sandbox where you can run, edit, and save scripts. I encourage you to follow along the rest of this guide with the Scripter tab.

Type `print("Hello world!")` into the text editor and hit the run button. In the console below, you'll get an output that says *Hello World!*.

## Intro to scripts

A Krita script is simply a Python file that changes Krita's behavior while it's running. To access Krita's internal workings, we'll use its API, which acts like an interface between Krita and our script. Any instruction we want to execute can be found in the `krita` library's API.

Go ahead and import all of the contents of the `krita` library into your script:

`from krita import *`

Almost all of the content in the `krita` library relies on the current 'instance' of Krita running. To get this instance, call the `Krita.instance()` function:

`print(Krita.instance())`

You'll get output that looks similar to this:

`<PyKrita.krita.Krita object at 0x7f9128e48ff0\>`

What's happening here? `Krita.instance()` returned an object. Because Python is an object-oriented programming language (OOP), almost everything in Python is either an object or class. In our case, our `Krita.instance()` object is a child of the `Krita` class.

There are a couple interesting functions in the `Krita` class: I'll take a look at one of the functions, `Krita.createDocument()`, but I encourage you to explore the [documentation](https://api.kde.org/legacy/krita/html/classKrita.html) and see what other fun things you could print out!

`Krita.createDocument()` has 7 parameters (input values): 1 for the name of the document, and 6 of which match the options you can select when creating a new document in the GUI itself.

![Screenshot of Krita's option menu when creating a new document](https://cdn.hackclub.com/01a2b489-57c0-765a-9781-697538417a3d/newDocument.png)

For more information on what arguments to pass to the `Krita.newDocument()` function, go to `krita`'s [class](https://api.kde.org/legacy/krita/html/classKrita.html) documentation and navigate to Public Slots 🡲 `createDocument()`. Go ahead and create a document with whichever arguments you'd like:

`Krita.instance().createDocument(int width, int height, QString name, QString colorModel, QString colorDepth, QString profile)`

Nothing happened, because a document, like `Krita.instance()`, is just an object. You'll have to assign your document to a variable, then add it to the view, which will show the document in the GUI.

```python
myDoc = Krita.instance().createDocument(int width, int height, QString name, QString colorModel, QString colorDepth, QString profile)
Krita.instance().activeWindow().addView(myDoc)
```

### Actions

The most basic way for users to interact with Krita are actions. Actions are simple, pre-defined instructions that can be immediately executed. For example, all of the main menu buttons are actions.

There are 2 parts of an action:

- **Signals** are sent out when the user trigger an action (ie. Button pressed).
- **Slots** are the code that runs when a signal is sent out.

When an action is triggered, it sends out a signal, which is connected to a slot.

Krita has a variety of actions that can be triggered in a script: the [Action Dictionary](https://scripting.krita.org/action-dictionary) has a collection of actions available to you. Here's an example below:

`Krita.instance().action('help_about_app').trigger()`

To make your own action, make a `QAction` from the PyQt library (Krita's GUI framework):

```python
from PyQt5.QtWidgets import QAction

myaction = QAction("run my custom action")
```

and connect its signal to a slot:

```python
def myfunc():
  print("hello from myfunc")

myaction.triggered.connect(myfunc)
```

### The GUI

Krita uses a framework called [Qt](https://doc.qt.io/) (aka [PyQt](https://doc.qt.io/qtforpython-6/) in Python) to display graphics. We'll make a simple pop-up that can be accessed from the main menu. First, import[[1]](#footnote-1) PyQt and some of its modules so we can modify Krita's GUI.

```python
from PyQt5.QtCore import *
from PyQt5.QtGui import *
from PyQt5.QtWidgets import *
```

Qt's API contains multiple modules for different purposes, the most common being QtCore (for non-GUI components), QtGui (for GUI windows, events, etc), and QtWidget (for GUI components like buttons).

To make the pop-up window, we need to make a `QDialog` object (and optionally name it):

```python
mypopup = QDialog()
mypopup.setWindowTitle("my awesome popup")
```

`QDialog`s need a `QLayout` to determine the position of widgets inside its window. A common layout is `QVBoxLayout`, which is used to vertically position widgets.

Go ahead and [create](https://doc.qt.io/qt-6/qvboxlayout.html) a `QVBoxLayout`:

`mylayout = QVBoxLayout()`

We need to add widgets for our layout, like a button. A `QPushButton` works similarly to a `QAction`.  
Create a `QPushButton` and connect its 'clicked' signal to a slot:

```python
mybutton = QPushButton("click me!")
mybutton.clicked.connect(myfunc) #this function is defined above
```

Then add it to the layout, and set the layout as the `QDialog`'s layout:

```python
mylayout.addWidget(mybutton)
mypopup.setLayout(mylayout)
```

We're done with the pop-up window now! Run `mypopup.exec_()`[[2]](#footnote-2) to open up the popup window. When you click the button, you'll get some output in the console below.

Let's add a menu to the main menu:

```python
mainmenu = Krita.instance().activeWindow().qwindow().menuBar()
mymenu = mainmenu.addMenu("my menu")
```

Create a `QAction` that runs `mypopup.exec_()` when its signal is triggered:

```python
def openpopup():
  mypopup.exec_()

mymenuitem = QAction("run my custom action")
mymenuitem.triggered.connect(openpopup)
```

Then add this action to the menu:

`mymenu.addAction(mymenuitem)`

## Intro to plugins

Currently unfinished, work-in-progress. See [Krita Scripting School](https://scripting.krita.org/lessons/plugins-introduction) for an alternate tutorial in the meantime!

Krita plugins are Python packages (a folder of Python files) that execute when Krita first loads. Plugins are located in the pykrita folder. Here's the location of the folder for each operating system:

- **Windows**: `%APPDATA%\krita\pykrita`
- **Linux**: `~/.local/share/krita/pykrita`
- **Apple**: `~/Library/Application Support/Krita/pykrita`

There are two types of plugins:

- **Extensions** are extended actions that can be found in Tools 🡺 Scripts.
- **Dockers** are a pop-up window that can be rearranged to fit on the screen.

Both types of plugins have the same folder structure. Here's what the folder structure of a Krita plugin looks like:

- pykrita

- myplugin
  - \_\_init\_\_.py
  - myplugin.py
- myplugin.desktop

The main python file (myplugin.py) is structured as a class.

\_\_init\_\_.py is the first Python file that gets executed when your plugin loads. Its job is to initialize the plugin.

```python
from .myplugin import *
Krita.instance().addExtension(myclass(Krita.instance()))
```

## Resources

- [Krita Scripting School](https://scripting.krita.org): An official, introductory website for learning how to code with Krita.
- [PyQt](https://doc.qt.io/qtforpython-6/), [Qt](https://doc.qt.io/): Krita's GUI framework
- [Krita's API Reference](https://api.kde.org/legacy/krita/html/index.html) (C++)
