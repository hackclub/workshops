---
title: "Build a web app with Flask"
description: "Build a Python web app with Flask routes, templates, forms, and a production-ready deployment path."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
credits:
  - { name: "cloudglides", for: "form and deployment guidance adapted from the Embassy guide (MIT)", url: "https://github.com/cloudglides" }
  - { name: "Hack Club Embassy", for: "additional Flask examples and review checklist (MIT)", url: "https://github.com/hackclub/embassy/blob/main/content/guides/flask.md" }
topics: [Web]
languages: [Python, Flask]
difficulty: beginner
time: "2 hours"
license: "MIT"
source: "https://github.com/purestellenium/phantom"
last_checked: 2026-12-19
---

---

## What is Flask?

Flask is a lightweight Python web framework. You just write Python functions that return web pages, making backend development way easier.

> **Before we start…** This guide assumes you know basic git and have Python installed on your machine.

---

## Setup

1. Create an empty directory and open a terminal.
2. Create a new file called `requirements.txt` and write `flask` inside it.
3. Run the following in your terminal:
   ```bash
   pip install -r requirements.txt
   # If that doesn't work:
   pip3 install -r requirements.txt
   ```
4. Create a new file called `app.py` and write the following:

   ```python
   from flask import Flask, render_template

   app = Flask(__name__)
   ```

---

## Routes

Routes are what you'll need to display HTML in the browser.

1. In your project directory, create a folder called `templates`, and inside it create an `index.html` file.
2. Back in `app.py`, below `app = Flask(__name__)`, add your routes:

   ```python
   @app.route("/")
   def home():
       return render_template("index.html")

   if __name__ == "__main__":
       app.run(debug=True)
   ```
3. Run the app:
   ```bash
   python3 app.py
   ```
4. Visit `http://127.0.0.1:5000/` — you should see a blank white page.
5. Go to your `index.html` file and write the following:
   ```html
   <p>Hello World!</p>
   ```
6. Back at `http://127.0.0.1:5000/`, you should now see **"Hello World!"**

---

## Jinja Templating

Flask lets you pass Python variables into HTML using Jinja Templating.

1. In `app.py`, edit the `home()` function — create a `user_name` variable and pass it when rendering:
   ```python
   @app.route("/")
   def home():
       user_name = "Mustafa"
       return render_template("index.html", user_name=user_name)
   ```

2. In `index.html`, edit the `<p>` tag to display the variable:
   ```html
   <p>Hello {{ user_name }}!</p>
   ```

3. Reload your tab — you should see whatever name you set in `user_name`.

4. Try it on another route — in `app.py`, add a `/testing` route:
   ```python
   @app.route("/testing")
   def testing():
       user_name = "Mustafa"
       return render_template("index.html", user_name=user_name)
   ```

5. Visit `http://127.0.0.1:5000/testing` to see it in action. Going back to `/` will still show your original name.

---

## Templates

As your site grows, use a **base template** to avoid repeating HTML across pages.

1. In the `templates` directory, create `base.html`:
   ```html
   <!DOCTYPE html>
   <html>
     <head><title>My Site</title></head>
     <body>
       {% block content %}{% endblock %}
     </body>
   </html>
   ```

2. Edit `index.html` to extend it:
   ```html
   {% extends "base.html" %}
   {% block content %}
     <p>Hello {{ user_name }}!</p>
   {% endblock %}
   ```

3. Create `testing.html` in the same directory:
   ```html
   {% extends "base.html" %}
   {% block content %}
     <p>Testing page — Hello {{ user_name }}!</p>
   {% endblock %}
   ```

4. In `app.py`, update the `/testing` route to use `testing.html`:
   ```python
   return render_template("testing.html", user_name=user_name)
   ```

5. Visit `http://127.0.0.1:5000/testing` to see the new template in action.

---

## Adding CSS

1. Create a `static` directory in your project root, and inside it create `styles.css`.

2. Link the stylesheet in `base.html`:
   ```html
   <link rel="stylesheet" href="{{ url_for('static', filename='styles.css') }}">
   ```

3. Test it out — try changing the background color in `styles.css`:
   ```css
   body {
     background-color: #f0f0f0;
   }
   ```

4. Reload your page to see the result.

---

## Add a form

Add `redirect` and `request` to the Flask imports near the top of `app.py`:

```python
from flask import Flask, redirect, render_template, request
```

For this example, keep notes in memory. They disappear when the server restarts, so use a database for anything you want to keep:

```python
notes = []

@app.route("/add", methods=["POST"])
def add_note():
    note = request.form.get("note", "").strip()
    if not note:
        return "Write a note first.", 400
    notes.append(note)
    return redirect("/")
```

In `index.html`, add the form and list:

```html
<form action="{{ url_for('add_note') }}" method="post">
  <label for="note">A note</label>
  <input id="note" name="note" required>
  <button type="submit">Add note</button>
</form>

<ul>
  {% for note in notes %}
    <li>{{ note }}</li>
  {% endfor %}
</ul>
```

Update the `/` route to pass the notes to the template:

```python
@app.route("/")
def home():
    return render_template("index.html", user_name="Mustafa", notes=notes)
```

## Deploying your project

Flask's built-in server is for local development. Do not deploy it with `debug=True`; the debugger can expose your machine and application secrets. On a Linux host, install a production server such as Gunicorn and run `gunicorn app:app`. Follow your hosting provider's current Flask instructions for environment variables, process startup, and HTTPS.

## Before submitting

- Keep secrets out of the repository; use environment variables and add local `.env` files to `.gitignore`.
- Put the exact install and run commands in your README.
- Open the deployed link in a private browser window to make sure it works without your login.
- Write down what broke and what you learned, not only what the finished app does.

*Written by Mustafa*

---

*Adapted from the guides in [Phantom's repo](https://github.com/purestellenium/phantom) (MIT licence), which build on Hack Club's Horizons guides. The original authors are credited where they wrote the guide.*

The form and deployment material also adapts the MIT-licensed [Embassy Flask guide](https://github.com/hackclub/embassy/blob/main/content/guides/flask.md). Its copyright and permission notice is included in [/licenses/embassy-MIT.txt](/licenses/embassy-MIT.txt).

---

## Licence

This guide is adapted from the guides in [Phantom's repo](https://github.com/purestellenium/phantom). Those are MIT licensed, and the copyright and permission notice is kept here as the licence requires:

```text
MIT License

Copyright (c) 2026 Hack Club

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
