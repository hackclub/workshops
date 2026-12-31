---
title: "Building Your Own Social Media w/ 🔥 Firebase 🏰"
description: "At the end of this workshop, you'll create your very own social media app that handles users and posts."
type: jam
authors:
  - { name: "InternetRamen" }
source: "https://jams.hackclub.com/jam/building-social-media-apps"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "1.5 hours"
thumbnail: "https://cdn.hackclub.com/01a28fe8-5564-741f-8b6f-21eb51df2b93/0000slide_16_9_-_3__1__50.webp"
imported: true
last_checked: 2026-12-30
slides: "https://www.figma.com/proto/erQf158AHyOtwmEqWUyI1p/Building-your-own-social-media-app?node-id=2-4&scaling=contain&page-id=2%3A2"
slides_source: "https://www.figma.com/file/erQf158AHyOtwmEqWUyI1p/Building-your-own-social-media-app?node-id=2%3A2"
slides_pdf: "https://cdn.hackclub.com/01a2b69c-9acb-7ae0-a49b-f57ee737a766/building_your_own_social_media_app.pdf"
changed: improved
---

At the end of this workshop, we'll create a social media app that handles users and posts.
We'll be using [Firebase](https://firebase.google.com) SDKs to help us with user authentication and data storage.

Here's a demo of something you could build:
![Demo](https://cdn.hackclub.com/01a28fe8-3957-7860-85e7-547cf8d28608/0document.png)

#### Pre-requisites

Ideally, you have a basic understanding of HTML, CSS, and JavaScript, but if this is your first workshop, feel free to ask for help!

## Brainstorming

<details>
<summary>Brain Fact!</summary>

The human brain weighs 3 pounds

</details>
The foundation of any social media app is creating and loading some sort of post. Think of any popular social media (Instagram, Reddit, YouTube, or even a recipe app). Share your ideas with the club!

## Setting up

[Set up a web page](/docs/place-to-code/#a-web-page) on your own computer, then make a second page called `create.html` with the same starter in it. Remove the starter's stylesheet link and script tag from both files. Open the folder with a local web server, for example by running `python -m http.server 8000 --bind 127.0.0.1` in that folder, then visit `http://localhost:8000/`.

```
index.html
create.html
```

These are the two pages we'll be using for our app. `index.html` is the home page where we'll load posts and sign in, and `create.html` is where users can create posts.

On each page, add a `<style>` tag in the `<head>` and a `<script type="module">` tag at the end of the `<body>`. Conventionally, you'd have these in other files and link them to the HTML file, but for simplicity, we'll just keep them in the same file.

### Creating a Firebase account

Head over to [Firebase Console](https://console.firebase.google.com/u/0/) and log in with Google. Once you're in, create a new project and name it whatever you want.

Then, click and enable `Authentication` and `Firestore Database`.
![Console](https://cdn.hackclub.com/01a28fe8-3e35-7c08-b874-4a54829df51a/0image-1.png)

**Authentication**

1. Click `Get Started`
2. Click `Sign-in method` and enable `Google`
3. Enable and save

Under **Authentication → Settings → Authorized domains**, add `localhost` for this practice project if it's missing. [New projects don't include it by default](https://firebase.google.com/docs/auth/faq-and-troubleshooting). Use the same host and port for both pages. If you deploy later, authorize the deployed hostname too.

**Firestore**

<details>
<summary>Shark Fact!</summary>

Sharks...do not have bones

</details>

1. Create a Firestore database in Standard edition and choose the location that suits your project.
2. Choose production mode so access starts out locked down.

After creating the database, open **Firestore Database → Rules**. In this new practice project, replace the rules with these and click **Publish**. Everyone can read the posts, including the author label and user ID, so use made-up examples and no private information. Only signed-in users can add posts. Updates and deletions stay disabled.

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{postId} {
      allow read: if true;
      allow create: if request.auth != null
        && request.resource.data.keys().hasOnly(['name', 'description', 'author', 'authorUid'])
        && request.resource.data.authorUid == request.auth.uid
        && request.resource.data.name is string
        && request.resource.data.name.size() > 0
        && request.resource.data.name.size() <= 80
        && request.resource.data.description is string
        && request.resource.data.description.size() > 0
        && request.resource.data.description.size() <= 500
        && request.resource.data.author is string
        && request.resource.data.author.size() <= 100;
    }
  }
}
```

The [rules check the fields](https://firebase.google.com/docs/firestore/security/rules-fields) and tie `authorUid` to the signed-in account. The sample uses “Dog fan” as the author label. You can change it to a nickname. Keep the collection name `posts` in both pages and in the rules.

### Creating an app in Firebase

![Console](https://cdn.hackclub.com/01a28fe8-40f4-7ec9-a152-04943ab9882f/0image-3.png)

1. Click the `</>` icon
2. Name your app anything
3. Click `Use a <script> tag`
4. Keep this code snippet on hand, we'll need it later

Here is what the code snippet looks like and what each line does:

```html
<script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js"; // imports the initializeApp function from the Firebase SDK
    const firebaseConfig = {
        apiKey: "YOUR_FIREBASE_API_KEY",
        authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
        projectId: "YOUR_PROJECT_ID",
        messagingSenderId: "YOUR_SENDER_ID",
        appId: "YOUR_APP_ID",
    }; // specific details unique to your web app. This lets Firebase know that you want to access your services and not someone else's
    const app = initializeApp(firebaseConfig); // load the Firebase app
</script>
```

> Copy your own `firebaseConfig` object from Firebase into both pages. Keep the same SDK version throughout. Each page should have one module script and call `initializeApp` just once.

## Logging in

![Logs](https://cdn.hackclub.com/01a28fe8-439b-770d-aef2-f79ea3e47ef8/1image-4.png)

Head over to `index.html`. Firebase makes it super easy to add user authentication to your app. We'll be using Google Sign-In, but you can use any of the other methods Firebase provides.

First, create a button with `Sign in with Google`. We'll use the id `login` to add an event listener.

```html
<button id="login">Sign in with Google</button>
```

Firebase gives us a really useful `signInWithPopup` and `GoogleAuthProvider` to handle user authentication.

In your existing module script, add just the contents between the Firebase snippet’s script tags. Put the rest of this page’s JavaScript in that same script.

Then, import these Firebase functions. This lets us use pre-written functions in our code. Specifically, we want to use `getAuth` to load the authentication, `signInWithPopup` to prompt the user with a popup to log in, and `GoogleAuthProvider` to tell Firebase that we want to use Google.

```js
import {
    getAuth,
    signInWithPopup,
    GoogleAuthProvider,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
```

Initialize `getAuth` and the `GoogleAuthProvider`.

```js
const auth = getAuth();
const provider = new GoogleAuthProvider();
```

Now, we can add an event listener to the `login` button. Try making it so that when the user clicks the button, we call `signInWithPopup`.

<details>
<summary>Solution!</summary>


```js
document.getElementById("login").addEventListener("click", () => {
    signInWithPopup(auth, provider).then(() => {
        window.location.href = "./create.html";
    });
});
```


</details>

<details>
<summary>Your HTML Body should look something like this when finished.</summary>


```html
<button id="login">Sign in with Google</button>
<script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
    import {
        getAuth,
        signInWithPopup,
        GoogleAuthProvider,
    } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
    const firebaseConfig = {
        apiKey: "YOUR_FIREBASE_API_KEY",
        authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
        projectId: "YOUR_PROJECT_ID",
        messagingSenderId: "YOUR_SENDER_ID",
        appId: "YOUR_APP_ID",
    };
    const app = initializeApp(firebaseConfig);
    const auth = getAuth();
    const provider = new GoogleAuthProvider();

    const login = document.getElementById("login");
    login.addEventListener("click", () => {
        signInWithPopup(auth, provider).then(() =>
            window.location.href = "./create.html"
        );
    });
</script>
```


</details>

![Login button](https://cdn.hackclub.com/01a28fe8-46b2-7ead-a212-77717c2cd3db/7image-5.png)
Test it out! After the sign-in popup you should land on the still-empty `create.html` page. <small>[Need help?](https://firebase.google.com/docs/auth/web/google-signin)</small>

## Creating a post

![A humpback whale jumping out of the sea](https://cdn.hackclub.com/01a28fe8-4a7f-7007-a1a6-d4e7a88dd994/3image-7.png)

<details>
<summary>Whale Fact!</summary>

Whales can get SUNBURNS

</details>

Head over to `create.html`. I'm going with your average dog personality-sharing app. Use `name` for the dog and `description` for its personality. Start with those exact field names so our rules and the feed agree.

First, create a form for users to enter their information.

```html
<form id="form">
    <input id="name" type="text" placeholder="Name" maxlength="80" required />
    <input id="description" type="text" placeholder="Description" maxlength="500" required />
    <button type="submit">Submit</button>
</form>
```

This is just a basic form with 2 inputs and a submit button. Adding IDs to each input allows us to access the values on submit. Adding an ID to the form allows us to add an event listener to it.

Put the form before the module script. In the script, initialize Firebase with the same config as on the home page. `getAuth()` restores the sign-in for this site and `getFirestore()` connects to the database.

The submit handler needs to do four things.

1. Call `e.preventDefault()` so the browser doesn't reload before the write finishes.
2. Wait for `auth.authStateReady()` before reading `auth.currentUser`. If there's no user, send them back to sign in. The database rules enforce this even if somebody skips the form.
3. Read the two fields and pass them to `addDoc` with the signed-in user's ID. Firestore creates `posts` on the first write, so there's no need to make sample documents in the console.
4. Wait for the write to succeed before going home. If it fails, keep the form open so you can fix the problem.

Here's my complete `create.html` body. Replace the example config as before.

<details>
<summary>Your HTML Body should look something like this when finished.</summary>


```html
<form id="form">
    <input id="name" type="text" placeholder="Name" maxlength="80" required />
    <input id="description" type="text" placeholder="Description" maxlength="500" required />
    <button type="submit">Submit</button>
</form>
<script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
    import {
        getAuth,
    } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
    import {
        getFirestore,
        addDoc,
        collection,
    } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
    const firebaseConfig = {
        apiKey: "YOUR_FIREBASE_API_KEY",
        authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
        projectId: "YOUR_PROJECT_ID",
        messagingSenderId: "YOUR_SENDER_ID",
        appId: "YOUR_APP_ID",
    };
    const app = initializeApp(firebaseConfig);
    const auth = getAuth();
    const db = getFirestore();
    const form = document.getElementById("form");
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        await auth.authStateReady();
        const currentUser = auth.currentUser;
        if (!currentUser) {
            alert("Please sign in first");
            window.location.href = "./index.html";
            return;
        }

        const name = document.getElementById("name").value.trim();
        const description = document.getElementById("description").value.trim();
        if (!name || !description) {
            alert("Fill in both fields.");
            return;
        }

        try {
            await addDoc(collection(db, "posts"), {
                name,
                description,
                author: "Dog fan",
                authorUid: currentUser.uid,
            });
            window.location.href = "./index.html";
        } catch (error) {
            console.error(error);
            alert("Couldn't save your post. Check your sign-in and Firestore rules.");
        }
    });
</script>
```


</details>

## Loading posts

This is where it gets good. We'll be loading posts from the database and displaying them on the home page. Head over to `index.html`.

Above the home page's existing module script, add a link for returning users and a container for the posts.

```html
<a href="./create.html">Create a post</a>
<div id="posts">Loading posts…</div>
```

At the end of that **same module script**, after the login code and before `</script>`, add the following block once.

```js
import {
    getFirestore,
    getDocs,
    collection,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const db = getFirestore(app);
const feed = document.getElementById("posts");

try {
    const posts = await getDocs(collection(db, "posts"));
    feed.textContent = posts.empty ? "No posts yet!" : "";
    posts.forEach((doc) => {
        const post = doc.data();
        const card = document.createElement("article");
        const heading = document.createElement("h2");
        const description = document.createElement("p");
        heading.textContent = post.name + " • " + post.author;
        description.textContent = post.description;
        card.append(heading, description);
        feed.append(card);
    });
} catch (error) {
    console.error(error);
    feed.textContent = "Couldn't load posts. Check the console and Firestore rules.";
}
```

`getDocs` reads the collection once when the page loads. `await` waits for that snapshot. `forEach` visits each document and `textContent` displays what someone wrote as plain text, even if they typed HTML.

Try it! Sign in, add a dog's name and a funny description, then submit. Your post should show up on the home page and stay there after a refresh. To change the fields for your own idea, update the form, write handler, rules and feed together.

## Not-so-full list of customizations
 - Change the styling
 - Change how posts are loaded
 - Change fields
 - Add cosmetic elements
