---
title: "Password Hashing Demo with Python"
description: "Explore password hashing by building a toy local sign-up and sign-in program."
type: workshop
authors:
  - { name: "0-0hyun", github: "0-0hyun" }
source: "https://workshops.hackclub.com/python_password_generator/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Security and ciphers"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fef-7ad2-70ab-b8b1-c03e559d3418/068747470733a2f2f636c6f75642d6f763636733978726c2e76657263656c2e6170702f30616e73695f73616d706c655f70726f6772616d5f6f75747075742e706e67.png"
imported: true
last_checked: "2026-12-19"
---

:::caution[Some tools have changed]
It was written for repl.it (now Replit), which has changed a lot since. The steps work in any editor, such as [vscode.dev](https://vscode.dev) or [CodeSandbox](https://codesandbox.io), though some screens will look different.
:::

:::note[Setup]
This example uses only Python's standard library. Create a file named `main.py` in a project folder and run it with `python main.py` (or `python3 main.py`, depending on your system).
:::

This workshop builds a small local sign-up and sign-in demo to introduce password hashing. It does **not** generate passwords and must not be used to protect real accounts or store real passwords. The example uses a hard-coded shared salt, stores one hash in a local file, and omits the safeguards a real authentication system needs.

## Setting up
Create the `main.py` file as described above. Now we're ready to start coding!

## Writing code

Start by importing the `hashlib` module from the built-in Python library.

```python
import hashlib
```

This module includes functions for cryptographic hashes and password-based key derivation. In this example, PBKDF2-HMAC uses SHA-256 as its underlying hash.

Under the import statement, add:

```py
choice = input('Are you\n(1) Signing Up\n(2) Signing In?: ')
```

This asks the user what they want to do. In Python, `input()` prompts the user for input and stops until they input something.

After getting the user's choice, ask them for their password:

```py
pwd = input("Password: ")
```

For this example, we temporarily keep the entered password in a variable so we can derive a value from it before saving anything.

Under the last line you wrote, add this:

```py
pwd = hashlib.pbkdf2_hmac('sha256', pwd.encode('utf-8'), b'salt', 100000)
```

This derives a key from the password with PBKDF2-HMAC using SHA-256, the salt `b'salt'`, and 100,000 iterations. A salt is an additional value used as an input to the derivation; it is not appended to the password. This fixed salt is only for the demonstration. Real systems generate a unique random salt for each password and store it with the derived hash.

Reassigning `pwd` does not guarantee that the original password has been erased from memory. It only replaces the variable's current value.

- The `pbkdf2_hmac()` function's first parameter is the way we will hash the password. In our case, we use the SHA256 method.
- The second parameter is the string we want to hash. In our case, it's the `pwd` variable. We have to encode this to 'utf-8' before passing it into the hash function.
- The next parameter is the salt we want. We use the 'b' character before the string to convert it to bytes.
- The fourth parameter is the iteration count. More iterations make each guess more expensive. The optional key length is a separate fifth parameter, which this example leaves at its default.

Now WHAT the hanky panky is all this????

![fungal colony meme](https://cdn.hackclub.com/01a28fef-6a51-7149-b380-4af1dbc8a704/0a9ltpez5bptc3epxmspk.jpeg)

Unlike encryption, which is designed to be reversed with a key, a cryptographic hash is designed to be one-way. Password systems use a slow password-derivation function with a unique salt, then compare the stored derived value with the value calculated at sign-in. A weak or common password can still be guessed, so hashing alone does not make an account safe.

Salting means using a unique random value as an additional input for each password. This example's fixed `b'salt'` value is not a unique salt and should not be copied into an actual authentication system.

![HashingDiagram](https://cdn.hackclub.com/01a28fef-6d9f-71e2-9da3-7d2b81b895a9/0hash-plus-salt-1-1024x516.png)

Whew, that was a lot of information to digest. But now that we're past it, let's keep coding!

The `pbkdf2_hmac()` function returns bytes, so we need to convert these bytes to a string. Under all of the previous code you wrote, add:

```py
pwd = pwd.hex()
```

The `hex()` method returns a string containing the hexadecimal representation of those bytes.

After that, we will check for what to do based on the player's initial input, which we stored in the `choice` variable. To do so, we will be using the flow control 'if' statement:

```py
if(choice == '1'):
```

If the player inputted 1 as their choice, we know that they want to sign up. Therefore, we would like to save their hashed password. Inside this if statement, add:

```py
if (choice == '1'):
  results = open('save.dat', 'w')
  results.write(pwd)
  results.close()
```

- The `open()` function opens a file called `save.dat`, and sets the mode to `w`, or "write".
- Then, we write the hashed password to the `save.dat` file.
- Finally, we close the file to save our changes.
  
To add a little flair at the end, we will add some colored text to confirm that the user successfully signed up. On the left side of repl.it, create a new file named `FColor.py`.


The colors we will be using are referred to as ANSI escape sequences. Each sequence represents either a color, background, or style. These codes are used in terminals, including the Windows Command Prompt!

![ANSIEscapeSequences](https://cdn.hackclub.com/01a28fef-70bb-7b0e-8e79-1bbda13456c4/0ansi_sample_program_output.png)

Let's define some constant strings. Each string will represent an ANSI escape sequence for a certain terminal color. It is a convention to capitalize all letters in a constant variable.

Let's define these colors in `FColor.py`:

```py
RED   = '\u001b[31m'
GREEN = '\u001b[32m'
BLUE  = '\u001b[36m'
```

The codes in the strings are known as ANSI escape codes, which allow us to bring color to the terminal!

Now, go back to `main.py`, and add these lines to the end of your if statement:
```py
if (choice == '1'):
  # code we wrote before
  print()
  print(FColor.BLUE + 'Sign Up Complete!')
```

Printing an ANSI escape code will change the terminal text color to the color we print out.

In order to make this work, we need to import our `FColor` file. So, at the top of the `main.py` file, add:

```py
import hashlib
import FColor
```

<details>

<summary> Here's what your main.py file should look like so far: </summary>

```py
import hashlib
import FColor

choice = input('Are you\n(1) Signing Up\n(2) Signing In?: ')
pwd = input("Password: ")

pwd = hashlib.pbkdf2_hmac('sha256', pwd.encode('utf-8'), b'salt', 100000)
pwd = pwd.hex()

if(choice == '1'):
  results = open('save.dat', 'w')
  results.write(pwd)
  results.close()
  print()
  print(FColor.BLUE + 'Sign Up Complete!')
```

</details>

If you click the green "Run" button at the top of your repl, here's what you should see:

![Signing up output](https://cdn.hackclub.com/01a28fef-72df-7f8f-ae0f-f9d2eae1953f/0c71e3ba10a973ffedf0d70027dec5942.png)

Now that we have created a system in which the user can save their hashed password to a file, we will create a system where the user can log in using the password they signed up with. To do so, we will create an **elif** statement under our if statement. The **elif** block will only run if the user wants to sign in.

In your `main.py` file, after the `if` statement, add:

```py
elif(choice == '2'):
  try:
    with open('save.dat', 'r') as file:
      for line in file:
```

If the user is signing in, we read the saved password from the `save.dat` file. Then, we loop through each line in the file.

When the program reads each line, it'll occasionally find `\n`, which denotes a new character. Let's strip each line of `\n` to get the pure text. Inside the for loop, add:

```py
line = line.replace('\n', '')
```

This will replace every `\n`, or newline, character with a blank character `('')`.

After this, let's create an empty print statement to format a newline. Still inside the for loop, add:

```py
print()
```

Now we will check whether or not the password the user initially inputted is the same as the one the user made an account with. To do so, we will compare the two variables with an if statement.

Under the `print()` statement, still in the for loop, add:

```py
if(pwd == line):
  print(FColor.GREEN + "Correct Password")
else:
  print(FColor.RED + f'Incorrect Password')
```

We again take advantage of our fancy terminal color setup to print in green if the password is correct and red if it's incorrect.

Then, to finish off our **try** block, we will make an **except** block. If you leave a try block open without an except block, your code will error! This will only run if we fail to open up the saved password file.

At the bottom of the file, in the same indentation as the `try` block, add:

```py
except:
  print(FColor.RED + "Couldn't read file 'save.dat'")
```

<details>

<summary> The final code should look like this: </summary>

```py
import hashlib
import FColor

choice = input('Are you\n(1) Signing Up\n(2) Signing In?: ')
pwd = input("Password: ")

pwd = hashlib.pbkdf2_hmac('sha256', pwd.encode('utf-8'), b'salt', 100000)
pwd = pwd.hex()

if(choice == '1'):
  results = open('save.dat', 'w')
  results.write(pwd)
  results.close()
  print()
  print(FColor.BLUE + 'Sign Up Complete!')

elif(choice == '2'):
  try:
    with open('save.dat', 'r') as file:
      for line in file:
        line = line.replace('\n', '')
        print()
        if(pwd == line):
          print(FColor.GREEN + "Correct Password")
        else:
          print(FColor.RED + f'Incorrect Password')
  except:
    print(FColor.RED + "Couldn't read file 'save.dat'")
```

</details>

Here's the result of running your code:

![LogginInSuccess](https://cdn.hackclub.com/01a28fef-759f-7c65-9c46-480be2b3362f/07b8bfb08547ba316542db0c08b450732.png)

![LogginInFailure](https://cdn.hackclub.com/01a28fef-78b2-7cfa-9582-7bc659e497d2/007490ccaf6bc9853ce2c0222a2536d6f.png)

## Hacking 🚀

You have completed a toy local sign-up and sign-in demo. It is not a secure password system and must not be used for real accounts or real credentials.

If you want to take this project even further, here are a few examples of ways you can do so:

- This example prints out the hashed password in both byte format and string format for you to see and compare!
- Experiment with how a unique random salt is generated and stored alongside a derived password hash. Do not use MD5 for password storage.
- Extend the demo with usernames and multiple stored records. For any real authentication system, use a well-maintained authentication library or framework rather than building password storage yourself.

Happy hacking!
