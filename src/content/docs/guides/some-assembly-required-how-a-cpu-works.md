---
title: "Some Assembly Required 1: How a CPU Works"
description: "What a CPU is, how it runs instructions and how it talks to the rest of the computer."
type: guide
authors:
  - { name: "Jessica Card" }
  - { name: "Javier Zaleta Martínez" }
  - { name: "Belle" }
  - { name: "Hack Club contributors" }
source: "https://github.com/hackclub/some-assembly-required/blob/main/guide/introduction.md"
topics: [Software]
category: "How computers work"
order: 11
languages: ["Assembly"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
license: "CC BY-SA 4.0, code MIT"
---

## Computers aren't very smart

<p align="center">
  <br />
  <img alt="A happy computer that speaks in ones and zeros" width="375" src="https://cdn.hackclub.com/019c1b70-326c-79eb-9d2d-2eb4fb7fdaad/image.png" />
</p>

This may sound counterintuitive, but computers aren't very smart. I know you may be shaking your head, insisting that my statement can't possibly be true, but I promise you that literally everything your computer is doing can be represented with just two values: **0** and **1**.

Now here's the catch - I said they're fundamentally simple, but I didn't say they're always easy to understand. Even though computers are, at their core, doing fairly simple tasks, they can be seriously confusing to learn about! We have to remember that computers have been built up layer by layer over a long period of time. These layers have produced the amazing, efficient, incredible machines that we use today. But, these layers also make learning about computers feel like a serious nightmare sometimes, because there's just *so much* to learn about.

I will say that communicating with your CPU directly is generally quite unnecessary, as we now have higher level languages that are fast enough for most of our needs. That being said, the game [RollerCoaster Tycoon is written 99% in assembly language](https://en.wikipedia.org/wiki/RollerCoaster_Tycoon_(video_game)#:~:text=Sawyer%20wrote%2099%25%20of%20the,%2C%20rendering%2C%20and%20paint%20programs.).

Not only that, but if you're:

- making operating systems
- writing game engines
- doing cryptography
- making drivers
- a hacker making a virus (eep!)

Then you're often [writing assembly directly](https://www.youtube.com/watch?v=rX0ItVEVjHc) because you need access to the lowest levels of your computer, and you need things to be **lightning fast**.

<p align="center">
  <br />
  <img alt="RollerCoaster Tycoon, a game with a theme park and a large roller coaster" width="460" height="300" src="https://cdn.hackclub.com/019c1b80-8c78-7a7c-97ee-108395e49d70/image.png">
  <br />
  <span>
    <em>
      A screenshot of RollerCoaster Tycoon
    </em>
  </span>
</p>
<br />

Even though you or I may never need to write assembly, I think that building an understanding of how your computer works at this level can be pretty dang empowering, and can help you appreciate all of the other stuff you do on your computer. In fact, the minute I wrote another program after writing in assembly, I was so happy it wasn't assembly. Writing programs in assembly, as you'll come to learn, is very manual - you have to account for every single thing yourself. Sorry assembly, I still love you!

It's kind of like being a race car driver. Race car drivers don't technically need to understand what their car is doing under the hood; they can just use the steering wheel, brake pedal, and other high-level abstractions to do their job. However, if they have a lower-level understanding of what their engine, brakes, wheels, and other mechanical things are doing, they can use that knowledge to be even better at their job. For example, they could be in a race and hear a noise or notice a smell. Someone who hadn't learned about their car may ignore that sign, but those indicators could mean that something is happening at a lower level in their car that they should address - maybe the engine is under strain, or the brakes need a lighter touch at that moment.

I hope this guide helps you to demystify some of the lowest layers, and turn it from something that feels like magic to something that feels graspable. I personally didn't know how these things worked before I started writing this guide, and I wanted to turn the things I pieced together during my learnings into something that can help others on their journey.

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/table-of-contents.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## The CPU

<p align="center">
  <br />
  <img alt="A drawing of a computer chip" height="300" src="https://cdn.hackclub.com/019c2056-9fd0-790d-ac31-0e30362e9e12/image.png">
</p>
<br />

Have you heard of the companies Intel or AMD? These are two popular companies that manufacture the CPUs that go into our computers. All of the computers we use contain something called a central processing unit, also known as the CPU or the processor, which effectively acts as the brain of the computer.

Computers contain other processing units (like the graphics card!) that are responsible for processing other more specific things, but the CPU is your general powerhouse for all computing tasks. That being said, the CPU can do shockingly little. It can:

1. Read values
1. Set values
1. Perform simple math calculations like addition, subtraction, and comparison

You hand it numbers, and it's put to work crunching the data however you'd like. That's it. Everything your computer doing is made up of just that. Isn't that wild?

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/introduction.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Electricity and the physical world

Now we know how the CPU is able to interpret machine code, which is just numbers as instructions. And we know that these instructions can be represented with just 1s and 0s, also known as [binary](/guides/some-assembly-required-math/#binary-base-2).

In the physical world, these binary numbers map to electrical circuits. To simplify a bit, if a circuit contains electrical current, it can be considered "on", or **1**. If it doesn't have electrical current, it can be considered "off", or **0**. Using this principle, multiple circuits can be arranged in a group to represent binary numbers.

<p align="center">
  <br />
  <img alt="A drawing of a box on a conveyor belt" width="375" src="https://cdn.hackclub.com/019c205a-722c-71e4-8d98-0d93f00feff2/image.png">
</p>
<br />

Let's continue with our warehouse metaphor, where the warehouse is our CPU, and a single box is a group of electrical circuits. A single box will travel through the warehouse on conveyor belts in order to make it from one working station to another. The conveyor belts, in the CPU world, are known as **buses**. Buses are effectively just groups of wires that allow electricity (and therefore information represented by 0s and 1s) to travel from one place to another, and there are different types of wires depending on what kind of data you want to send around.

As a box travels around the warehouse on conveyor belts, it will be stopped at different working stations. Some stations may check inside the box and send it elsewhere based on what it finds. Other stations may add or remove stuff to or from the box. This is just like in a CPU: our data, or electrical signals, travel around the CPU on buses, and when it reaches different parts of the CPU, it may have its value checked or modified.

### Processor clock

In our warehouse, we want to make sure everything happens at an organized pace, and there aren't any disruptions at stations. One way we can accomplish this is by setting everything to a timer. Let's say our boxes move forward at the pace of 1 station per second, and each station takes 1 second to perform its task. Back in CPU land, this would be our **processor clock**.

It's _called_ a processor clock, but it's really more like a metronome. It's made of material that oscillates, moving back and forth at a certain frequency, giving you a bunch of vibrations per second. We call each one of these vibrations a "clock tick". These vibrations helps keeps the CPU in sync as each "clock tick" signals the CPU starts a new instruction by fetching the instruction data from memory.

This is important to us because for every clock tick, the CPU reads one instruction. This clock goes _really fast_. Today's CPUs are measured in gigahertz (GHz) which is approximately **one billion cycles per second**!

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/cpu/map.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Mapping an Instruction to Machine Code

<p align="center">
  <br />
  <img alt="A person who says add r12, 4, and a computer that thinks of it in ones and zeros" width="375" src="https://cdn.hackclub.com/019c2059-35f0-7d6d-a528-69f1b2852d13/image.png">
  <br />
</p>

<br />

You may be wondering what this might look like. If you are, you're in luck! Let's map an instruction to machine code.

Remember our registers, or cubbies? We will talk about them [more later](/guides/some-assembly-required-writing-code/), but for this example, we just need to remember that they're places where you can store things temporarily.

```asm
add r12, 4 ; Add the number 4 to the number saved in register 12
```

First, the CPU goes and fetches the instruction. In machine code, this could end up looking like this (we will cover what [binary](/guides/some-assembly-required-math/#binary-base-2) is later):

```
00000001 00001100 00000100
```

Which, in [base 10](/guides/some-assembly-required-math/#decimal-base-10) (how we normally talk about numbers!), is:

```
1 12 4
```

When the decoder reads its first value, it knows it's looking for a number to map to an opcode.

| Number | Instruction |
| ------ | ----------- |
| 1      | `add`       |
| 2      | `sub`       |
| ...    | ...         |

Now, let's say the number `1` maps to the opcode `add`. When it sees the `1`, it knows it's reading an `add` instruction.

The decoder knows that the `add` instruction's first argument is both:

- the save destination
- and the location of the first number to add

The decoder then sees that the next piece of data has the value `12`, so it knows that its save destination is register 12 (`r12`). It can then grab the number stored in `r12` for the math part.

The decoder knows that next comes the argument for the number to add, which is `4`.

Then this all gets executed. The CPU sends the number `4` and the number stored in register 12 (`r12`) to the ALU, which sends the sum of these two numbers back to the CPU. The CPU takes this sum from the ALU and saves it to register 12 (`r12`). We did it!

<br />

---

<br />

> #### Sidenote:
>
> Nowadays, instead of a cycle where each flow of instruction ends before the next one starts, CPUs implement something called **pipelining**.
>
> Imagine a warehouse where we are packing boxes. The CPU is the warehouse, and each station (the adding of items, packaging, and loading into vans) is a step in processing instructions (the packages).
>
> In the simpler cycle method described above, one package would be fully packed and shipped before the next one is worked on.
>
> Alternatively, pipelining would use an assembly line where a package could go through a single station. Once it finishes and moves to the next station, a new package arrives at this station! Before our first package is shipped, other packages have already started to be filled and packed.
>
> What this means for us in CPU terms is that modern CPUs can simultaneously fetch, decode, and execute different instructions _at the same time_. This dramatically cuts down on execution time, which allows the CPU to operate much faster! Yay for us!

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/cpu/instruction-cycle.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## The Instruction Cycle

When we ask the CPU to do something, we do that by way of an **instruction**. We give an instruction like, hey CPU - can you add these two numbers together? When the CPU is ready to work on that instruction, it sets off a cycle with 3 main stages:

1. [**Fetch**](#fetch) the data from memory
1. [**Decode**](#decode) that data to understand the instruction
1. [**Execute**](#execute) the instruction

<p align="center">
  <br />
  <img alt="The cycle: fetch, decode, execute, and back to fetch" height="250" src="https://cdn.hackclub.com/019c2057-5454-73bf-8ab8-f9986f81b105/image.png">
</p>

### Fetch

In the first phase, the CPU must fetch the instruction data from **memory**, so it can see what you're asking it to do. Memory, also known as random access memory or RAM, is a type of short term storage your computer has. There are longer term storage places, like your hard drive, but we use memory when we need to keep something around temporarily.

<p align="center">
  <br />
  <img alt="A drawing of warehouse shelves full of boxes" height="400" src="https://cdn.hackclub.com/019c2058-0655-7f71-ba4e-97afe2da09c9/image.png">
</p>
<br />

Let's imagine our CPU is a warehouse. Accessing your memory is kind of like going to a storage rack with boxes. Each box _(data)_ has a location _(memory address)_ where you can see what's inside the box _(read the data at that memory address)_. You can also take everything out of the box _(clear the contents at that memory address)_, and put new stuff in the box _(store new pieces of data at that memory address)_.

Here's something wild for you: in memory, all data is stored in the form of electricity. And because we store data as electricity, when your computer turns off and no more electricity is traveling to it, all of the things you have stored get cleared out! It's kind of like if every night when the warehouse closed, all of the packages got thrown out. That's why we refer to it as short term memory - we want to make sure to store important things in the hard drive, which is our longer term storage, lest it be thrown away.

Our box racks _(memory)_ has quite a bit of room to store our things - enough to hold large boxes. But, moving large boxes around the warehouse can be slow and cumbersome. So, for faster, smaller, and temporary storage, we have a set of numbered cubbyholes along the floor of the warehouse where we can place smaller packages. Those are our CPU's **registers**.

<p align="center">
  <br />
  <img alt="A drawing of a cabinet with twelve empty cubbyholes" height="250" src="https://cdn.hackclub.com/019c2058-8210-7a48-a101-92b8f19d56be/image.png">
</p>

Registers are where the CPU can store small pieces of data so that it can keep interacting with them. For example, let's say we need to add two numbers together.

First, the CPU retrieves the first number it needs for the equation. Since the CPU can really only do one thing at a time, it needs to put this number down in order to grab the next number. So it stores this first number into a register for the time being.

Next, the CPU grabs the second number in the equation. The CPU now has all the information it needs to add the two numbers together. It goes ahead and executes the adding instruction, passing that new number along, and then moves on to the next instruction it's given!

Now you may be asking yourself - why don't we store everything in the registers, since memory is slower? Well, we only have a limited amount of space in our registers. The actual size depends on your computer's hardware. Depending on the particular processor, you may get around 16 general purpose registers to store your data in. There are more registers than that, but some registers are used internally and can't be directly accessed.

Memory can easily hold over _15 million times_ the amount that registers can! Since computers have to process so much data, we can very quickly run out of space in our registers. So any data that we don't need to actively use for an instruction, we place in memory.

### Decode

Now that we've fetched the data, what does that data actually look like?

Well, as we've learned, the computer can only read numbers. So all of the data we store has to be represented in a way that the computer can read.

What those numbers represent include five broad categories, shown here with examples of what they look like:

1. Instruction opcodes (`add`)
1. Numeric values (`10`)
1. Letters (`"M"`)
1. Registers (`rax`)
1. Memory addresses (`0x12345678`)

The CPU will distinguish what type of data it's looking at when it gets to this decoding step.

Each CPU has a set of instructions that is built _physically into the chip_, which you can think of as a list of actions that coordinate with numbers that the CPU can do. Since the data grabbed from the fetch phase is just numbers, the CPU can decode the instruction by comparing the number it sees to the set instructions list.

| Number | Instruction |
| ------ | ----------- |
| 1      | `add`       |
| 2      | `sub`       |
| ...    | ...         |

The first part of the data it fetches is the **opcode**, which is the unique identifier for an action that the CPU can run. In the case of adding two numbers together, that opcode might look like `add`.

The next numbers that are fetched are the arguments to be executed. For a hypothetical example, let's say we have an instruction like:

```asm
add 3, 4
```

Our opcode is `add`, and our arguments are `3` and `4`!

### Execute

After the fetched data is decoded, the CPU now has an instruction that it can do.

If the instruction is arithmetic (like adding or subtracting) or logical (like comparing two digits to give a true or false), there's an extra stop at the **arithmetic-logic unit**, or **ALU**. This unit is responsible for doing math. Once it's finished math-ing, the ALU would then return a value, which is stored in a register until an instruction needs it.

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/cpu/communicating.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Communicating with the CPU

We're used to communicating with the CPU in a high-level language like JavaScript or C, but the code you'd write in these languages doesn't directly represent the things you're telling the CPU to do.

It's like if you decided to travel to Greece. Writing in a high-level language would be like buying a travel package that handles everything for you, like booking your plane tickets, hotels, handling your food, car rental. If you wanted to handle those things manually, you'd have to buy each thing individually and organize it yourself.

Similarly, with your computer, if you want to control each aspect of what you're asking the computer to do, you'll need to write the instructions for it in a format called assembly language.

Assembly language is the lowest level of abstraction in computers where the code you write is still human readable. You may disagree about the human readable part when you first see it, but I promise you it's better than what the computer is looking at!

What do we mean by an abstraction? Well, an abstraction is a layer above something else that makes that thing easier to do.

<p align="center">
  <br />
  <img alt="A drawing of a steering wheel with gears around it" height="300" src="https://cdn.hackclub.com/019c2054-f9c7-70f2-84b1-3d9ccfd9f55f/image.png">
</p>
<br />

For example, let's take a steering wheel. A steering wheel makes driving simple - you just turn left and right, and the amount you turn maps to how much your tires turn. But, what's happening underneath? The steering wheel is an abstraction layer on top of rods, levers, and whatever else is happening inside that car, simplifying the act of turning for you. Or something like that. I clearly don't know anything about cars.

In our case, assembly is the steering wheel, and the rods, levers, and other hidden stuff is our machine code.

Machine code is just a bunch of numbers that the computer can read. In fact, it turns out that **everything is just numbers** underneath. Here's the thing about computers - they can actually only understand numbers, so everything we do has to be translated down to numbers eventually.

So, machine code is just a bunch of numbers that the CPU reads to figure out what instructions to execute and on what data. It's the computer-readable code.

Since we humans like to read text, assembly is a text based language, consisting of acronyms that represent instructions to the computer. Alas, since they are text, they are not directly readable by the CPU. So that text file gets translated, through something called the **assembler**, into the numbers that the computer can then read.

It's like if you were an American and you were giving your Icelandic friend a cake recipe. Americans write recipes in imperial measurements (eg cups, tablespoons, etc.), and Icelandic people write recipes in metric measurements (grams, liters, etc.).

<p align="center">
  <br />
  <img alt="The same cake recipe in cups and in grams, with arrows between them" src="https://cdn.hackclub.com/019c2055-f375-73ab-b8de-f1b53b518aa8/image.png">
</p>
<br />

Line by line you'd translate the recipe until you have a new recipe for your friend to use. You'd take the first measurement, 2 cups of flour (**assembly language**), convert it to grams (**the assembler**), and then write the converted recipe to use 136 grams of flour (**machine code**). Look at you go - you're the assembler here!

You could skip all of this assembly shenanigans by writing the machine code directly, but machine code looks something like:

```
73 137 252 73 137 245 65 85
65 84 232 52 0 0 0 232
```

Assembly, on the other hand, looks something like:

```asm
mov r12, r13
add r12, 4
```

I know this doesn't look extremely friendly, especially compared to the high level programming languages we have today. However, I promise you it is far friendlier than just writing a bunch of numbers!

All programming languages are some level of abstraction above machine code. But, in the end, all human written code has to be converted into numbers for your CPU to be able to read.

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/cpu/cpu.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>
