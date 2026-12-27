---
title: "Learn ARM assembly with ARMlite"
description: "Learn registers, memory, branching and pixel drawing in ARM assembly using the free ARMlite simulator."
type: guide
authors:
  - { name: "alexvd" }
  - { name: "vandorena", github: "vandorena" }
source: "https://github.com/hackclub/armed/blob/main/src/routes/assembly_guide/interactive/%2Bpage.svelte"
topics: [Software]
category: "How computers work"
order: 16
languages: ["Assembly"]
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
---

## What assembly is

So you want to learn Assembly?

Okay fine.

To put it simply. Assembly is the lowest of the low, it's the language that every high level language (think Python, Javascript, and C++) ultimately gets translated down to. It's so low that the only language below it is the actual binary machine code, executing on your processor.

This means that Assembly is incredibly powerful, and if used properly, can be used to create some of the most efficient programs possible. But this also means its really hard. So I've got some doubts you'll even finish this tutorial.

But, if you do, you'll be able to write programs that are so efficient, that they can run on the most basic of computers, the smallest of microcontrollers, and even the most powerful of supercomputers.

So, if you're ready to take on the challenge, let's get started.

## Registers, memory and your first instructions

To start us off, this is the editor we'll be using, it's called [ArmLite](https://peterhigginson.co.uk/ARMlite/)

There are a few main parts of the editor, in the middle are the registers, labelled R0-R12, to the right is the memory, and to the left is the program editor.

Think of the **registers** as the CPU's workspace, they hold the data that the CPU is currently working on, and can be used to hold temporary values.

In contrast, the **Memory** is like the notes app of the CPU, it holds data that the CPU doesn't need right now, and can be used to store larger amounts of data, such as complex variables that aren't currently in use.

You also might have noticed a few unusual registers, like the ones labelled **PC**, **LR**, and **SP**.

**PC** stands for the **Program Counter**, it holds the address of the next instruction to be executed

Wait, but that's interesting, I thought that the Memory was where my variable data was stored?

Well yes it is, but modern computers follow the **Von Neumann** architecture, which means that the program code is stored in the same memory as the data, and is not physically seperate in any way.

This architecture is helpful due to its **simplicity** and **efficiency**, as it allows the CPU to access both the program code and data from the same memory space without needing to switch between different memory areas.

However, it also means that downloaded data can be executed as code, which can lead to **security vulnerabilities** if not handled properly.

But going back, the  **LR** is the **Link Register** which holds the return address for function calls.

And the  **SP** is the **Stack Pointer** which points to the top of the CPU's function call stack that consists of stack frames.

The **Program Editor** is where you write your code, it's where you'll be spending most of your time. To edit, scroll down in the window and click **Edit**

To start us off we're going to look at the **MOV** instruction.

**MOV** is used to assign values to registers, for example **MOV R0, #5** will assign the value **5** to the register **R0**. Enter that into the editor.

Now, if you press **submit**, press **play**, and look at the registers, you'll see that **R0** now has **5** in it.-- It may be in binary or hex, you can change this in the bottom right.

Now, let's look at the **ADD** instruction. **ADD** is used to add two values together, for example **ADD R0, R0, #5** will add the value in **R0** to **5** and store the result in **R0**. Add that into the editor, and your result in **R0** should be **10**.

Likewise **SUB** is used to subtract two values, for example **SUB R0, R0, #5** will subtract the value in **5** from **R0** and store the result in **R0**. Add that into the editor, and your end result will now be **5** again.

Lastly, we're going to look at branching and selection statements.

Branching is done using the **B** instruction, which stands for branch. It allows you to jump to a different part of your code based on a condition.

For example, **B LABEL** will jump to the line labelled **LABEL:**. You can create a label by writing **LABEL:** on a new line.

You can also use conditional branching with instructions like **BEQ** (branch if equal) and **BNE** (branch if not equal).

These instructions check the status of the zero flag, which is set by previous arithmetic operations. For example, **BEQ LABEL** will jump to **LABEL:** if the zero flag is set, indicating that the last comparison was equal.

To set the zero flag, you need to compare two values, to do this you can use the **CMP** instruction. E.G **CMP R0, #5** will compare the value in **R0** to **5**, and set the zero flag if they are equal.

Finally, you can save your project as a .txt file by clicking the **Save** button, and you can load it back by clicking the **Load** button.

And that's it for the basics, we're now going to move on to some more advanced stuff

## Addressing modes and drawing pixels

Now that you know how to load a value into a register, Let's have a look at a proper project!

First we're going to load up the project by typing **demo** into the editor, and pressing **Submit**.

This should load up  **Conway's Game of Life** into the emulator, and it should start running automatically.

What we're going to look at first are the different **addressing methods** used in ARM Assembly

The first one is **Immediate Addressing**, which is used to load a value directly. Immediate addressing can be used by placing a **#** symbol before the value.

You can see this in line 4 where we add the value **#12288** to the register **R1**, and store the result in **R3**

The next addressing method is **Indirect Addressing**, which is used to load a value from a memory address stored in a register.

You can see this in line 6 where the instruction:  **STR R12, [R1]** stores the value in register **R12** into the memory address stored in the register **R1**.

Finally, we're going to look at how to display pixels on the screen. To do this we first need to choose a **colour**, and decide where we want to draw it.

In ARMlite, we can draw a pixel by writing a **24-bit colour value** to a memory address in the **pixel screen**.

The easiest way to do this is in **mid-resolution mode**. First, we move the colour (e.g. **#00ff00** for green) into a register: **MOV R0, #0x00ff00**

Next, we set a register to the base address of the pixel screen using: **MOV R1, #.PixelScreen**

Finally, we write the colour to that memory address with: **STR R0, [R1]** — this draws a pixel in the top-left corner of the screen.

Now that you know what you're doing, you should make your own project!
