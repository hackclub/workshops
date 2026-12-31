---
title: "Build a web app with Flask"
description: "Build a Python web app with Flask: routes, templates, static files, forms, a SQLite database, a small JSON API and a production deployment."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
credits:
  - { name: "Mustafa", for: "original Flask guide in Phantom's repo" }
  - { name: "cloudglides", for: "form and deployment guidance adapted from the Embassy guide (MIT)", url: "https://github.com/cloudglides" }
  - { name: "Hack Club Embassy", for: "additional Flask examples and review checklist (MIT)", url: "https://github.com/hackclub/embassy/blob/main/content/guides/flask.md" }
topics: [Web]
languages: [Python, Flask]
ysws: phantom
difficulty: intermediate
time: "2 hours"
license: MIT
source: "https://github.com/purestellenium/phantom"
last_checked: 2026-12-19
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d580-757f-ae21-37153b99da8c/make-a-web-app-with-flask.png"
---

In this guide you'll build a small notes app. Visitors can read the notes, add a new one with a form, and delete old ones. The notes are saved in a database, so they're still there after you restart the server, and the app also answers with JSON so other programs can read it. Along the way you'll learn the parts that every Flask app is built from.

## What is Flask?

Flask is a lightweight Python web framework. You write ordinary Python functions, tell Flask which web address each one answers, and whatever the function returns is sent to the browser. It doesn't decide how you structure your project, which makes it a good first backend: you can see every moving part.

> **Before we start:** you should know a little Python (variables, functions, lists and dictionaries) and have Python 3.10 or newer installed. Run `python3 --version` to check. On Windows, use `py` in place of `python3`.

## 1. Set up the project

Make a folder for the project and a **virtual environment** inside it. A virtual environment keeps this project's packages separate from every other Python project on your computer, so versions never clash.

```bash
mkdir notes-app
cd notes-app
python3 -m venv .venv
```

Turn it on. You'll do this every time you open a new terminal for this project:

```bash
# macOS and Linux
source .venv/bin/activate

# Windows (PowerShell)
.venv\Scripts\Activate.ps1
```

Your prompt now starts with `(.venv)`. Install Flask and write it down in `requirements.txt`, so anyone (including a server) can install the same packages later:

```bash
pip install flask
pip freeze > requirements.txt
```

Add a `.gitignore` file so the environment and local secrets never end up on GitHub:

```text
.venv/
__pycache__/
*.db
.env
```

By the end, your project will look like this:

```text
notes-app/
├── app.py
├── requirements.txt
├── .gitignore
├── static/
│   └── styles.css
└── templates/
    ├── base.html
    ├── index.html
    ├── note.html
    └── 404.html
```

## 2. Your first route

Create `app.py`:

```python
from flask import Flask

app = Flask(__name__)


@app.route("/")
def home():
    return "Hello World!"


if __name__ == "__main__":
    app.run(debug=True)
```

Here's what each part does:

- `Flask(__name__)` creates the app. `__name__` tells Flask where your project lives, so it can find the `templates` and `static` folders.
- `@app.route("/")` is a **decorator**. It tells Flask: when someone visits `/`, the home page, run the function below.
- Whatever the function returns is the response. Here it's plain text.
- `debug=True` reloads the server every time you save a file and shows a detailed error page when something breaks. It's only for your own computer, as you'll see in step 9.

Run it:

```bash
python app.py
```

Open `http://127.0.0.1:5000/` and you'll see **Hello World!** Press Ctrl+C in the terminal to stop the server.

## 3. Routes with variables

A route can take part of the address as a variable. Add `from markupsafe import escape` at the top of `app.py`. Put this route below `home()`, above the `if __name__ == "__main__":` block.

```python
@app.route("/hello/<name>")
def hello(name):
    return f"Hello, {escape(name)}!"
```

Run `python app.py` again and visit `/hello/Orpheus`. `escape` makes sure the name displays as text. Flask takes whatever is in the `<name>` spot and passes it to your function. You can also say what type it should be: `<int:note_id>` only matches whole numbers and hands your function an `int`, which you'll use later to show one note.

## 4. Templates

Returning strings gets messy fast. Instead, Flask uses **templates**: HTML files with gaps that Python fills in, using a language called Jinja.

Make a `templates` folder and create `templates/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Notes</title>
  </head>
  <body>
    <h1>Hello {{ user_name }}!</h1>
  </body>
</html>
```

Update the Flask import and `home()` in `app.py` as shown. Keep your `hello()` route, its import and the server startup block at the end.

```python
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html", user_name="Mustafa")
```

`render_template` finds the file in `templates/`, fills in `{{ user_name }}` with the value you passed, and returns the finished HTML. Jinja also **escapes** what it fills in: if a variable contains `<script>`, it's shown as text instead of running. That protects you from a common attack called cross-site scripting.

Jinja can loop and make decisions too:

```html
{% if notes %}
  <ul>
    {% for note in notes %}
      <li>{{ note }}</li>
    {% endfor %}
  </ul>
{% else %}
  <p>No notes yet.</p>
{% endif %}
```

`{{ ... }}` prints a value, and `{% ... %}` runs logic like `if` and `for`.

## 5. A base template

Every page needs the same `<head>`, header and footer. Instead of copying them, put them in one **base template** and let each page fill in its own part.

Create `templates/base.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{% block title %}Notes{% endblock %}</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='styles.css') }}">
  </head>
  <body>
    <header><a href="{{ url_for('home') }}">📝 Notes</a></header>
    <main>
      {% with messages = get_flashed_messages() %}
        {% for message in messages %}
          <p class="flash">{{ message }}</p>
        {% endfor %}
      {% endwith %}
      {% block content %}{% endblock %}
    </main>
  </body>
</html>
```

Each `{% block %}` is a gap a page can fill. `url_for('home')` builds the address of the `home` function for you, so if you ever change a route's address, every link still works. The flashed messages part shows one-time messages, which you'll use in step 7.

## 6. Static files

CSS, images and JavaScript that never change are **static files**. Flask serves anything in the `static` folder. Create `static/styles.css`:

```css
body {
  font-family: system-ui, sans-serif;
  max-width: 40rem;
  margin: 2rem auto;
  padding: 0 1rem;
  line-height: 1.5;
}

header a {
  font-weight: bold;
  text-decoration: none;
}

.flash {
  background: #fff3cd;
  padding: 0.5rem 1rem;
  border-radius: 6px;
}

form {
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
}

input {
  flex: 1;
  padding: 0.5rem;
}

/* Hides a label on screen but keeps it for screen readers */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

The base template already links it with `url_for('static', filename='styles.css')`.

## 7. Save notes in a database

A Python list forgets everything when the server stops. Python comes with **SQLite**, a database that lives in a single file, so you don't need to install anything.

Replace `app.py` with this:

```python
import os
import sqlite3

from flask import Flask, abort, flash, g, redirect, render_template, request, url_for

app = Flask(__name__)
# Flask signs flashed messages with this key. Set a long random one on your server.
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-only-change-me")
DATABASE = "notes.db"


def get_db():
    # One connection per request, stored on Flask's g object
    if "db" not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row  # rows act like dictionaries
    return g.db


@app.teardown_appcontext
def close_db(error):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    db = sqlite3.connect(DATABASE)
    db.execute(
        "CREATE TABLE IF NOT EXISTS notes ("
        "id INTEGER PRIMARY KEY AUTOINCREMENT, "
        "body TEXT NOT NULL, "
        "created TIMESTAMP DEFAULT CURRENT_TIMESTAMP)"
    )
    db.commit()
    db.close()


init_db()


@app.route("/")
def home():
    notes = get_db().execute("SELECT * FROM notes ORDER BY created DESC").fetchall()
    return render_template("index.html", notes=notes)


@app.route("/add", methods=["POST"])
def add_note():
    body = request.form.get("note", "").strip()
    if not body or len(body) > 500:
        flash("Write a note between 1 and 500 characters.")
        return redirect(url_for("home"))
    db = get_db()
    db.execute("INSERT INTO notes (body) VALUES (?)", (body,))
    db.commit()
    flash("Note added.")
    return redirect(url_for("home"))


@app.route("/notes/<int:note_id>")
def show_note(note_id):
    note = get_db().execute("SELECT * FROM notes WHERE id = ?", (note_id,)).fetchone()
    if note is None:
        abort(404)
    return render_template("note.html", note=note)


@app.route("/notes/<int:note_id>/delete", methods=["POST"])
def delete_note(note_id):
    db = get_db()
    db.execute("DELETE FROM notes WHERE id = ?", (note_id,))
    db.commit()
    flash("Note deleted.")
    return redirect(url_for("home"))


if __name__ == "__main__":
    app.run(debug=True)
```

A few things to notice:

- **The `?` placeholders.** Never put user input into SQL with an f-string. `"... VALUES (?)", (body,)` lets SQLite insert the value safely, which stops **SQL injection**, where someone types SQL into your form to read or wipe your database.
- **`methods=["POST"]`.** Routes answer `GET` requests by default, which is what a browser sends when you open a page. Anything that changes data should only accept `POST`, so a link or a page preload can't add or delete notes by accident.
- **Redirect after POST.** After saving, the app sends the browser back to `/`. Without that, refreshing the page would submit the form again and add the note twice.
- **`flash()`** stores a message that shows once on the next page, using the `SECRET_KEY` to sign it.
- **`abort(404)`** stops and returns a "not found" page when a note doesn't exist.

Now update `templates/index.html` to extend the base template, show a form and list the notes:

```html
{% extends "base.html" %}

{% block content %}
  <h1>Notes</h1>

  <form action="{{ url_for('add_note') }}" method="post">
    <label for="note" class="visually-hidden">A note</label>
    <input id="note" name="note" placeholder="Write a note" required maxlength="500">
    <button type="submit">Add</button>
  </form>

  {% if notes %}
    <ul>
      {% for note in notes %}
        <li>
          <a href="{{ url_for('show_note', note_id=note['id']) }}">{{ note['body'] }}</a>
        </li>
      {% endfor %}
    </ul>
  {% else %}
    <p>No notes yet. Add the first one!</p>
  {% endif %}
{% endblock %}
```

And create `templates/note.html` for a single note, with a delete button:

```html
{% extends "base.html" %}

{% block title %}Note {{ note['id'] }}{% endblock %}

{% block content %}
  <p>{{ note['body'] }}</p>
  <p><small>Added {{ note['created'] }}</small></p>

  <form action="{{ url_for('delete_note', note_id=note['id']) }}" method="post">
    <button type="submit">Delete this note</button>
  </form>
{% endblock %}
```

Delete is a small form with a button, not a link, because it changes data and so must be a `POST`.

Restart the server, add a few notes, stop the server with Ctrl+C and start it again. Your notes are still there, in `notes.db`.

## 8. Error pages and a JSON API

### A friendlier 404

Create `templates/404.html`:

```html
{% extends "base.html" %}

{% block content %}
  <h1>Not found</h1>
  <p>That page doesn't exist. <a href="{{ url_for('home') }}">Back to your notes</a>.</p>
{% endblock %}
```

Put both functions from this step above `if __name__ == "__main__":` in `app.py`. Flask needs to register them before `app.run()` starts the server. Here's the error handler.

```python
@app.errorhandler(404)
def not_found(error):
    return render_template("404.html"), 404
```

Returning a tuple sets the status code, so browsers and search engines still know the page wasn't found. Try `/notes/9999`.

### JSON for other programs

Web apps often answer with **JSON** so other programs (a phone app, a bot, JavaScript on another page) can use the data. In Flask, returning a list or a dictionary sends JSON:

```python
@app.route("/api/notes")
def api_notes():
    rows = get_db().execute("SELECT id, body, created FROM notes ORDER BY created DESC").fetchall()
    return [dict(row) for row in rows]
```

Visit `/api/notes` and you'll see your notes as JSON. You can try it from the terminal too:

```bash
curl http://127.0.0.1:5000/api/notes
```

## 9. Deploy it

Flask's built-in server is for your own computer only. **Never deploy with `debug=True`**: its error page lets anyone who sees it run Python code on your server.

Everyone who can reach this example can read, add and delete notes. Use sample data only. For private notes, add sign-in, access checks and protection against cross-site request forgery before publishing.

On a Linux host, use a production server such as Gunicorn:

```bash
pip install gunicorn
pip freeze > requirements.txt
gunicorn app:app
```

`app:app` means "the `app` object inside `app.py`". Before you deploy:

- Set `SECRET_KEY` to a long random value in your host's environment variables. Generate one with `python -c "import secrets; print(secrets.token_hex(32))"`.
- Make sure the start command is `gunicorn app:app`, not `python app.py`, so debug mode stays off.
- Check where your host keeps files. Some hosts wipe the disk on every deploy or restart, which would delete `notes.db`. If yours does, use a database service it offers instead of SQLite.
- Follow your host's current Flask instructions for the start command and HTTPS, since every host sets these up a little differently.

## 10. Before you share it

- Keep secrets out of the repository. Use environment variables, and keep `.env` files in `.gitignore`.
- Put the exact install and run commands in your README, starting from `python3 -m venv .venv`.
- Open the deployed link in a private browser window to check it works without your login or cookies.
- Try to break it: submit an empty note, a very long note, and `<b>hello</b>` (it should show as text, not bold).
- Write down what broke and what you learned, not only what the finished app does.

## Where to go next

- Add an edit page for notes, with a `GET` route that shows a filled-in form and a `POST` route that saves it.
- Add accounts so each person sees only their own notes. The [Flask-Login](https://flask-login.readthedocs.io) extension handles sessions.
- Split a growing app into **blueprints**, Flask's way of grouping related routes into separate files.
- Read the official [Flask tutorial](https://flask.palletsprojects.com/en/stable/tutorial/), which builds a full blog with these same ideas.

*Originally written by Mustafa, and expanded here with a database, a JSON API and deployment steps.*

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
