---
title: "Some Assembly Required 3: Writing Assembly"
description: "Data, registers and the core x86 instructions, from mov to functions and calling conventions."
type: guide
authors:
  - { name: "Jessica Card" }
  - { name: "Javier Zaleta Martínez" }
  - { name: "Belle" }
  - { name: "Hack Club contributors" }
source: "https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/multitude.md"
topics: [Software]
category: "How computers work"
order: 13
languages: ["Assembly"]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
license: "CC BY-SA 4.0, code MIT"
---

## A multitude of assembly languages

<p align="center">
  <br />
  <img alt="A drawing of a screen with assembly code" height="250" src="https://cdn.hackclub.com/019c1e52-462f-7132-9662-84c78b17e453/image.png">
</p>
<br />

There are many different assembly languages, depending on the processor you want to talk to. Some of the popular ones are:

- **X86** is one of the most useful assembly languages, but is also one of the more complicated ones to write. Most modern desktop computers and game consoles use it. It's used for Intel processors, which have to process a lot of data!

- **ARM** is also very useful and complicated. It's the language used by most smartphones, tablets, and even Raspberry Pis. Recently, it's being used for things like the new Apple M1 processors.

- **6502** was used for many influential older systems, such as the NES, Apple II, or Commodore 64, and is still used in some small devices today. It was designed with human programmers instead of a compiler in mind, so the syntax is easier than most other assembly languages.

- **Z80** is another one you might know - remember those TI-8X calculators you may have used in school? Well, to program those, you'd use the Z80 assembly language!

- **RISC-V** is a simpler assembly language, made for educational and research purposes. RISC stands for "Reduced Instruction Set Compiler". Its goal is to use a smaller instruction set than most other assembly languages.

Given that the processor on my MacBook Pro is an Intel X86 64 bit processor, I will be using **X86-64** assembly code to demonstrate assembly concepts. These concepts will translate across different assembly languages.

<br />

---

<br />

> #### Sidenote:
>
> Higher level languages make programming easier by automating many of the intricate details of assembly language so that you and I don't have to think about them. Because of this automation, computers often end up doing extra work that they don't really need to do. Now, computers are really fast, so this unnecessary work probably only takes a few extra milliseconds to do most of the time. A user will never notice that your web application took 203 milliseconds to load instead of 200, so the extra work doesn't matter in this case, or most other cases. However, there are a few cases where you really do need to squeeze every ounce of performance out of your CPU.
>
> The most obvious example is in game engine development. To create the illusion of movement, most games run at a minimum of 60 frames per second and many gamers play games at 144 frames per second. This means there's some area of a game engine's codebase (called the "game loop") that needs to be able to run in 1/144th of a second (7 milliseconds).
>
> If your game engine's code is written in a higher level language, it'll be doing all the extra work we talked about above, and that extra work might push your game loop's execution time over the 7 millisecond limit. This will slow your game's framerate down, leading to choppy gameplay and some unhappy players!
>
> In this situation, if you're able to "drop down" into assembly language, you now have total control over what your program is telling your CPU to do. If you identify a few places where your high level language is doing unnecessary work and replace them with human-optimized assembly language, you may be able to get that game loop back under 7 milliseconds and make your players happy again!
>
> Now, to be clear, assembly language is just one of the many tools available in your optimization toolbox, and most slow code can be optimized without any assembly. However, game engines and other highly efficiency-sensitive applications often need to make full use of that toolbox, which is why they're the main reason people still write assembly today.

<br />

---

<br />

<p align="center">
  <br />
  <img alt="A drawing of a toolbox with a hammer, a ruler and a wrench" width="250" src="https://cdn.hackclub.com/019c1e52-ee7c-749a-aa14-35eb9bfe48cb/image.png" />
</p>

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/cpu/physical-world.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Data

We gotta talk about data before we continue. So far, we've been sidestepping around it, talking about it as 1s and 0s, or just _data_. But how data is stored is important for writing assembly.

One unit of data, which is just a single 1 or 0, is called a **bit**.

<p align="center">
  <br />
  <img alt="A byte drawn as eight boxes with a 1 or a 0 in each, where one box is a bit" height="150" src="https://cdn.hackclub.com/019c1e4d-e7b8-71d3-94fb-3af451a0550d/image.png">
</p>
<br />

The smallest collection of bits is called a **byte**. Actually, that's not completely true - half of a byte is a **nybble**, which is adorable, but not commonly used.

Have you heard of kilobytes (KB) or megabytes (MB)? Or the ever popular gigabyte (GB)? Same bytes we're talking about here, just more of them!

A byte is made up of **8 bits**. Due to this, 8 is a magic number around here - _everything_ ends up being divisible by 8.

### Bytes & ASCII

Why is the magic number 8?

Well, ASCII uses 7 bits to represent characters (like `A`), but it’s typically stored in **8 bits** because that’s how most computers handle data.

This has to do with the fact that each letter is represented by a number. Because each character is represented by a number, we have to have a table mapping which number represents which letter. We can use that mapping to then see which characters correspond with which numbers.

This is done with the [ASCII table](https://www.asciitable.com/)!

<p align="center">
  <br />
  <img alt="Part of the ASCII table: A is 65, B is 66, up to O, which is 79" height="500" src="https://cdn.hackclub.com/019c1e4f-6d75-7f4d-bdb2-b1c5708443e0/image.png">
  <br />
  <br />
  <span>
    <em>
      Check out <a href="https://www.asciitable.com/">asciitable.com</a> for the full table
    </em>
  </span>
</p>
<br />

In order to represent those ASCII numbers in just `0`s and `1`s, we have to convert our base 10 number (let's say we're working with `A`, which maps to `65` on the ASCII table) into a base 2 number (`01000001`). We have to represent this number in binary because, as we learned earlier, computer data is represented physically by electrical signals being on or off, which maps directly to `1`s and `0`s.

Our ASCII table goes up to the number 255. In binary, `11111111` is 255. So 8 bits covers all of the ASCII characters!

_Note: For more information on number systems and converting to binary, see [the math section](/guides/some-assembly-required-math/#the-math-section), but for now it's totally fine to hand wave this part!_

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/multitude.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Registers

Now that we know about data, we should talk about storing data. In our brief mention of registers previously, we learned that registers are for storing data temporarily for later use.

In higher level programming, you'd use a variable to store data for later use. You can think of registers as the variables of assembly language.

We'll be talking about the **x86-64** registers here, but the concepts apply to other processors as well.

<p align="center">
  <br />
  <img alt="A table of the x86-64 registers and what each one is for" src="https://cdn.hackclub.com/019c1ebb-cc4f-70a5-9198-7f0cb3a56ae1/image.png">
  <br />
  <span>
    <em>Commonly used registers</em>
  </span>
</p>
<br />

There are a few registers to choose from, and each one of them has a convention set up for how to use it. Some of the registers are general purpose, meaning you can store whatever you need to there while your program is executing. But there are also some specialized registers that are used for specific data, like [the instruction pointer](#the-instruction-pointer) or [the stack pointer](#how-it-all-stacks-up), which we will talk about soon.

### Register data

As we learned earlier, the only things we can store in our registers are numbers, since a computer can only understand numbers.

The data saved in registers are:

1. Numbers (`10`)
1. Letters (`"M"`)
1. Memory addresses (`0x12345678`)

The computer stores those numbers as [bits](/guides/some-assembly-required-writing-code/), and the amount of bits a register can hold depends on the processor.

Have you heard of **32-bit** or **64-bit**? That's referring to the size of the registers in the processor! So a 64-bit processor has twice the room in a single register as 32-bit processors, which looks like:

```
0000101011111000011000110101000100001010111110000110001101010001
```

Whereas 32 bit would be:

```
000010101111100001100011010100
```

64-bit registers can hold a number up to a whopping $18,446,744,073,709,551,615$.

32-bit, on the other hand, can hold up to the number $4,294,967,295$.

That's **18 quintillion** vs. **4 billion**. Quite a difference, eh?

Well why isn't it just double? The way binary works is that it grows exponential with how many bits you're allowed to use. So doubling the size of our registers was a huge improvement for computers.

There are x86 processors that are 16-bit, 32-bit, and 64-bit, so we specify the "-64" in "x86-64" to know we're talking about the 64-bit version. You'll see some examples online that use the 32-bit version, and the registers they refer to are different. Usually 32-bit registers start with the letter `E`, whereas 64-bit registers usually start with the letter `R`.

Since a register holds **64 bits**, that can also be translated to **8 bytes** (64 _(bits)_ divided by 8 _(bits in a byte)_).

Just like we have **bytes** to refer to groups of **bits**, we have **words** to refer to groups of **bytes**.

- A **single word** is **2 bytes**, which is 16 bits (2 _(bytes)_ multiplied by 8 _(bits per byte)_).

- A **double word** is **4 bytes**, which is 32 bits (4 _(bytes)_ multiplied by 8 _(bits per byte)_).

- A **quadruple word** is **8 bytes**, which is 64 bits (8 _(bytes)_ multiplied by 8 _(bits per byte)_).

So, another way to refer to the register size is as a quadruple word, or **qword**.

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/data.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## I Like The Way You Mov

It's the moment you've been waiting for, folks. We're going to write some code!

First, let's give an example in JavaScript to help explain what we're doing.

```js
// JavaScript
let a = 5;
```

_In JavaScript, we're setting the value of a variable, `a`, to the number `5`._

As we talked about earlier, in higher level programming, you'd use a **variable** to store data for later use. You can think of **registers as the variables of assembly language**.

```asm
; X86-64 Intel Syntax Assembly
mov rax, 5;
```

_In assembly, we're setting the value of a register, `rax`, to the number `5`._

We're using a **mov** instruction here (short for "Move"). This moves the value on the right side (`5`) _into_ the register on the left side (`rax`).

---

Now, variables and registers are quite similar in this regard, but there are some key differences to remember.

With **variables**, you can create an _unlimited amount_ of them and _name them whatever you'd like_.

**Registers**, on the other hand, are _limited_ to a set determined by the processor. You also _can't name them_, they're like already set up variables that you can change the contents of.

```js
// JavaScript
let a = 3;
let b = a;
```

_At the end of this, `b` will contain the value `3`._

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3;
mov rbx, rax;
```

<details>
<summary><i>At the end of this example, what do you think the value of <code>rbx</code> will be?</i></summary>
<br />
<i>In our previous assembly example, we set the value of the <code>rax</code> register to a number. In this example, we set the value one register to the value of another register. At the end of this, <code>rbx</code> will contain the value <code>3</code>.</i>
</details>

---

One last `mov` example for you, just to drive the point home.

```js
// JavaScript
let a = 3;
let b = 5;

a = b;
```

_Even though we set `a` to `3` in the beginning, at the end of this example, `a` is `5` since we set `a` to the contents of `b`._

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3;
mov rbx, 5;

mov rax, rbx;
```

<details>
<summary><i>At the end of this example, what do you think the value of <code>rax</code> will be?</i></summary>
<br />
<i>Even though we set <code>rax</code> to <code>3</code> in the beginning, at the end of this example, <code>rax</code> is <code>5</code> since we set <code>rax</code> to the contents of <code>rbx</code>.</i>
</details>

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/registers.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## In Addition

Let's do a little bit of math. I swear it won't be bad!

First, we'll talk about the `add` instruction.

```js
// JavaScript
let a = 3;
a = a + 1;
```

_In JavaScript, we're adding `1` to the contents of the variable `a`. At the end of this, `a` will contain the value `4`._

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3;
add rax, 1;
```

_In assembly, we're adding `1` to the contents of the register `rax`. At the end of this, `rax` will contain the value `4`._

The `add` instruction adds the value on the right side (`1`) to the contents of the register on the left side (`rax`, which contains `3`). It then takes the sum of these two numbers and, like our `mov` instruction, stores the value _into_ the register on the left side (`rax`).

---

Just like our `mov` instruction, the `add` instruction can use the contents of a second register to operate on the first register.

```js
// JavaScript
let a = 3;
let b = 1;

a = a + b;
```

_In JavaScript, we're adding the contents of `b` to the contents of `a`. At the end of this, `a` will contain the value `4`._

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3;
mov rbx, 1;

add rax, rbx;
```

<details>
<summary><i>In this example, what do you think the value of <code>rax</code> will be?</i></summary>

<br />
<i>We're adding the contents of <code>rbx</code> to the contents of <code>rax</code>. At the end of this, <code>rax</code> will contain the value <code>4</code>.</i>

</details>

### Subtraction

Subtraction works the same way as addition!

```js
// JavaScript
let a = 3;
let b = 1;

a = a - b;
```

_In JavaScript, we're subtracting the contents of `b` from the contents of `a`. At the end of this, `a` will contain the value `2`._

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3;
mov rbx, 1;

sub rax, rbx;
```

<details>
<summary><i>In this example, what do you think the value of <code>rax</code> will be?</i></summary>

<br />
<i>We're subtracting the contents of <code>rbx</code> from the contents of <code>rax</code>. At the end of this, <code>rax</code> will contain the value <code>2</code>.</i>

</details>

<i>The <code>sub</code> instruction subtracts the contents of the register (<code>rbx</code>, which contains <code>1</code>) on the right side to the contents of the register on the left side (<code>rax</code>, which contains <code>3</code>). It then takes the difference of these two numbers and stores the value into the register on the left side (<code>rax</code>).</i>

### Multiplication

Not all assembly languages have multiplication or division, but x86-64 does! Yay for us!

```js
// JavaScript
let a = 2;
let b = 3;

a = a * b;
```

_In JavaScript, we're multiplying the contents of `b` with the contents of `a`. At the end of this, `a` will contain the value `6`._

```asm
; X86-64 Intel Syntax Assembly
mov rax, 2;
mov rbx, 3;

mul rax, rbx;
```

<details>
<summary><i>In assembly, we're multiplying the contents of <code>rbx</code> with the contents of <code>rax</code>. At the end of this, <code>rax</code> will contain the value <code>6</code>. Can you guess how the <code>mul</code> instruction works?</i></summary>

<br />
<i>The <code>mul</code> instruction multiplies the contents of the register (<code>rbx</code>, which contains <code>3</code>) on the right side to the contents of the register on the left side (<code>rax</code>, which contains <code>2</code>). It then takes the product of these two numbers and stores the value into the register on the left side (<code>rax</code>).</i>

</details>

### Putting it together

Now that we have some basic math under our belt, let's try to map a real equation to assembly! You may have learned the slope-intercept equation from school. If you're anything like me and don't recall, it looks like:

<p align="center">
  <br />
  <img alt="A graph with a straight line through the middle" height="200" src="https://cdn.hackclub.com/019c1ebe-c2df-7106-9b2f-081fb16d4c5a/image.png">
  <br />
</p>
<p align="center">
  <span>
    $y = mx + b$
  </span>
</p>
<br />

We don't need to get into great detail about this equation, but this is the formula for finding the equation of a straight line. Here's how it works.

$m$ is the slope. If it's above 1, it means your line is going up faster. If it's between 0 and 1, it's going up slower. If it's negative, it's going downwards.

$b$ is the intercept. Every line will always eventually hit the $y$ axis, unless it's a line that's straight up and down. The $b$ intercept is where your line intersect the $y$ axis.

If you fill in $m$ & $b$ in the equation, you're left with $x$ & $y$ variables. Those $x$ and $y$ variables map directly to the the $x$ and $y$ coordinates of the point on the graph.

To get any point on the straight line, you plug in $x$ into the equation and you get the $y$ coordinate!

Let's assume we have a line represented by the slope-intercept equation $y = 2x + 4$. The assembly below will calculate the value of $y$ when you plug $3$ in for $x$. Here's how it would look:

<br />

```asm
; X86-64 Intel Syntax Assembly
mov rax, 2 ; rax will contain m
mov rbx, 3 ; rbx will contain x
mov rcx, 4 ; rcx will contain b

mul rax, rbx ; m * x, store in rax
add rax, rcx ; m * x + b, store in rax. rax now contains y!
```

<br />

Thanks for sticking with me to re-learn a little math. I think it's important to show that we can write real life functions like this using just assembly. Soon, we will learn about how to _loop_ over code, which will enable us to use this code to get all the points of a particular line, not just one.

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/instructions/mov.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Jumping For Joy

Assembly code executes sequentially, meaning that after executing an instruction, the computer moves to the next instruction to execute. The computer is able to keep track of which line of code it's executing with something called **the instruction pointer**.

### The Instruction Pointer

The CPU has many specialized registers, which we don't access directly. One of them is the **instruction pointer** (referenced as `rip`), also known as the **program counter**.

When an assembly program is ran, each instruction is stored into memory next to each other.

The instruction pointer register stores the **memory address** of the current line of the program it's executing, and updates itself automatically.

For example, let's say we're running an assembly program that has an instruction for adding two numbers together. Once that instruction finishes running, the instruction pointer increments to point at the next instruction of the program.

Like everything in assembly, the actual process of incrementing the instruction pointer is a little complicated and depends on the processor, so we're going to fictionalize a high level example of how this works.

Let's say for a  64-bit machine, each instruction ends up being 8 bytes (64 bits / 8 bits per byte = 8 bytes), and each memory address represents a byte of data. That would mean that each time an instruction finishes, the instruction pointer adds 8 to itself.

So let's say our first instruction is at memory address `0x00000001`. If we incremented to `0x00000002`, that would be **1 byte** of data, or **8 bits**. If we want to increment by an instruction's amount of data (**8 bytes**), we'd increment to `0x00000009`, since that's 8 bytes after `0x00000001`.

<p align="center">
  <br />
  <img alt="The rip register moves from the first instruction to the next one after it has run" height="375" src="https://cdn.hackclub.com/019c1ebf-cfa3-72cf-a3b0-399a99c91881/image.png">
</p>
<br />

---

Remember how I said we don't access the instruction pointer directly? That stands true, however we can change where the instruction pointer is pointing with a jump instruction. Jumps are a way to move to another area of your assembly code.

```asm
; X86-64 Intel Syntax Assembly
mov rcx, 10
jmp .addNumbers
sub rcx, 11 ; This line will be skipped since we are jumping to .addNumbers

.addNumbers
  mov rax, 3
  mov rbx, 1
  add rax, rbx
```

<br />

`.addNumbers` is a **label**. When assembled to machine code, labels assemble to memory addresses that point to the first instruction after the label.

In our example, when the program sees the `jmp` instruction, the instruction pointer would update so that it points to the line after `.addNumbers`, which is `mov rax, 3`.

As a note, memory addresses are in <a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/math/number-systems.md">hexadecimal</a> format, so the memory address `0x00000011` you see on the third instruction below actually maps to `17` in decimal, which is how we usually talk about numbers. For now, it's totally OK to hand wave this - we'll explain hexadecimal a little bit later.

<p align="center">
  <br />
  <img alt="Instructions with their memory addresses, and the instruction pointer at .addNumbers" height="275" src="https://cdn.hackclub.com/019c1ec0-c2fe-73b8-96b5-60cd69001d3e/image.png">
  <br />
  <br />
  <span>
    <em>After jumping, your instruction pointer register will contain the memory address of the first instruction below the label</em>
  </span>
</p>

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/instructions/math.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Conditionals

Let's say you're writing some code, and you want something to happen _only_ if something else is true.

```js
// JavaScript
if (a < b) {
  // do some code
}
```

In JavaScript and other high level languages, we'd traditionally use an `if` statement to conditionally execute some code. In assembly, we'd use conditional jumps.

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3
mov rbx, 1

cmp rax, rbx
jl .jumpToHere
add rbx, 1 ; We only get to this line if the jump is not executed

.jumpToHere
  ; do some code
```

In this code example, we are ultimately checking if the contents of `rax` are less than the contents of `rbx`, and jumping if so. Here's how it's working.

The `cmp` instruction compares two values, and records which one is greater (or if they're equal) in a special register called the `eflags` register. We'll get into the details of `eflags` soon, but for now, just remember that after running the `cmp` instruction, the result of the comparison is saved into `eflags`.

In our example, we are comparing the value of `rax` with the value of `rbx`, and that gets saved into `eflags`.

For our conditional jump, we are using `jl`, which stands for "Jump if Less Than". The `jl` instruction checks the `eflags` register. If `eflags` says that the first argument to `cmp` was less than the second (`rax < rbx`), it jumps to the specified label. If `rax >= rbx`, this instruction does nothing.

Back to our example:

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3
mov rbx, 1

cmp rax, rbx
jl .jumpToHere
add rbx, 1 ; We only get to this line if the jump is not executed

.jumpToHere
  ; do some code
```
<details>
<summary><i>In this example, will the jump be executed?</i></summary>

<br />
<i>The jump <strong>will not</strong> be executed, because the value of <code>rax</code> (<code>3</code>) is greater than the value of <code>rbx</code> (<code>1</code>).</i>

</details>

For another example:

```asm
; X86-64 Intel Syntax Assembly
mov rax, 2
mov rbx, 4

cmp rax, rbx
jl .jumpToHere
add rbx, 1 ; We only get to this line if the jump is not executed

.jumpToHere
  ; do some code
```

<details>
<summary><i>In this example, will the jump be executed?</i></summary>

<br />
<i>The jump <strong>will</strong> be executed, because the value of <code>rax</code> (<code>2</code>) is less than the value of <code>rbx</code> (<code>4</code>).</i>

</details>

### Flags

When talking about conditional jumps, we should talk about flags. As we briefly mentioned, flags are stored in another special register, `eflags`, that we don't access directly. The flags get automatically set for us for many reasons, like when instructions perform arithmetic and logical operations, or when we use the `cmp` instruction.

There are 5 flags on an x86-64 processor, but let's talk about the zero flag, or `ZF`.

After an operation, if the result **is** `0`, the `ZF` flag gets set to `1`. If the result **is not** `0`, the flag gets set to `0`.

This might seem counter-intuitive, but when talking about the binary digits of `1` and `0`:

- `1` also stands for **true**
- `0` also stands for **false**

So if we're checking if the result of our operation is `0`, and that ends up being the case, that means that the `ZF` register being set to `1` is saying that it's **true** that our result is `0`.

For example, lets take the following instruction:

```asm
; X86-64 Intel Syntax Assembly
mov rax, 3;
add rax, 1;
```

_In assembly, we're adding `1` to the contents of the register `rax`. At the end of this, `rax` will contain the value `4`._

<details>
<summary><i>In this example, what do you think the value of the <code>ZF</code> flag will be?</i></summary>

<br />
<i>Since the result of the proceeding arithmetic operation was <code>4</code>, <code>ZF</code> is <code>0</code>.</i>
</details>
<br />

Another case:

```asm
; X86-64 Intel Syntax Assembly
mov rax, 1;
sub rax, 1;
```

_In assembly, we're subtracting `1` to the contents of the register `rax`. At the end of this, `rax` will contain the value `0`._

<details>
<summary><i>In this example, what do you think the value of the <code>ZF</code> flag will be?</i></summary>

<br />
<i>Since the result of the proceeding arithmetic operation was <code>0</code>, <code>ZF</code> is <code>1</code>.</i>
</details>

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/instructions/jumps.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Loop de Loop

Often in programming, we need to execute the same code over a set of values, or in a **loop**, changing something each time the loop runs.

This is best explained with an example. Like, what if we wanted to calculate the amount of possible numbers we could store in a **byte**?

As a reminder:
  - a bit has 2 possibilities, `1` or `0`
  - a byte is 8 bits
  - given that, $2^8$ is the number of possibilities you can store in a byte

So what would that look like in JavaScript?

```js
// JavaScript
const base = 2;
const exponent = 8;
let result = 1; // since our counter is starting at 0, we start our result at 2^0, which is 1

for (let counter = 0; counter < exponent; counter++) {
  result *= base;
}
```

We use a [`for` loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration) to make this work, which sets a counter variable to `0`. While our counter is less than our exponent (`8`), we continue looping. On each loop, we increment the counter by `1`.

Inside the loop, we take the result we're calculating, and we multiply it by our base (`2`). That would look like, on each loop:

1. `result = 1 * 2`, `result` is now `2`
1. `result = 2 * 2`, `result` is now `4`
1. `result = 4 * 2`, `result` is now `8`
1. `result = 8 * 2`, `result` is now `16`
1. `result = 16 * 2`, `result` is now `32`
1. `result = 32 * 2`, `result` is now `64`
1. `result = 64 * 2`, `result` is now `128`
1. `result = 128 * 2`, `result` is now `256`

So, a byte can hold 256 unique values! Neat! Now let's do this in assembly.

Assembly doesn't have `for` loops, but it _does_ have conditional jumps, as we've learned. With a little setup, we can use a conditional jump in the exact same way we use a for loop.

```asm
; X86-64 Intel Syntax Assembly
mov rax, 8 ; our exponent
mov rbx, 2 ; our base
mov rcx, 1 ; our result. since our counter is starting at 0, we start our result at 2^0, which is 1
mov rdx, 0 ; our counter

.calculatePower
  mul rcx, rbx       ; multiply our result by our base, save into rcx
  inc rdx            ; increment counter
  cmp rdx, rax       ; compare our counter with our exponent
  jl .calculatePower ; jump to the beginning of the loop if rdx < rax, since we still have more iterations to go

; once we've made it here, rcx contains our result (rbx^rax)!
```

See what we did there?

First we set up our "variables", just like in our JavaScript example. It appears that we have one extra variable, `rdx` (our counter), but the JavaScript example also defines a `counter` inside the header of the `for` loop.

Next, we made a label, which we will be able to jump back to. We do our multiplication math, just like in the JavaScript `for` loop. Then, we manually increment our `rdx` counter, which is happening in the JavaScript `for` loop header with `i++`.

Now we `cmp` compare our `rdx` counter with our `rax` exponent, which in the JavaScript example is `i < exponent`. As we recently learned, this sets our zero flag in the eflags register, which our conditional jumps then can look at. So if our `rdx` counter is less than (`jl`) the `rax` exponent, we jump back to `.calculatePower`. Wooooo!

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/instructions/conditionals.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## How It All Stacks Up

Computers allocate a chunk of memory to be the “stack”, a place where you can store bytes for later use. You can do 2 things with a stack:

1. **push** a value onto it, which goes on top of the previous values
1. **pop** a value off of it, which removes it from the top of the stack and puts it in a register

Need something at the bottom? Too bad! You gotta go through the top.

<p align="center">
  <br />
  <img alt="Pushing registers onto a stack one at a time, and popping them off in the opposite order" height="375" src="https://cdn.hackclub.com/019c1f07-3625-7f15-8d51-e1839d6da310/image.png">
  <br />
  <span>
    <em>
      Last in, first out!
    </em>
  </span>
</p>
<br />

In code, this looks like:

```asm
; X86-64 Intel Syntax Assembly
push rax
push rbx ; rbx is above rax
push rcx ; rcx is above rbx and rax
push rdx ; rdx is above rcx, rbx, and rax

; Pop them off in reverse
pop rdx ; rdx is at the top of the stack, pop it off first
pop rcx
pop rbx
pop rax
```

<br />

So now that we know what the stack is, let's talk about how it's working underneath. We have a special area of the memory sectioned off just for the values in the stack. The stack is accessed through a special register called the **stack pointer** (`%rsp`), which keeps track of the memory address that points to the top of the stack. So every time we `push` onto the stack, it automatically increments the pointer. Every time we `pop` off of the stack, it automatically decrements it.

The purpose of the stack is to store things for later. Now you might say, hey wait a minute, we use registers for that! And you'd be correct! However, we have a limited number of registers. Let's say we are doing some complicated math, and we need to store a few values away for a while while we work through a problem that uses different values. We can just `push` those values to save on the stack, and then when we're done with that math, we can `pop` them off and continue like nothing ever happened. Like this:

<br />

```asm
; X86-64 Intel Syntax Assembly
mov rax, 1
mov rbx, 2
mov rcx, 3
mov rdx, 4

; we want to calculate the sum of rax and rbx, but we don't want to lose the
; value that used to be stored in rax, so we push it onto the stack first.
push rax
add rax, rbx

; similarly, we want to calculate the sum of rcx and rdx without losing the
; value that used to be stored in rcx.
push rcx
add rcx, rdx

; at this point, the values in our registers look like:
;
; rax: 3 (1+2)
; rbx: 2
; rcx: 7 (3+4)
; rdx: 4
;
; and our stack looks like:
;
; 3 <--- the top of the stack
; 1

; ~~~
; imagine we do some cool stuff with the newly-calculated values in rax and rcx here.
; ~~~

; now that we're done working with these sums, let's restore rax and rcx to their old
; values, maybe so we can use them again for future calculations.
pop rcx ; we have to pop rcx first, since we pushed it last. Remember, the last item added to a stack is the first item that gets removed!
pop rax
```

<br />

Why do we use the stack instead of just throwing values into random spots in memory? Well, the operating system keeps track of what programs are using what memory, so if we wanted to pick a random spot in memory to throw a value into, we'd need to first ask the operating system for an unused block of memory to use. This would take a bunch of extra instructions, as our program communicates with the OS (and waits for the OS to run its own instructions before answering).

Using the stack is much faster, because the memory in the stack was already sectioned off at the beginning of the program. Because of that, we know it's always safe to throw values into, so we can use it without all the extra OS work.

<br />

---

> #### Sidenote:
>
> Ever heard of a stack overflow? Or perhaps [stackoverflow.com](https://stackoverflow.com/)? It's named after this stack right here! You don't need to know this for the purposes of this guide, but while we're here, an overflow can happen for many reasons. One reason could be caused by accidentally writing an infinite loop, where we have a loop somewhere that never gets exited, and let's say that loop adds things onto the stack. Eventually, our stack runs out of room, and bam! Stack overflow error.

---

<br />

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/instructions/functions.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Let's Get Functional

So now in assembly we can do a lot! We can save "variables", we can do math, we can jump around the code. But we don't have anything that resembles our dear friend, the [function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions). We can jump to a particular section of the code with `jmp` and other instructions like it, but when we're finished executing that area of code, we can't get back to where we were when we called that code!

<br />

```js
// JavaScript
let result = addNumbers();
result = doSomethingElse(result);

function addNumbers() {
  return 3 + 1;
}

function doSomethingElse(arg) {
  return arg + 1;
}
```

<br />

In JavaScript, we could do something like call a function, and then once it's finished, it will automatically go back to where that function was called, and continue executing the program.

In assembly, we don't have actual functions, but we can simulate them pretty well - enter the `call` and `ret` instructions.

<br />

```asm
; X86-64 Intel Syntax Assembly
call .addNumbers
call .doSomethingElse

.addNumbers
  mov rax, 3
  add rax, 1
  ret

.doSomethingElse
  add rax, 1
  ret
```

<br />

We can think of our labels as our function names. We don't have the ability to pass in arguments to our labels the same way that we can in JavaScript functions, but we do have registers we can use! So here, we're using `rax` to hold our ["return" value](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Return_values) from each "function".

Our first instruction is the `call` instruction. We're calling the `.addNumbers` label, which jumps us down to the first instruction inside of the `.addNumbers` label, `mov rax, 3`.

Remember our **instruction pointer**? As a reminder, it's a register that the CPU uses to keep track of which instruction it's fetching data for. The instruction pointer contains the memory address of the instruction currently being executed.

When we use the `call` instruction, it's similar to a jump (`jmp`) instruction, but it's actually doing multiple things underneath:

1. It **pushes** what would have been the next instruction onto something called the **stack**.
1. It then updates the instruction pointer to point at the memory address of the first instruction inside of the `.addNumbers` label.

Let's hand-wave the pushing onto the stack for now, as we'll talk about that in the next section. What you need to know right now is that it is saving where we currently are in memory for later.

At the end of our "function", we call `ret`, short for return. If you haven't guessed already, this returns us back to the next instruction after our original `call`!

It does this by **popping** our previous memory address off of the stack and into the instruction pointer.

Now we can simulate functions! This is actually what C functions end up compiling down to in assembly. If it's good enough for C, it's good enough for me!

Let's get back to the stack. What the heck is this pushing and popping business?

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/instructions/loops.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## How Conventional

When I was learning this, I was like wow - we have a lot of places we can save things! We have a bunch of general-purpose registers we can use, and we have access to the stack. How do I know what to choose and when?

Every assembly language has its own set of **conventions** that dictate where a program expects things to be.

Let's take this JavaScript code, for example, where we're doing our handy dandy slope-intercept equation that we used earlier.

<p align="center">
  <br />
  <img alt="A graph with a straight line through the middle" height="200" src="https://cdn.hackclub.com/019c1ebe-c2df-7106-9b2f-081fb16d4c5a/image.png">
  <br />
</p>
<p align="center">
  <span>
    $y = mx + b$
  </span>
</p>
<br />

```js
// JavaScript
const y = getSlopeIntercept(3, 5, 2);

function getSlopeIntercept(m, x, b) {
  return m * x + b;
}
```

<br />

This code has a few things going on! We have three **arguments**, and we have a **return value**.

So far, we've been throwing everything into random general purpose registers (usually `rax` - `rdx`). Let's talk about some basic [conventions in x86-64](https://en.wikipedia.org/wiki/X86_calling_conventions#List_of_x86_calling_conventions):

1. Arguments get pushed on the stack to "pass" into the "function"
1. Arguments get popped off the stack and into registers to access inside of our "function"
1. "Return" values get saved in `rax`
1. General purpose registers can be "callee-owned" or "caller-owned" (more on this later)

<br />

```asm
; X86-64 Intel Syntax Assembly
push 3 ; m
push 5 ; x
push 2 ; b

; The stack is now (top) b, x, m (bottom)

call .getSlopeIntercept ; after this call, rax will contain our return value (17)

.getSlopeIntercept:
  ; arguments are popped in reverse order they were pushed on
  pop r8 ; b
  pop r9 ; x
  pop r10 ; m
  ; registers r8-r10 are "callee-owned"

  mul r10, r9
  add r10, r8

  ; return values go into rax
  mov rax, r10

  ret
```

<br />

### Caller-owned vs Callee-owned

General purpose registers have a convention where they're marked as **caller-owned** or **callee-owned**. This refers to whether or not the caller is expected to overwrite the values in a given register.

<br />

```asm
; X86-64 Intel Syntax Assembly
.fizz ; caller
  call .buzz ; callee
```

<br />

Let's take this code for example, where the function `fizz` calls function `buzz`. In this case, we refer to `fizz` as the **caller** and `buzz` as the **callee**. With this in mind:

- If a **caller** wants to use a **caller-owned register**, it's able to do so freely!

- If a **caller** wants to use a **callee-owned register**, they are responsible for saving its value by pushing it onto the stack before calling the callee. Otherwise, this register can be overridden by the callee, which will cause the caller to lose the value.

Let's take the **callee-owned** register `rax` for example, which is traditionally used for return values:

<br />

```asm
; X86-64 Intel Syntax Assembly
.fizz ; caller
  mov rax, 1 ; We're using rax to save a value in .fizz
  push rax ; Save rax value since it's callee-owned and .buzz can overwrite it
  call .buzz
  mov rbx, rax ; Save .buzz return value into new register
  pop rax ; Retrieve our rax value that we pushed on the stack previously
  ret

.buzz ; callee
  mov rax, 2 ; Use our callee-owned rax register to return a value
  ret
```

<br />

In contrast,

- If a **callee** wants to use a **caller-owned register**, they must first save its value by pushing it onto the stack. Then, before the callee returns, they must restore the register to its original value by popping it off the stack and back into the register.

- If a **callee** wants to use a **callee-owned register**, it's able to do so freely!

Let's take the **caller-owned** register `rbx`, for example:

<br />

```asm
; X86-64 Intel Syntax Assembly
.fizz ; caller
  mov rbx, 1 ; Use a caller-owned register to store a value
  call .buzz
  add rbx, 3 ; We can expect our previous rbx value to be there and do whatever we want with it
  ret

.buzz ; callee
  push rbx ; Save caller-owned register value so we don't overwrite it
  mov rbx, 2 ; Do whatever code we want to do with rbx, this example is contrived
  pop rbx ; Return caller-owned register value for caller to use
  ret
```

<br />

---

<br />

If this is overwhelming, that's totally OK! I am still overwhelmed by it. That being said, you don't have to memorize or even know any of these conventions to write assembly. These are just good things to keep in mind if you're writing larger assembly programs, or you're collaborating with other people on writing assembly. When I was learning, I just used whatever registers I wanted, which is totally valid for you to do as well!

It's important to note that **these conventions aren't actually enforced anywhere**. Nothing is stopping your assembly code from modifying any of the general purpose registers, and sometimes breaking these conventions can allow you to write faster programs that can do the same work in fewer instructions. It's one of the things that can make assembly even faster than C!

The C compiler follows these conventions _all_ the time, even when it could safely skip them to make things faster. You're a human being, which means you're much smarter than any compiler, so you can identify places where it's safe to break these conventions in order to save unnecessary instructions, and end up writing code that's faster than anything a compiler could write. Isn't that cool?

However, if you break these conventions too often, you'll end up overwriting values by mistake and causing bugs that are hard to track down. If you follow these conventions the majority of the time, your assembly code will have fewer bugs and will be much easier to follow.

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/instructions/stack.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>
