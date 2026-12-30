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
changed: improved
---

:::note[Setup]
This example uses only Python's standard library. Create a file named `main.py` in a project folder and run it with `python main.py` (or `python3 main.py`, depending on your system).
:::

This workshop builds a small local sign-up and sign-in demo to introduce password hashing. It does **not** generate passwords and must not be used to protect real accounts or store real passwords. The example stores one user's salt and hash in a local file, and omits the safeguards a real authentication system needs.

## Setting up
Create the `main.py` file as described above. Now we're ready to start coding!

## Writing code

Start by importing the `hashlib`, `hmac` and `os` modules from the built-in Python library.

```python
import hashlib
import hmac
import os
```

`hashlib` includes functions for cryptographic hashes and password-based key derivation. In this example, PBKDF2-HMAC uses SHA-256 as its underlying hash. We'll use `os` to make random bytes.

Under the import statements, add:

```py
choice = input('Are you\n(1) Signing Up\n(2) Signing In?: ')
```

This asks the user what they want to do. In Python, `input()` prompts the user for input and stops until they input something.

After getting the user's choice, ask them for their password:

```py
pwd = input("Password: ")
```

For this example, we temporarily keep the entered password in a variable so we can derive a value from it before saving anything.

Under the last line you wrote, add a function that turns a password into a hash:

```py
def make_hash(password, salt):
  key = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, 600000)
  return key.hex()
```

This derives a key from the password with PBKDF2-HMAC using SHA-256, a salt, and 600,000 iterations. A salt is an additional random value used as an input to the derivation. We put this in a function because signing up and signing in both need to do exactly the same thing.

- The `pbkdf2_hmac()` function's first parameter is the way we will hash the password. In our case, we use the SHA256 method.
- The second parameter is the string we want to hash. We have to encode this to 'utf-8' bytes before passing it into the hash function.
- The next parameter is the salt, which also has to be bytes.
- The fourth parameter is the iteration count. More iterations make each guess more expensive. The optional key length is a separate fifth parameter, which this example leaves at its default.

`pbkdf2_hmac()` returns bytes, so `hex()` turns them into a string of hexadecimal characters that's easy to save in a file.

Now WHAT the hanky panky is all this????

![fungal colony meme](https://cdn.hackclub.com/01a28fef-6a51-7149-b380-4af1dbc8a704/0a9ltpez5bptc3epxmspk.jpeg)

Unlike encryption, which is designed to be reversed with a key, a cryptographic hash is designed to be one-way. Password systems use a slow password-derivation function with a unique salt, then compare the stored derived value with the value calculated at sign-in. A weak or common password can still be guessed, so hashing alone does not make an account safe.

Salting means using a unique random value as an additional input for each password. Without it, two people with the same password would get the same hash, and attackers could look hashes up in tables they made earlier. The salt isn't a secret: it's stored next to the hash, because we need it again to check the password.

![HashingDiagram](https://cdn.hackclub.com/01a28fef-6d9f-71e2-9da3-7d2b81b895a9/0hash-plus-salt-1-1024x516.png)

Whew, that was a lot of information to digest. But now that we're past it, let's keep coding!

Now we will check for what to do based on the player's initial input, which we stored in the `choice` variable. To do so, we will be using the flow control 'if' statement. If the player inputted 1 as their choice, we know that they want to sign up. Under all of the previous code, add:

```py
if choice == '1':
  salt = os.urandom(16)
  results = open('save.dat', 'w')
  results.write(salt.hex() + '\n' + make_hash(pwd, salt))
  results.close()
  print()
  print('Sign Up Complete!')
```

- `os.urandom(16)` makes 16 random bytes: a new salt every time someone signs up.
- The `open()` function opens a file called `save.dat`, and sets the mode to `w`, or "write".
- Then, we write the salt on the first line and the hashed password on the second. The password itself is never saved.
- Finally, we close the file to save our changes.

Run `python main.py`, choose `1`, and you should see `Sign Up Complete!`. Open `save.dat` to see the two long strings. Sign up again with the same password and both will be different, because the salt changed.

Now that we have created a system in which the user can save their hashed password to a file, we will create a system where the user can log in using the password they signed up with. To do so, we will create an **elif** statement under our if statement. The **elif** block will only run if the user wants to sign in.

In your `main.py` file, after the `if` statement, add:

```py
elif choice == '2':
  try:
    with open('save.dat', 'r') as file:
      salt = bytes.fromhex(file.readline().strip())
      saved_hash = file.readline().strip()
```

If the user is signing in, we read the two lines back from the `save.dat` file. `strip()` removes the newline at the end of a line, and `bytes.fromhex()` turns the salt back into bytes.

Now we will check whether or not the password the user typed is the same as the one they signed up with. We can't turn the saved hash back into a password, so instead we hash what they typed, with the same salt, and use `hmac.compare_digest()` to compare the two hex strings. Still inside the `try` block, lined up with `with`, add:

```py
    print()
    if hmac.compare_digest(make_hash(pwd, salt), saved_hash):
      print("Correct Password")
    else:
      print("Incorrect Password")
```

Then, to finish off our **try** block, we will make an **except** block. If you leave a try block open without an except block, your code will error! This one only runs if there's no saved password file yet.

At the bottom of the file, in the same indentation as the `try` block, add:

```py
  except FileNotFoundError:
    print("Couldn't read file 'save.dat'. Sign up first.")
```

<details>

<summary> The final code should look like this: </summary>

```py
import hashlib
import hmac
import os

choice = input('Are you\n(1) Signing Up\n(2) Signing In?: ')
pwd = input("Password: ")

def make_hash(password, salt):
  key = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, 600000)
  return key.hex()

if choice == '1':
  salt = os.urandom(16)
  results = open('save.dat', 'w')
  results.write(salt.hex() + '\n' + make_hash(pwd, salt))
  results.close()
  print()
  print('Sign Up Complete!')

elif choice == '2':
  try:
    with open('save.dat', 'r') as file:
      salt = bytes.fromhex(file.readline().strip())
      saved_hash = file.readline().strip()
    print()
    if hmac.compare_digest(make_hash(pwd, salt), saved_hash):
      print("Correct Password")
    else:
      print("Incorrect Password")
  except FileNotFoundError:
    print("Couldn't read file 'save.dat'. Sign up first.")
```

</details>

Run it once to sign up with a made-up password. Run it again, choose `2` and try the same password. You should see `Correct Password`. Change one letter and try again to see `Incorrect Password`.

## Hacking 🚀

You have completed a toy local sign-up and sign-in demo. It is not a secure password system and must not be used for real accounts or real credentials.

If you want to take this project even further, here are a few examples of ways you can do so:

- Print the derived key both as bytes and as a hex string, and compare the two.
- Use [`getpass`](https://docs.python.org/3/library/getpass.html) so the password doesn't show on screen as you type. Run it in a terminal, not IDLE.
- Extend the demo with usernames and multiple stored records. For any real authentication system, use a well-maintained authentication library or framework rather than building password storage yourself.

Happy hacking!
