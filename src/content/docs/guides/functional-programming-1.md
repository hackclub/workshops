---
title: "Functional Programming with JS (Part 1)"
description: "Learn the basics of functional programming with JS!"
type: workshop
authors:
  - { name: "bajpai244", github: "bajpai244" }
source: "https://workshops.hackclub.com/functional_programming_1/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["JavaScript"]
difficulty: beginner
time: "20 minutes"
imported: true
last_checked: 2026-12-19
---

Welcome to the workshop. This is part 1 of the functional programming with js series, this workshop will discuss what is functional programming, why we need it?, and the basics of functional programming.

This workshop will serve as an introduction to the upcoming parts of this series.

<img alt="Functional Programming Intro" src="https://cdn.hackclub.com/01a28feb-0032-73c5-9529-981b685bb694/0image.png" width="400px" />

This workshop should take around **_20 minutes_** to complete.

## Prerequisites

The workshop is for anyone familiar with:

- Javascript
- General programming concecpts

<img src="https://cdn.hackclub.com/01a28feb-027f-734c-9dce-1d9e555e42c0/0image.png" alt="jsimage" />

You don't need to be a Guru in these topics, a basic understanding of them is more than enough!

## What is functional programming?

Okay, so you have been coding for a pretty long time and you have been hearing people talk about this mysterious beast called functional programming.

Do you wonder what it is? let me provide a simple and clear definition of functional programming for you.

<img src="https://cdn.hackclub.com/01a2b488-9226-7a8d-b0e0-113fd1a350be/giphy.gif"  alt="what is it GIF"/>

Functional programming is a way of writing your programs ( a paradigm ) so that your code is:

- Clean
- Readable
- Less Error-Prone
- Easy to Debug

## Why should I even learn functional programming?

To start with something, we deep down need a reason to get ourselves going. So, let me tell you why you need to learn functional programming.

<img src="https://cdn.hackclub.com/01a2b488-9e79-75db-986f-7def7e666b25/giphy.gif" alt="tell me why gif" width="" />

We all write code and often find ourselves in messy situations. Like, we don’t understand what the flow of the program is, how is it even working, debugging almost kills most of our time.

The reason why these things happen is that we lack a paradigm for our programming style. A paradigm brings order to our programming, making our programming style more predictable, easy to debug, and easy to share.

<img src="https://cdn.hackclub.com/01a2b488-a7bc-7c2c-8edf-8e2a2ed92c69/giphy.gif" alt="I get if GIF" width="" />

There are many programming paradigms like Imperative programming, Object-Oriented Programming, Functional Programming, etc.

<img src="https://cdn.hackclub.com/01a28feb-04e7-75ab-839f-2cc5c3f8e003/0image.png" alt="different types of programming languages image" width="400px" />

People advocate their love for different programming paradigm and so do I. Functional Programming is my favorite as it offers a cleaner and a smaller codebase and offers great predictability of code!

## Let’s take the plunge!

Now, you finally know why you need to learn this programming paradigm so let’s take a deep plunge into the realm of functional programming!

<img src="https://cdn.hackclub.com/01a2b488-b41f-740d-8aff-6ca77cf4926e/giphy.gif" alt="plunge gif" width="" />
<br/><br/>

## Functional programming is based on Lambda Calculus (λ)

[Lambda calculus](https://en.wikipedia.org/wiki/Lambda_calculus) is the mathematical foundation on which the functional programming paradigm is built. We don’t need to understand its mathematical implication although.

<img src="https://cdn.hackclub.com/01a28feb-07bc-7d3f-aa13-7b5d48979375/0image.png" alt="Lambda Symbol Image" width="400" />

The reason I am telling you about it is a lot of time functional programming is accompanied by the Lambda Symbol (λ) and this Lamda basically represents the fact that it is based on lambda calculus (see, now you know it!).

## What makes a language a Functional Programming language?

There is no single feature that makes a language functional. Many languages, including JavaScript, support functional programming styles. [Higher-order functions](https://medium.com/javascript-scene/higher-order-functions-composing-software-5365cf2cbe99)—functions that accept or return other functions—are one useful tool for this style.

## What are higher order functions?

Higher-order functions are functions that can either or both take a _function as a parameter ( i.e argument ) or can return a function._

<img src="https://cdn.hackclub.com/01a28feb-0a48-7d28-898c-29af78f6a110/0image.png" alt="Higher order function Image" width="450px" />

JavaScript supports higher-order functions, so you can use functional programming techniques in it.

## Functional style and loops

Functional programming does not prohibit loops. A functional style often favors transforming data with functions such as `map`, `filter`, and `reduce`, or using recursion, instead of changing loop variables and state directly.

<img src="https://cdn.hackclub.com/01a2b488-bbd9-7c4e-a990-6fbfe1409300/giphy.gif" alt="What do I do then GIF" width="" />
<br/><br/>

### So, what do I use instead of loops then?

 Higher-order functions and recursion are common alternatives to explicit loops. They are useful when they make a transformation clearer; a loop can still be appropriate when it is easier to understand.

 <img src="https://cdn.hackclub.com/01a28feb-0cc3-7af4-a93f-97104a188be4/0image.png" alt="programming without loops image" width="400px" />

 JavaScript's array methods let us write this style without an extra library. The next part of this workshop introduces Ramda as an additional set of functional helpers.

 Let me give you an example of what it will look like, these topics are discussed in details in the latter part of this series, this example will be more than enough to show you how clean functional programming can make your code look.

The below is a program to print squares of elements of an Array, it is implemented via loops.

 ```js
/* Program to print square of number via loops */

const numbers = [1, 2, 3, 4, 5]
const squares = []  // will store the squares of the numbers of array numbers
let i;

for (i = 0; i < numbers.length; i++) {
    squares[i] = numbers[i] * numbers[i]
}

for (i = 0; i < squares.length; i++) {
    console.log("The square of",numbers[i],"is =",squares[i])
}

 ```
The below is a program to print squares of elements of an Array, it is implemented via functional programming.

 ```js
/* Program to print square of number via functional programming */

const numbers = [1, 2, 3, 4, 5]

const squares = numbers.map(ele => ele * ele) // stores the squares of the numbers of array numbers

squares.forEach((square, i) =>
    console.log("The square of", numbers[i], "is =", square))

```
### What is map and foreach doing here?

`map` transforms each array element into a new value, while `forEach` runs a callback for each element. Both accept functions as arguments, so they are higher-order functions. They are useful alternatives to some loop-based code, though they do not make every loop unnecessary.

## Pure functions

In simple terms, a pure function returns the same result for the same inputs and has no observable side effects. It does not read or change mutable state outside its inputs.

<img src="https://cdn.hackclub.com/01a28feb-0f3d-70d2-8dbb-5df0a958bb22/0image.png" alt="Pure functions image" width="500px" />

Functional programming often favors pure functions because they are easier to reason about and test. Programs can still use state and side effects, usually at clearly defined boundaries such as user input, network requests, and output.

## Immutable data

Functional programming often favors immutable data: rather than changing an existing value, a transformation returns a new value.

<img src="https://cdn.hackclub.com/01a28feb-11f4-7ae0-ab23-3f01604bc6af/0image.png" alt="Immutablity Image" width="450px" />

This leaves the original input unchanged. The next parts of this series show examples of this pattern.

## Managing side effects

Changing state outside of a function is referred to as a side effect.

<img src="https://cdn.hackclub.com/01a28feb-1466-723e-ad1f-df8c7f6a72b5/0group_5.png" alt="no side-effects image" width="500px" />


Functional style tries to keep side effects explicit and limited, rather than claiming that a whole program can never have them. Programs still need effects such as reading input, writing output, and making network requests.


## What is Ramda?

[Ramda](https://ramdajs.com/) is a functional programming library for Javascript that we will use throughout this series to implement functional programming in Javascript.

<img src="https://cdn.hackclub.com/01a28feb-16e8-782b-9a5b-dda2b05da052/0image.png" alt="Ramda replacement" width="500px" />

## Introduction ends here!

Yes, this was your introduction to the most atomic concepts of functional programming. We are ending this part here so that we don’t throw up a huge chunk of knowledge to you that you can’t digest. We want to go slow and steady so that the knowledge we provide is sustainable for a longer duration.

<img src="https://cdn.hackclub.com/01a2b488-d808-7566-9e8c-bbac5d2e0c72/giphy.gif" alt="you did it" width="350px" />

The next part of this series will start with the programming part, there you will learn many new concepts ( and also the already discussed one ), and will learn how to implement them in Javascript.

## Move to the next workshop!

Now, the introduction is complete and I would strongly suggest moving to the next part of this series. If, it is not available yet then wait for a day or two and it will be there. Thanks for taking the first step towards becoming a functional style programmer!

<img src="https://cdn.hackclub.com/01a2b488-e31e-7d50-8b3d-36f400b6ddf3/giphy.gif" alt="here I come GIF" width="" />
