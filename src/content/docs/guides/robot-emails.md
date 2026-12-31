---
title: "Robotic Emails"
description: "Send yourself a personalized test email from a Python template."
type: workshop
authors:
  - { name: "rohan-bansal", github: "rohan-bansal" }
source: "https://workshops.hackclub.com/robot_emails/"
license: "CC BY-SA 4.0"
topics: ["Software"]
category: "Programs to build"
languages: ["Python"]
difficulty: beginner
time: "1 hour"
imported: true
last_checked: 2026-12-18
changed: improved
---

## Overview

In this workshop, you'll be using good ol' Python to send emails using a customizable template! The whole program is listed [near the end](#final-code), so you can check yours against it.

**Prerequisites**

- A Google account with [2-Step Verification](https://www.google.com/landing/2step/) turned on (needed for the app password below)
- Python 3 installed on your computer, and an editor such as [VS Code](https://code.visualstudio.com) (or a GitHub Codespace)
- Beginner to intermediate knowledge of Python functions and lists

---

## Initial Setup

SMTP (Simple Mail Transfer Protocol) is how our Python app will send email. For this example you'll need a Gmail account that allows app passwords. Some work or school accounts don't offer them. If yours doesn't, skip the login and sending code and try the local preview below.

1. Make sure [2-Step Verification](https://www.google.com/landing/2step/) is turned on for your Google account.
2. Create an app password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords). Name it something like `robot-emails`, then copy the 16-character password Google shows you. More help is in [Google's article on app passwords](https://support.google.com/accounts/answer/185833?hl=en).

_Quick Notes_:

_Use this app password in your `.env` file in place of your Google account password. You can delete it from the same page once you're finished with this project._

---

## File Setup

Create a folder called `robot-emails` on your computer (or in a Codespace) and open it in your editor. Create a `main.py` file, then create these three more files:

- `contacts.txt`
- `message.txt`
- `.env`

The `contacts.txt` file will contain emails and names that will be substituted into the message body later (can be customized). Add one person per line, with a comma and a space between the email and the name, formatted exactly as below. **Use your own email address while you're testing.**

```text
you@example.com, Bob
```

In the `message.txt` file, add the following template, which we will process in our Python script.

- The first line contains the subject of the email
- The rest of the lines contain the body

```
Test Email

Dear {0},

    Bacon ipsum dolor amet venison ball tip hamburger tenderloin bresaola ribeye pancetta ham chuck rump buffalo. T-bone cow pork, capicola jerky short loin prosciutto picanha porchetta ribeye. Pig ground round shank frankfurter drumstick, pork belly bresaola tongue. Pancetta alcatra bacon ground round kielbasa beef landjaeger cupim prosciutto sirloin tongue jowl.

Sincerely,
<Your Name>
```

Please substitute `<Your Name>` with your name, as this won't be substituted automatically in this workshop (feel free to add it in later though)!

Your `.env` file contains plain text. Before you add credentials, put `.env` and `contacts.txt` on separate lines in a `.gitignore` file. Keep both files private. Add the following to that file, using your own email and the app password you created:

```
EMAIL=myemail@gmail.com
PASSWORD=your-app-password
```

_Quick Note: wondering where I got that spicy placeholder text? Check out [Bacon Ipsum](https://baconipsum.com/?paras=5&type=all-meat&start-with-lorem=1)._

---

## Writing Code

I'll take this moment to ask you **not to copy and paste**. It takes away from the learning experience (and in many cases, things need replacing).

At the top of your `main.py` file, go ahead and add the following imports:

```python
import smtplib
import ssl
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import sys, os
```

- [`smtplib`](https://docs.python.org/3/library/smtplib.html) is a Python module used to send emails, utilizing the Simple Mail Transfer Protocol
- [`email`](https://docs.python.org/3/library/email.html) is a Python module not used to send emails, but to manage email contents
- [`email.mime`](https://docs.python.org/3/library/email.mime.html) is a library that uses the global MIME internet standard to format email messages
- `sys` is a system library used to deal with file and program operations, and `os` is going to be our method of loading your email/password from the `.env` file

Next, let's load our credentials from the `.env` file! Python doesn't read `.env` files on its own, so install a helper package first. Open a terminal in your project's folder, [turn on a place for packages](/docs/place-to-code/#add-a-package), and run:

```sh
python -m pip install python-dotenv
```

Then add this under the imports:

```python
from dotenv import load_dotenv

load_dotenv() # read the .env file
address = os.getenv("EMAIL")
password = os.getenv("PASSWORD")
```

`load_dotenv()` reads the file, and `os.getenv()` then gives you each value by its name.

### Getting Contacts

Now, let's obtain our contacts from the `contacts.txt` file!

Create a function and initialize a dictionary to hold our emails and names in `key:value` format:

```python
def get_contacts(filename):
    contacts_list = {}
```

Next, let's open the contacts file. Python has an easy way of doing this using `with open...`. This reads the file and closes it immediately after we are finished! We open it in `r` (reading) mode, to make sure nothing is written to the file on accident, and we also use the `utf-8` character encoding. Make sure to place the following code inside the `get_contacts()` function with an indent.

```python
    with open(filename, mode = 'r', encoding = 'utf-8') as f:
```

Now we have to actually read the contents in the file. To do this, we use a pretty straightforward `.read()` method, followed by `.splitlines()`, which gives us a list with one item for each line. Remember to place the following inside the `with` statement.

```python
        contacts = f.read().splitlines()
```

Next, we want to pair the substitutions with the emails (bobjoe@gmail.com with Bob). To do that, we will add the email and all the substitutions associated with that email to the `contacts_list` dictionary we initialized. The format is `key: [value, another_value, etc.]`. Add the following outside of the `with` statement, since we no longer need the file.

```python
    for item in contacts:
        if item.strip() == '': # skip blank lines
            continue
        email, *fields = item.strip().split(', ')
        if not email or not fields:
            sys.exit('Expected an email, a comma, a space and a name.')
        contacts_list[email] = fields
```

Explanation of the loop:

- Text editors often leave an empty line at the end of a file, so we skip blank lines. Without this, the program would try to email nobody and crash.
- As we go through each line, we separate the emails from the substitutions (the ", " character)
- We then pair the email (first part of the line) with the substitutions (second part) in the `contacts_list` dictionary

Finally, if there was nobody in the file, stop and say so. Otherwise, hand the dictionary back:

```python
    if contacts_list == {}:
        print('Contacts file is empty.')
        sys.exit() # exit the program
    return contacts_list # return contacts dictionary
```

Here's the whole function:

```python
def get_contacts(filename):
    contacts_list = {}
    with open(filename, mode = 'r', encoding = 'utf-8') as f:
        contacts = f.read().splitlines()
    for item in contacts:
        if item.strip() == '': # skip blank lines
            continue
        email, *fields = item.strip().split(', ')
        if not email or not fields:
            sys.exit('Expected an email, a comma, a space and a name.')
        contacts_list[email] = fields
    if contacts_list == {}:
        print('Contacts file is empty.')
        sys.exit() # exit the program
    return contacts_list # return contacts dictionary
```

### Reading the Message

Great! You're basically 1/3 of the way there!

![Woo-hoo GIF](https://cdn.hackclub.com/01a28fe8-c567-7ef5-bd5e-488962f3eec7/tenor.gif)

Add another function called `read_message` to the `main.py` file at the bottom with a `with open` statement as explained in the previous section:

```python
def read_message(filename):
    with open(filename, 'r', encoding = 'utf-8') as template:
```

We're also going to check if this file is empty exactly as we did in the previous section, so read the file inside `with`, then line up `if` with `with`.

```python
        template_content = template.read() # read the contents of the file to a variable
    if not template_content.strip(): # if empty, message is empty
        print('Message file is empty.')
        sys.exit() # quit program
```

Next, we need to get the subject of the email! If you look in the `message.txt` file, the subject is the very first line. To get this in Python, write the following outside the `with` statement, inside the function.

```python
    subject = template_content.splitlines()[0].rstrip()
```

What does `rstrip()` do? It removes whitespace from the string, in case there was any.

Last, we need to return two things.

- the subject
- the email body

Add the following to return the subject and every line in the file except the first one:

```python
    return subject, '\n'.join(template_content.split('\n')[1:])
```

In the above snippet, since the text is read from the message file and the subject has already been parsed, it's not a good idea to send the subject again in the body. We split the content by newlines and keep everything after the first line; `[1:]` is the list operation that does this.

Let's test the functions we just made! At the end of your `main.py` file, add:

```python
contacts = get_contacts('contacts.txt')
subject, template_content = read_message('message.txt')
print(subject)
for fields in contacts.values():
    print(template_content.format(*fields))
```

Go ahead and run the program with `python main.py` in your terminal! You should see the subject and a greeting using the name from each row. This preview works offline and sends nothing.

### Formatting and Sending the Email

Only continue if you have an app password and the only address in `contacts.txt` is yours. Append the next blocks after the preview.

Let’s also initialize a connection to the Gmail SMTP mail server with those credentials.

```python
mail = smtplib.SMTP('smtp.gmail.com', 587)
mail.ehlo()
mail.starttls(context=ssl.create_default_context())
mail.ehlo()
mail.login(address, password)
```

The first `ehlo()` asks what the server supports. `starttls()` upgrades the connection to TLS and the default SSL context checks the server certificate. Say hello again over that connection before logging in.

If you get an authentication error from the mail server, check that `EMAIL` is your full Gmail address and that `PASSWORD` is the 16-character app password from Initial Setup (not your normal Google password).

Now add the loop that formats and sends your test email.

```python
for contact_mail in list(contacts):
    msg = MIMEMultipart()
    msg_body = template_content.format(*tuple(contacts[contact_mail]))

    msg['From'] = address
    msg['To'] = contact_mail
    msg['Subject'] = subject

    msg.attach(MIMEText(msg_body, 'plain'))
    print(msg)
    mail.sendmail(address, contact_mail, msg.as_string())
    print("Sent Successfully!")

mail.quit()
```

Let's go through this line by line!

(Line numbers count from the `for` line, including the blank lines.)

_Line 1_: We iterate through the emails in the contacts dictionary.

_Line 2_: Here's our first occurrence of `MIMEMultipart()`. This, as explained at the top, manages the content of the email according to a universal internet standard.

The following is an explanation of _Line 3_:

If you noticed in the `message.txt` file, the substitution is represented by a `{0}` . If you've done Python string formatting before, you may realize that character sequence allows for replacement with the `.format()` function!

- We first obtain the list of substitutions with `contacts[contact_mail]` - this returns a list, as explained when we wrote the `get_contacts()` function
- `tuple` is an immutable data type in Python. When we write `*tuple()`, we unpack the list of substitutions as arguments for the `format()` function
- `template_content.format()` - since template_content is a string, we can use the format function to replace the `{0}` with custom arguments!

_Lines 5-7_: We set the message From, To, and Subject fields.

_Lines 9-12_: This code attaches the body text to the email in MIME format, and sends the email!

At this point, go ahead and **run the program**. If you're having problems, compare your code with the final code below and make sure you didn't make any errors. Assuming your email and app password are correct, the program should run successfully! Check your inbox for the test message. Each run sends another copy.

The result should be similar to this:

![Screenshot of terminal output](https://cdn.hackclub.com/01a28ff0-62e9-7456-9036-43517f5d815c/code_result.png)

Only email people who expect to hear from you. Sending bulk mail nobody asked for is spam, and Google can limit or suspend your account for it.

## Final Code

```python
import smtplib
import ssl
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import sys, os
from dotenv import load_dotenv

load_dotenv() # read the .env file
address = os.getenv("EMAIL")
password = os.getenv("PASSWORD")

def get_contacts(filename):
    contacts_list = {}
    with open(filename, mode = 'r', encoding = 'utf-8') as f:
        contacts = f.read().splitlines()
    for item in contacts:
        if item.strip() == '': # skip blank lines
            continue
        email, *fields = item.strip().split(', ')
        if not email or not fields:
            sys.exit('Expected an email, a comma, a space and a name.')
        contacts_list[email] = fields
    if contacts_list == {}:
        print('Contacts file is empty.')
        sys.exit() # exit the program
    return contacts_list # return contacts dictionary

def read_message(filename):
    with open(filename, 'r', encoding = 'utf-8') as template:
        template_content = template.read() # read the contents of the file to a variable
    if not template_content.strip(): # if empty, message is empty
        print('Message file is empty.')
        sys.exit() # quit program
    subject = template_content.splitlines()[0].rstrip()
    return subject, '\n'.join(template_content.split('\n')[1:])

contacts = get_contacts('contacts.txt')
subject, template_content = read_message('message.txt')
print(subject)
for fields in contacts.values():
    print(template_content.format(*fields))

mail = smtplib.SMTP('smtp.gmail.com', 587)
mail.ehlo()
mail.starttls(context=ssl.create_default_context())
mail.ehlo()
mail.login(address, password)

for contact_mail in list(contacts):
    msg = MIMEMultipart()
    msg_body = template_content.format(*tuple(contacts[contact_mail]))

    msg['From'] = address
    msg['To'] = contact_mail
    msg['Subject'] = subject

    msg.attach(MIMEText(msg_body, 'plain'))
    print(msg)
    mail.sendmail(address, contact_mail, msg.as_string())
    print("Sent Successfully!")

mail.quit()
```

---

## Further Hacking

![Congratulations GIF](https://cdn.hackclub.com/01a28fe8-c78b-7d36-9719-21fc77d6ab93/tenor.gif)

There are many things that can be changed in this program. Go back and see what you can modify to make it your own! Because of the modularity of the project, to add another substitution, it's as simple as adding a `{1}` or a `{2}` in `message.txt` and adding more commas and arguments in `contacts.txt`. Try to think of ways to make the project even better, and please share your creations with me or others in the Hack Club community!
