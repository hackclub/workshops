---
title: "Some Assembly Required 2: Number Systems and Logic"
description: "Decimal, binary, hexadecimal and boolean logic for low level programming."
type: guide
authors:
  - { name: "Jessica Card" }
  - { name: "Javier Zaleta Martínez" }
  - { name: "Belle" }
  - { name: "Hack Club contributors" }
source: "https://github.com/hackclub/some-assembly-required/blob/main/guide/math/number-systems.md"
topics: [Software]
category: "How computers work"
order: 12
languages: ["Assembly"]
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
license: "CC BY-SA 4.0, code MIT"
---

## The Math Section

So far with learning about CPUs and assembly, we haven't actually needed to dive into any big math concepts! However, for deeper understanding of how our computers are working, there are some fundamentals worth talking about.

Like, how numbers are made up. There, I said it.

But really, the numbers you and I think about, (1, 2, 3, etc.) are symbols that we have created in order to represent the things we see around us. We most commonly represent these numbers in something called **base 10**, meaning we have 10 digits to represent our numbers.

<p align="center">
  <br />
  <img alt="Two hands with the fingers numbered from 0 to 9" height="250" src="https://cdn.hackclub.com/019c1f10-dc0c-7835-8d33-037acf5c9209/image.png">
  <br />
  <span>
    <em>
      Why 10? Well, it's because we have 10 fingers!
    </em>
  </span>
</p>
<br />

### Decimal (Base 10)

Base 10, also known as decimal, is something called a number system. The most common way we refer to numbers is in base 10, and it means that we have 10 digits we can use to represent any number.

Those digits are 0 - 9. So, what happens when we run out of digits? We shift over to the left by 1 place, and we start all over again. For example:

```js
  0
  1
  2
  3
  4
  5
  6
  7
  8
  9
 10 // Note that we shifted over by 1 place
 11
 12
...
 98
 99
100 // Note that we shifted over by 1 place
101
102
...
108
109
110 // Since we ran out of digits in the "ones" place, we increment the "tens" place and start the "ones" place over
111
```

This looks obvious to you, I know. We all do this without thinking about it. But how it works is important, because as I'm sure you've guessed, there's more than one number system. You've actually been hearing about one a lot throughout this guide. Remember all of our **1**s and **0**s we've been talking about?

### Binary (Base 2)

It's helpful to be able to decode binary when we're talking at this low of a level. You and I know how to communicate in base 10, but binary is base 2, which is what the computer understands.

As we already know with binary, there are only two digits represented: **0** and **1**. Now, what's nice about number bases is they all work the same way. Once we run out of digits, we shift over by one place. So let's try it out:

```js
0; // 0
1; // 1
10; // 2 - Note that we shifted over by 1 place
11; // 3
100; // 4 - Note that we shifted over by 1 place
101; // 5
110; // 6 - Since we ran out of digits in the "ones" place, we increment the "twos" place and start the "ones" place over
111; // 7
```

<details>
<summary><i>Given this pattern we're seeing, what will 8 be in binary?</i></summary>
<br />
<i>Since we've run out of digits to use, we have to shift 1 place over. 8 in binary is `1000`.</i>
</details>

So if we follow this simple pattern, we can count up our numbers without too much hassle.

But, let's say we need to read a random number in binary, like `10011`. We wouldn't want to have to count up to that number to figure out what it is. Let's talk about some rules that can help us figure out what that number adds up to in base 10.

Going from right to left, each digit is the value of the digit (`0` or `1`) times **2** to the power of the position of the digit. This is because, if you recall, we're working in **base 2**. That means 2 is the base of our equation!

So let's try this out. `10011` would translate to, from right to left:

- $1 * 2^0 = 1$
- $1 * 2^1 = 2$
- $0 * 2^2 = 0$
- $0 * 2^3 = 0$
- $1 * 2^4 = 16$
- $1 + 2 + 0 + 0 + 16 = 19$

So `10011` equals **19** in base 10!

Now, for those extra credit readers, you could try calculating `1011001` into base 10 on your own if you're so inclined.

<details>
<summary><i>What is <code>1011001</code> in base 10?</i></summary>
<br />
<i>
As a reminder, we're calculating from right to left.

- $1 * 2^0 = 1$
- $0 * 2^1 = 0$
- $0 * 2^2 = 0$
- $1 * 2^3 = 8$
- $1 * 2^4 = 16$
- $0 * 2^5 = 0$
- $1 * 2^6 = 64$
- $1 + 0 + 0 + 8 + 16 + 0 + 64 = 89$

So `1011001` is 89 in base 10.
</i>

</details>

Congratulations, you smartie you! You officially know how to read binary!

### Hexadecimal (Base 16)

Here's a fun fact for you: any number can technically be a base. We'll only be talking about one more base, which is base 16. Base 16 is also known as hexadecimal and commonly shortened to hex.

We're going to talk about hex because binary is often shortened to hex. This is because, when we're talking about the size of registers, we can easily substitute binary with hex to make everything shorter and easier to read. For example, on a 64-bit machine, a register might look like:

```
10000001 00010011 00000000 11110000 10101000 11000111 01111101 00000001
```

The same numbers in hex would end up looking like:

```
81 13 00 FO A8 C7 7D 01
```

_Whoa whoa whoa. Now wait a minute. Why are there letters?_

Well, we have to remember - our base is 16. That means we have 16 digits to represent our numbers. Those digits are:

```js
0;
1;
2;
3;
4;
5;
6;
7;
8;
9;
A; // 10 - In base 10, we'd have to shift over because we run out of digits. In base 16, we have more digits to use!
B; // 11
C; // 12
D; // 13
E; // 14
F; // 15
```

So those letters map to numbers!

So what would happen if we went past 15? We do the same thing we did before - shift over by 1 and start over. Let's try it out.

```js
...
 8
 9
 A // 10
 B // 11
 C // 12
 D // 13
 E // 14
 F // 15
10 // 16 - Note that we shifted over by 1 place
11 // 17
12 // 18
13 // 19
14 // 20
15 // 21
16 // 22
17 // 23
18 // 24
19 // 25
1A // 26
1B // 27
1C // 28
1D // 29
1E // 30
1F // 31
20 // 32
...
```

It's really weird, I know. Your brain _wants_ to parse it as decimal, or base 10. But since the math behind the base is completely different, numbers that look like something in base 10 mean completely different things in base 16!

---

Let's calculate our binary to hex example from above into decimal. For a reminder, our binary was:

```
10000001 00010011 00000000 11110000 10101000 11000111 01111101 00000001
```

And our hex digits are:

```
81 13 00 FO A8 C7 7D 01
```

This part works the same as the binary part, but with 16 as our base instead of 2. So let's take one of our bytes from above, `7D`, as an example. We're going to go from right to left, just like in our binary example. You can also think of it as least significant digit to most significant digit, just like in decimal.

Our number is **7D**.

- $D$ maps to $13$
  - $13 * 16^0 = 13$
- $7$ maps to $7$
  - $7 * 16^1 = 112$
- $13 + 112 = 125$

So **7D** is **125** in base 10!

---

Want a challenge? Try converting hexadecimal number `B1` to base 10!

<details>
<summary><i>What's <code>B1</code> in base 10?</i></summary>
<br />
<i>

As a reminder, we're calculating from right to left.

Our number is $B1$.

- $1$ maps to $1$
  - $1 * 16^0 = 1$
- $B$ maps to $11$
  - $11 * 16^1 = 176$
- $1 + 176 = 177$

So `B1` is 177 in base 10.
</i>

</details>

---

<br />

You'll often see hex numbers associated with assembly, registers, and even in higher level concepts like [hex color codes](https://www.color-hex.com/). Now you have the tools you need to recognize these numbers and decode them!

For more number system goodness, check out [this site](https://www.mathsisfun.com/binary-number-system.html) for more information and an animated explanation.

<br />

---

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/writing-code/uppercaser.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>

## Boolean logic

If you've done a bit of programming, you've probably seen the word **boolean** before. Boolean is a very cute word for a very simple concept! A boolean is something that can only have one of two values:

- true
- false

True or false can also be represented with numbers: **1** for true, **0** for false. We've dabbled in this concept a bit in previous sections, but it's an important foundational concept for what's happening physically inside the CPU.

Since we represent data in the physical world with the **inclusion** or **absence** of electrical signals, we can use something called **boolean functions** to calculate the results of simple conditional statements like `b && c` or `!a`.

Why would we ever use this? Great question! Let me let you in on another secret.

Remember earlier, how we learned that all code has to end up as numbers for the computer to understand it?

Well that's because your computer is running those numbers through these logical operations. **Every single one.** The numbers are represented by electrical signals, and those electrical signals are passed through physical pieces of hardware that perform these boolean functions and send out new electrical signals representing their results.

All the math your processor can do, it's done by combining a few of these operations together. So you send it some electrical signals, it goes through a few of these hardware "logic gates", in the physical form of transistors, and BAM! You have an answer at the end. You combine a bunch of these small answers through more transistors, and then you have a larger answer! This is how math ends up being done, and how data ends up getting stored.

Let's walk through these logical operations, they're actually quite simple!

### AND

<img alt="The symbol of an AND gate" height="75" src="https://cdn.hackclub.com/019c1f0b-6e97-7ace-b6c6-310850c1675d/image.png">

This image is a representation of an <code>AND</code> logic gate, where the inputs are the wires on the left and the result is the wire coming out of the right.

`AND` is always false unless both inputs are true.

| In  | Out |
| --- | --- |
| 00  | 0   |
| 10  | 0   |
| 01  | 0   |
| 11  | 1   |

### OR

<img alt="The symbol of an OR gate" height="75" src="https://cdn.hackclub.com/019c1f0c-1108-7872-b9c1-f4b38aa9a722/image.png">

`OR` is always true unless both of the inputs are false.

| In  | Out |
| --- | --- |
| 00  | 0   |
| 10  | 1   |
| 01  | 1   |
| 11  | 1   |

### NOT

<img alt="The symbol of a NOT gate" height="75" src="https://cdn.hackclub.com/019c1f0c-be6a-7e47-9bb5-8f669741746a/image.png">

`NOT` only requires a single input, and it flips the input.

| In  | Out |
| --- | --- |
| 0   | 1   |
| 1   | 0   |

### NAND

<img alt="The symbol of a NAND gate" height="75" src="https://cdn.hackclub.com/019c1f0d-6828-78ef-a0b5-4925ff12e328/image.png">

`NAND` is always true unless both inputs are true. `NAND` is the opposite of `AND`.

| In  | Out |
| --- | --- |
| 00  | 1   |
| 10  | 1   |
| 01  | 1   |
| 11  | 0   |

<br />

---

> **NAND is special**
>
> Here's a fun fact: You only need the NAND gate (AND gate followed by NOT) to do every single possible logic operation ever.
>
> That means that every possible logic circuit can be made to use only NAND! In fact, a physical NAND transistor takes up less area than an AND transistor. To make an AND, you'd actually make a NAND and then invert the output. Check out the free course [From Nand2 to Tetris](https://www.nand2tetris.org/) to build an entire computer system using just these principles.

---

<br />

### NOR

<img alt="The symbol of a NOR gate" height="75" src="https://cdn.hackclub.com/019c1f0e-2319-7eee-9a37-29d57e3c94d0/image.png">

`NOR` is always false unless both inputs are false. `NOR` is the opposite of `OR`.

| In  | Out |
| --- | --- |
| 00  | 1   |
| 10  | 0   |
| 01  | 0   |
| 11  | 0   |

### XOR

<img alt="The symbol of an XOR gate" height="75" src="https://cdn.hackclub.com/019c1f0f-6f72-7896-815c-46bd74978061/image.png">

`XOR` is true if the inputs are different, false if they're the same.

| In  | Out |
| --- | --- |
| 00  | 0   |
| 10  | 1   |
| 01  | 1   |
| 11  | 0   |

### XNOR

<img alt="The symbol of an XNOR gate" height="75" src="https://cdn.hackclub.com/019c1f0f-e9bf-7bdb-a885-783e5f242fac/image.png">

`XNOR` is true if the inputs are the same, false if they're different. `XNOR` is the opposite of `XOR`.

| In  | Out |
| --- | --- |
| 00  | 1   |
| 10  | 0   |
| 01  | 0   |
| 11  | 1   |

### Adding Numbers

Now that you know about all the different boolean functions, check this out!

<p align="center">
  <br />
  <img alt="An adder: A, B and carry in go through XOR, AND and OR gates to a sum and a carry out" height="250" src="https://cdn.hackclub.com/019c1f0e-c583-72c2-a7de-7f4f72b0394f/image.png">
</p>
<br />

This diagram shows how all the boolean functions we learned about above can be combined together to form a circuit that adds two numbers together. There is an actual piece of physical hardware inside the CPU you're using right now that is structured just like this!

Now, this is a diagram that I myself don't fully understand, but what it represents is very important: your CPU isn't doing anything magical when it does "smart" things like adding numbers together, it's just chaining together really simple boolean functions to calculate more complicated results.

---

> After reading this section, if you want to play around with linking logic gates, check out [LogicLights](https://logiclights.vercel.app/) by [Hack Clubber](https://hackclub.com/) [@pranav](https://github.com/pranavnt)!

---

<br />

<a href="https://github.com/hackclub/some-assembly-required/blob/main/guide/math/number-systems.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png">
    <img alt="A blue Back button" align="left" width="70" src="https://cdn.hackclub.com/019c1b78-0beb-7c82-9479-51e12c90a5b4/image.png" />
  </picture>
</a>
