---
title: "Battleship"
description: "Create a Battleship guessing game with C#!"
type: workshop
authors:
  - { name: "JakeGerber", github: "JakeGerber" }
source: "https://workshops.hackclub.com/battleship/"
license: "CC BY-SA 4.0"
topics: [Games]
category: "Games in the terminal"
languages: ["C#"]
difficulty: beginner
time: "1.5 hours"
thumbnail: "https://cdn.hackclub.com/01a28fe8-09aa-7b91-b9f2-9222e9a150a9/0screenshot__1442_.png"
imported: true
changed: improved
---

<img src="https://cdn.hackclub.com/01a28fe8-09aa-7b91-b9f2-9222e9a150a9/0screenshot__1442_.png" width="380" alt="Battleship Guessing Example">

In this workshop, we'll write a one-player guessing game in C#. The computer hides a ship three squares long on a six-by-six board. Can you find it?

<img src="https://cdn.hackclub.com/01a2b487-4abe-7fdd-8d8e-4dca13ae7aca/tenor.gif" width="400" alt="Battleship Gif">

## Getting started

We're writing this in C#. [Set up a C# project](/docs/place-to-code/#c) first: it takes a few minutes, and gives you a `Program.cs` file to write your code in.

Don't worry if you've never written C# before. As long as you've written code in most languages before, you'll be able to easily pick it up!

## Initializing the Board

<img src="https://cdn.hackclub.com/01a2b487-4d4f-7bda-b859-516d1983ab5c/200.gif" width="400" alt="Spongebob Gif">

Replace everything in `Program.cs` with this:

```csharp
using System;

class MainClass {
    static void Main(string[] args)
    {
    }
}
```

Let's start by creating two [2D arrays](https://docs.microsoft.com/en-us/dotnet/csharp/programming-guide/arrays/multidimensional-arrays) of characters.

```csharp
static void Main(string[] args)
{
    char[,] actualBoard = new char[6, 6];
    char[,] board = new char[6, 6];
}
```

`actualBoard` refers to the answer key, and `board` refers to the user guessing board.

Next, create two for loops, one nested within the other, that loops through each square of the board.

```csharp
static void Main(string[] args)
{
    //Previous code would be here.
    for (int i = 0; i < board.GetLength(0); i++)
    {
        for (int x = 0; x < board.GetLength(1); x++)
        {
            board[i, x] = '.';
            actualBoard[i, x] = '.';
        }
    }
}
```

Inside these loops, we set the value of every piece of both boards to a dot. This represents an empty space (like the water in Battleship).

Next, after both for loops complete, create a new [Random](https://learn.microsoft.com/en-us/dotnet/api/system.random) object.

```csharp
static void Main(string[] args)
{
    //Previous code would be here.
    Random random = new Random();
}
```
`Random` is a class in .NET that lets us easily generate random values. Soon, we're going to use this for the random ship placement.

## Ship Placement

<img src="https://cdn.hackclub.com/01a2b487-4e58-7230-a99c-d2a2c153f7d0/giphy.gif" width="400" alt="Homer Simpson Gif">

Time to place the ship on the board. But where is the ship going to be placed? Well, this is where the `Random` object we created earlier comes in handy. Under all of the code you just wrote, but still in the `Main` function, add:

```csharp
static void Main(string[] args)
{
    // The code we already wrote would be here.

    //horizontal vs vertical
    int dir = random.Next(0, 2);
}
```

`random.Next(0, 2)` returns 0 or 1. The first number is included and the upper limit is excluded. We’ll use 0 for a vertical ship and 1 for a horizontal one.

### Vertical placement

Let's write some code that handles the random value we just generated.

```csharp
static void Main(string[] args)
{
    // The code we already wrote would be here.

    // vertical ship
    if (dir == 0)
    {
        int x = random.Next(0, 4);
        int y = random.Next(0, 6);

        actualBoard[x, y] = 'X';
        actualBoard[x + 1, y] = 'X';
        actualBoard[x + 2, y] = 'X';
    }
}
```

The first index is the row and the second is the column. A vertical ship stays in column `y` and occupies rows `x`, `x + 1` and `x + 2`. Starting at row 3 puts the last piece in row 5, the last row on the board. That’s why the upper limit for `x` is 4.

### Horizontal placement

Now handle the other value of `dir`.

```csharp
static void Main(string[] args)
{
    // The code we already wrote would be here.

    // vertical ship
    if (dir == 0)
    {
        //Code we just wrote.
    }
    // horizontal ship
    else if (dir == 1)
    {
        int x = random.Next(0, 6);
        int y = random.Next(0, 4);

        actualBoard[x, y] = 'X';
        actualBoard[x, y + 1] = 'X';
        actualBoard[x, y + 2] = 'X';
    }
}
```

A horizontal ship stays in row `x`. This time the column changes, so we limit `y` to starting positions 0 through 3.

### Ending Statements

After both if statements, add:

```csharp
static void Main(string[] args)
{
    // The code we already wrote would be here.

    int shipPieces = 3;
    int shipHits = 0;
    int guesses = 0;
}
```

Here, we're creating 3 integer variables to track the ship pieces, the ship hits, and the guesses. We'll use these when the user starts guessing.

## Guessing

<img src="https://cdn.hackclub.com/01a2b487-5501-79fd-86a7-07597d910f46/source.gif" width="400" alt="Simpsons Guessing Gif">

Guessing is the main part of this game. So, let's add that functionality!

Under the code you just wrote, at the bottom of the `Main` method, add an infinite `while` loop:

```csharp
static void Main(string[] args)
{
    //What we already wrote.

    while (true)
    {
    }
}
```

Inside the `while` loop, add a [`try-catch` block](https://www.w3schools.com/cs/cs_exceptions.asp):

```csharp
while (true)
{
    try
    {
    }
    catch
    {
        Console.WriteLine("Bad input.");
    }
}
```

This try-catch block will catch bad inputs that cause errors. If we don't include this, then our program will break if a user enters something invalid!

### User Input

Inside the `try` block, let's add a way for the program to accept user input and make a guess.

Start by calling the `drawBoard()` function. We haven't written this function yet, but we will in a bit, so don't worry :)

```csharp
try
{
    drawBoard(board);
}
```

Then, add the following lines:

```csharp
try
{
    drawBoard(board);
    Console.Write("Enter a letter: ");
    string rowLetter = Console.ReadLine();
    rowLetter = rowLetter.ToUpper();
    int row = 0;
}
```

This code:

- Prompts the user for input
- Uses `Console.ReadLine()` to accept user input
- Converts their letter to uppercase
- Initializes an integer variable called `row` and sets it to 0. We'll use this variable in a moment.

Next, add the following 3 lines:

```csharp
try
{
    drawBoard(board);
    Console.Write("Enter a letter: ");
    string rowLetter = Console.ReadLine();
    rowLetter = rowLetter.ToUpper();
    int row = 0;

    Console.Write("Enter a number: ");
    string columnInput = Console.ReadLine();
    int col = Int32.Parse(columnInput)-1;
}
```

These lines:

- Prompt the user for a number
- Accept their input
- Parse the integer (by default, console input is a string, so we want to convert it to an integer type)
- Subtract 1 so that its placement on the board can be more accurate. (The first index of an array is 0, so if we didn't do this, the user's guess would be 1 off)

### Letter Input to Number

At first, we asked the user for a letter. But we can't input a letter into our 2D array. So, we'll need to convert the letters to row numbers.

At the bottom of the `try` block, add:

```csharp
try
{
    //What we just wrote is here.

    if (rowLetter == "A")
    {
        row = 0;
    }
    else if (rowLetter == "B")
    {
        row = 1;
    }
    else if (rowLetter == "C")
    {
        row = 2;
    }
    else if (rowLetter == "D")
    {
        row = 3;
    }
    else if (rowLetter == "E")
    {
        row = 4;
    }
    else if (rowLetter == "F")
    {
        row = 5;
    }
    else
    {
        throw new FormatException();
    }
}
```

Rows A–F map to indices 0–5. Any other letter triggers the `catch` block so it won’t be mistaken for A.

### Checking Guess

Was the user's guess correct? Let's write some code to find out.

```csharp
try
{
    //Previous code would be here.
    if (board[row, col] == '.')
    {
        guesses++;
        if (actualBoard[row, col] == 'X')
        {
            board[row, col] = 'X';
            shipHits++;
            Console.WriteLine("Hit!");
        }
        else
        {
            board[row, col] = 'O';
            Console.WriteLine("Miss!");
        }
    }
}
```

- This if statement makes sure the spot that the user guessed has not been guessed before (if it hasn't been guessed before, the spot will be a `.`.
- First, we increment the number of guesses by 1.
- Then, we write an if/else statement to check if their guess is a hit on the answer key board.
- If it's a hit, we set that spot on the user's board to `X` to indicate a hit. Then we tell the user they've hit.
- If it's a miss, we set that spot on the user's board to `O` to indicate a miss. Then we tell the user they've missed.

Next, inside the if statement that checks if it's a hit, add this second if statement, which compares the `shipHits` and `shipPieces` integers. If they're equal, then the user has guessed all of the pieces of ship, so we break out of the outer `while (true)` loop.

```csharp
if (actualBoard[row, col] == 'X')
{
    board[row, col] = 'X';
    Console.WriteLine("Hit!");
    shipHits++;
    if (shipHits == shipPieces)
    {
        break;
    }
}
```

### Ending Statements

Finally, we call the `drawBoard()` function again to draw the final board, and we let the user know that they won the game.

```csharp
while (true)
{
    //Code we already wrote.
}
drawBoard(board);
Console.WriteLine($"You won with {guesses} guesses!");
```

The program won't break out of the loop until the user wins the game, so we know that if they reach that `Console.WriteLine` statement, they've won.

## Drawing the Board

<img src="https://cdn.hackclub.com/01a2b487-4f59-7fed-961b-a93180122f19/giphy.gif" width="400" alt="Drawing Gif">

Now, let's write the long-awaited `drawBoard()` method!

### Creating the Function

Inside of your `MainClass`, but after the `Main` method, create a new function called `drawBoard()`, which accepts a 2D array of characters, like so:

```csharp
using System;

class MainClass {
    static void Main(string[] args)
    {
        //Everything we already wrote.
    }

    public static void drawBoard(char[,] arr)
    {
    }
}
```

### Top Numbers

Inside the newly-created `drawBoard()` method, add this code:

```csharp
public static void drawBoard(char[,] arr)
{
    int asciiVal = 65;
}
```

This creates an integer that's set to 65, the [ASCII](https://en.wikipedia.org/wiki/ASCII) value for "A". We'll use it for the letters on the left.

Next, add the following code:

```csharp
public static void drawBoard(char[,] arr)
{
    int asciiVal = 65;

    Console.Write(" \t");
    for (int i = 1; i < arr.GetLength(1) + 1; i++)
    {
        Console.Write($"{i}\t");
    }
    Console.WriteLine("\n");
}
```

Here, we're just drawing the top row of numbers (1-6). This is mainly a lot of spacing. Don't look too deep into it. `\t` creates a tab, and `\n` creates a new line.

### Drawing the Board

Let's write the rest of the method for drawing the board. Inside the `drawBoard()` method, add:

```csharp
public static void drawBoard(char[,] arr)
{
    // code we just wrote

    for (int i = 0; i < arr.GetLength(0); i++)
    {
        Console.Write($"{(char)asciiVal}\t");
        for (int x = 0; x < arr.GetLength(1); x++)
        {
            Console.Write($"{arr[i, x]}\t");
        }
        Console.WriteLine();
        asciiVal++;
    }
}
```

Here, we:

- Loop through the board that was passed in
- [Casts](https://www.w3schools.com/cs/cs_type_casting.asp) the ASCII value we set earlier to a character, and prints it, along with a tab at the end
- Loops through the rest of the board 2D array
- Prints the value of each square (remember, either `.`, `X`, or `O`), along with a tab at the end
- Prints an empty line (for readability)
- Increments the ASCII value so that it increments the rows from A, to B, to C, etc. (if this doesn't make sense, you can see it for yourself in a moment)

## You're done!

<img src="https://cdn.hackclub.com/01a2b487-5066-7de6-99d4-fde64ed30c83/1478516949-testify.gif" width="400" alt="Bart Simpson Gif">

I sunk your battleship! Wait, wrong line. I mean you've finished the workshop! That sounds better.

Try it yourself! Run `dotnet run` and play against the computer.

<details>

<summary>Final code:</summary>

```csharp
using System;

class MainClass {
  static void Main(string[] args)
  {
      //1 person battleship game
      char[,] actualBoard = new char[6, 6];
      char[,] board = new char[6, 6];

      for (int i = 0; i < board.GetLength(0); i++)
      {
          for (int x = 0; x < board.GetLength(1); x++)
          {
              board[i, x] = '.';
              actualBoard[i, x] = '.';
          }
      }


      Random random = new Random();

      //horizontal vs vertical
      int dir = random.Next(0, 2);

      //vertical ship
      if (dir == 0)
      {
          int x = random.Next(0, 4);
          int y = random.Next(0, 6);

          actualBoard[x, y] = 'X';
          actualBoard[x + 1, y] = 'X';
          actualBoard[x + 2, y] = 'X';

      }
      //horizontal ship
      else if (dir == 1)
      {
          int x = random.Next(0, 6);
          int y = random.Next(0, 4);

          actualBoard[x, y] = 'X';
          actualBoard[x, y + 1] = 'X';
          actualBoard[x, y + 2] = 'X';
      }

      int shipPieces = 3;
      int shipHits = 0;
      int guesses = 0;

      while (true)
      {
        try
        {
          drawBoard(board);
          Console.Write("Enter a letter: ");
          string rowLetter = Console.ReadLine();
          rowLetter = rowLetter.ToUpper();
          int row = 0;

          Console.Write("Enter a number: ");
          string columnInput = Console.ReadLine();
          int col = Int32.Parse(columnInput)-1;

          if (rowLetter == "A")
          {
              row = 0;
          }
          else if (rowLetter == "B")
          {
              row = 1;
          }
          else if (rowLetter == "C")
          {
              row = 2;
          }
          else if (rowLetter == "D")
          {
              row = 3;
          }
          else if (rowLetter == "E")
          {
              row = 4;
          }
          else if (rowLetter == "F")
          {
              row = 5;
          }
          else
          {
              throw new FormatException();
          }

              if (board[row, col] == '.')
              {
                  guesses++;
                  if (actualBoard[row, col] == 'X')
                  {
                      board[row, col] = 'X';
                      Console.WriteLine("Hit!");
                      shipHits++;
                      if (shipHits == shipPieces)
                      {
                          break;
                      }
                  }
                  else
                  {
                      board[row, col] = 'O';
                      Console.WriteLine("Miss!");
                  }
              }
          }
          catch
          {
              Console.WriteLine("Bad input.");
          }

      }

      drawBoard(board);
      Console.WriteLine($"You won with {guesses} guesses!");


  }

  public static void drawBoard(char[,] arr)
  {
      int asciiVal = 65;

      Console.Write(" \t");
      for (int i = 1; i < arr.GetLength(1) + 1; i++)
      {
          Console.Write($"{i}\t");
      }
      Console.WriteLine("\n");

      for (int i = 0; i < arr.GetLength(0); i++)
      {
          Console.Write($"{(char)asciiVal}\t");
          for (int x = 0; x < arr.GetLength(1); x++)
          {
              Console.Write($"{arr[i, x]}\t");
          }
          Console.WriteLine();
          asciiVal++;
      }
  }
}
```

</details>

## Hacking

The fun doesn't stop here! Here are some ways you can expand on this project:

- Add More Ships
- Add Color
- Add the Option to Play Again

Happy hacking!
