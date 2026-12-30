---
title: "Web Login"
description: "Build a secure web login page using Firebase & JavaScript."
type: workshop
authors:
  - { name: "tanishq-soni", github: "tanishq-soni" }
source: "https://workshops.hackclub.com/login_auth/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/019e0761-f957-7667-a508-5e6bb5af0f27/unknown-2__1___1_.png"
imported: true
last_checked: "2026-12-27"
changed: rewritten
---
In this workshop, you'll build a secure web login page using [Firebase](https://firebase.google.com/).

Firebase is a platform developed by Google for creating mobile and web applications.

You will make something like this 👇

![live gif](https://cdn.hackclub.com/01a29d47-f2b1-7a24-9304-865aa37ba2cd/loginv2.gif)

### Getting Started 🚀

To get started, you should have a basic knowledge of:

- HTML
- CSS
- JavaScript

So let's begin 💨

## Creating a Firebase project 💻

First, you will need to [sign in to Firebase](https://firebase.google.com/) using a Google account. If you don't have one, you can [create one here](https://accounts.google.com/signup). After signing in, click `Go to console` in the top right corner.

The screenshots below come from an older design of the Firebase console. The forms still ask for the same things, but buttons and menus may sit in different places, so follow the names in the text.

In the console, click the button to create a new Firebase project.

Here you have to give a name to your Firebase project such as `Login-auth`.

![Naming the new project Login-auth](https://cdn.hackclub.com/01a29d47-f90b-7987-a731-541657fc3a6d/3.png)

Click `Continue`. You may be offered AI assistance and Google Analytics: you don't need either for this workshop. Then click `Create project` and wait until you see `Your new project is ready`.

Hooray! 🎉 You just created a new Firebase project.

## Connecting Firebase to your webpage 🔗

On your project's overview page, click the Web icon, `</>` (if you don't see it, click `Add app` first). It asks you for a nickname for your app. For this workshop we will use `login-auth`. Then click `Register app`.

![Registering a web app with the nickname login-auth](https://cdn.hackclub.com/01a29d47-fc95-7c26-bb36-34081e0c6260/8.png)

Here is an **important** part!

You will now see some JavaScript code. This code helps your website connect to your Firebase project. Copy the `firebaseConfig` object (the part between `{` and `}` after `const firebaseConfig =`) and keep it somewhere, because you'll paste it into your code later.

Next, you need to turn on **Email/Password** sign-in. Open `Authentication` in your Firebase project (click `Get started` if you're asked). Go to the `Sign-in method` tab.

![The Sign-in method tab listing the sign-in providers](https://cdn.hackclub.com/01a29d47-feef-77af-879b-b88757eb681f/11.png)

Click **Email/Password**, enable it, then click `Save`.

![The Email/Password provider switched on](https://cdn.hackclub.com/01a29d47-ff9e-7d35-9010-524b038a14e3/12.png)

Now add someone who can log in. Click on the `Users` tab, then `Add user`, type an email address you control and a fresh test password, and click `Add user` again. Use a made-up password, not one you use anywhere else.

![Adding a user with an email and a password](https://cdn.hackclub.com/01a29d48-034f-7d34-8591-7be7c4755869/14.png)

## Designing a webpage 🖊️

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. Use one of those two ways rather than double-clicking the HTML file: the JavaScript we write is a module, and browsers won't load modules from a file on disk.

### Coding Part </>

#### HTML

In `index.html`, the `<body>` tag holds everything you see on the page. You need two divisions inside it: the first one is for logging in, and the second is for logging out.

##### Division 1:

Create your first division (`<div>`) with a class `main_div` and the ID `login_div`. Give it a heading, two input fields with `type` set to `email` and `password` (with the IDs `email_field` and `password_field`), and a button with the ID `login_button`. The `placeholder` attribute shows a short hint inside an empty field.

```html
<div class="main_div" id="login_div">
  <h3>Login Authentication</h3>
  <input type="email" placeholder="Email..." id="email_field" />
  <input type="password" placeholder="Password..." id="password_field" />
  <button id="login_button">Login</button>
</div>
```

##### Division 2:

Create your second division just below the first, with the class `loggedin_div` and the ID `user_div`. This one holds a logout button with the ID `logout_button`.

```html
<div class="loggedin_div" id="user_div">
  <h3>YAYYY! You successfully logged-in using Firebase.....</h3>
  <button id="logout_button">Logout</button>
</div>
```

Here is the whole `index.html`:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Login Authentication</title>
    <link href="style.css" rel="stylesheet" />
  </head>
  <body>
    <div class="main_div" id="login_div">
      <h3>Login Authentication</h3>
      <input type="email" placeholder="Email..." id="email_field" />
      <input type="password" placeholder="Password..." id="password_field" />
      <button id="login_button">Login</button>
    </div>
    <div class="loggedin_div" id="user_div">
      <h3>YAYYY! You successfully logged-in using Firebase.....</h3>
      <button id="logout_button">Logout</button>
    </div>
    <script type="module" src="script.js"></script>
  </body>
</html>
```

Note the `type="module"` on the script tag. It lets `script.js` use `import` to load Firebase.

![Both divisions showing at once, before any JavaScript](https://cdn.hackclub.com/01a29d48-060a-7461-9ed8-8952349851e1/0u1.png)

As you can see, both divisions are being displayed on the same page. The second one, with the logout button, should only appear after the user has logged in. For that, we need JavaScript.

#### JavaScript

JavaScript handles the logic of your webpage, and it all goes in `script.js`. You only have to write a small amount, because Firebase has ready-made functions for authentication. The [Firebase documentation on web authentication](https://firebase.google.com/docs/auth/web/start) has more information.

First, load the two parts of Firebase we need (the main part, and the part that signs people in), then connect to your project. Replace the `firebaseConfig` below with **the one you copied**:

```javascript
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  appId: 'YOUR_APP_ID',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
```

The `apiKey` isn't a password: it only says which project to talk to, and every visitor's browser can see it. The users' passwords are checked by Firebase's servers and never appear in your code.

Next, we ask Firebase to tell us whether someone is signed in. `onAuthStateChanged` runs our function when the page loads, and again every time someone logs in or out:

```javascript
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in.
    document.getElementById('user_div').style.display = 'flex'
    document.getElementById('login_div').style.display = 'none'
  } else {
    // No user is signed in.
    document.getElementById('user_div').style.display = 'none'
    document.getElementById('login_div').style.display = 'flex'
  }
})
```

In the code above `flex` shows a division (and lets our CSS lay it out in a column later) and `none` hides it, so exactly one of the two is on screen.

![Only the login division showing](https://cdn.hackclub.com/01a29d48-0440-7200-80c8-4a2f6f4e94e0/c1.png)

This only changes what the page shows. Anyone can reveal a hidden `<div>` with the browser's developer tools, so never put secrets in the HTML. Private data belongs in a database whose security rules check who is signed in.

Now make the two buttons work.

##### Function login()

Firebase's [`signInWithEmailAndPassword`](https://firebase.google.com/docs/auth/web/password-auth) function signs in an existing user. We read the two fields, clear the password box so it won’t stay filled in after logout, then pass those values to Firebase. We show a message if something goes wrong, such as a wrong email or password:

```javascript
function login() {
  const userEmail = document.getElementById('email_field').value
  const userPass = document.getElementById('password_field').value
  document.getElementById('password_field').value = ''

  signInWithEmailAndPassword(auth, userEmail, userPass).catch((error) => {
    window.alert('Error : ' + error.message)
  })
}
```

##### Function logout()

For logout add the following code below the login function:

```javascript
function logout() {
  signOut(auth)
}
```

Finally, connect the buttons to the functions:

```javascript
document.getElementById('login_button').addEventListener('click', login)
document.getElementById('logout_button').addEventListener('click', logout)
```

Here is your final `script.js`:

```javascript title="script.js"
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'

// Replace this with your own project's config
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  appId: 'YOUR_APP_ID',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in.
    document.getElementById('user_div').style.display = 'flex'
    document.getElementById('login_div').style.display = 'none'
  } else {
    // No user is signed in.
    document.getElementById('user_div').style.display = 'none'
    document.getElementById('login_div').style.display = 'flex'
  }
})

function login() {
  const userEmail = document.getElementById('email_field').value
  const userPass = document.getElementById('password_field').value
  document.getElementById('password_field').value = ''

  signInWithEmailAndPassword(auth, userEmail, userPass).catch((error) => {
    window.alert('Error : ' + error.message)
  })
}

function logout() {
  signOut(auth)
}

document.getElementById('login_button').addEventListener('click', login)
document.getElementById('logout_button').addEventListener('click', logout)
```

Your website should look like this 👇

![live](https://cdn.hackclub.com/01a29d48-05fe-7125-8f76-f7ce06530415/0login_2.1.gif)

Try logging in with your test email and password. Check that the welcome message appears, then click Logout. Try again with a wrong password and make sure you get an error and stay on the login screen. If nothing happens at all, press <kbd>F12</kbd> and read the errors in the **Console**: a mistake in the config usually shows up there.

As you can see, the main goal of this workshop is completed here. To make your webpage look cool you need to add some custom CSS.

#### CSS

The `style.css` file gives styles and designs to your webpage. Each rule names what to style (an element, a class or an ID), followed by the styles between `{` and `}`. Put this in it:

```css title="style.css"
body {
  background: #000000;
  color: #fff;
  margin: 0;
  font-family: system-ui, sans-serif;
  text-align: center;
}

/* Both divisions: a narrow column in the middle of the page */
.main_div,
.loggedin_div {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 300px;
  margin: 100px auto;
  padding: 0 16px;
}

/* Hidden until Firebase says someone is signed in */
#user_div {
  display: none;
}

input,
button {
  padding: 12px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
}

button {
  background: #f45b55;
  color: #fff;
  cursor: pointer;
}
```

You can pick different colors with a [color picker](https://www.google.com/search?q=color+picker), and look up any property in the [CSS documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference).

Yayyy 🎊! You are done!!

## Hooray!🎉

You finished the Web Login Authentication Workshop by completing all tasks:

- [x] Creating a Firebase project.
- [x] Connecting Firebase to your webpage.
- [x] Designing a webpage.

## ⚡ What's Next?

Now, how you can expand it? Try adding some other features to it with the help of the [Firebase Guide](https://firebase.google.com/docs/auth/web/start)

Here are some examples 👇

- `create account` feature so a user can create a new account.
- `Email verification` feature.
- `Anonymous Login` feature so a user can visit the page without login.

### ⭐ How to do each of them

#### Create Account

In this feature, you can type an email and password of your choice and click on `create an account`. The method is [`createUserWithEmailAndPassword`](https://firebase.google.com/docs/auth/web/password-auth#create_a_password-based_account).

#### Email verification

In this feature, you can send a verification email to verify your account after login. The method is [`sendEmailVerification`](https://firebase.google.com/docs/auth/web/manage-users#send_a_user_a_verification_email).

#### Anonymous Login

In this feature, you can log in anonymously without entering an email or password. The method is [`signInAnonymously`](https://firebase.google.com/docs/auth/web/anonymous-auth).
