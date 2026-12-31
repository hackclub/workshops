---
title: "Todo App"
description: "Create a full-stack To-do App using React and Firebase."
type: workshop
authors:
  - { name: "giridhar7632", github: "giridhar7632" }
source: "https://workshops.hackclub.com/full_stack_todo_app/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "2 hours"
thumbnail: "https://cdn.hackclub.com/01a29d47-e1ec-76fc-a78e-613d025b0e11/0todo_app.png"
imported: true
last_checked: "2026-12-27"
changed: improved
---
The combination of React and Firebase can move web applications to a whole new level. In this workshop, you will create an awesome full-stack To-do App using React for front-end and Firebase real-time database as back-end. By the end of this workshop, you will learn about Forms in React and implementing CRUD operations using Firebase. 

We are going to build something similar to this. 👇

![Final todo app](https://cdn.hackclub.com/01a29d47-e1ec-76fc-a78e-613d025b0e11/0todo_app.png)

This workshop should take about two hours to complete.

## Prerequisites

- You should have a basic understanding of HTML, CSS, and JavaScript.
- You should also know some concepts of ES6 features of JavaScript.
- You should be familiar with the fundamentals of React and React Hooks. 
- It's also good if you have a little bit of knowledge about Firebase. But don't worry, we will cover everything from scratch.

## Coding Environment

You need [Node.js](/docs/place-to-code/#nodejs) on your own computer. Open a terminal and make a React project with [Vite](https://vite.dev), then add Firebase to it:

```sh
npm create vite@latest todo-app -- --template react
cd todo-app
npm install
npm install firebase
```

If it asks to install and start right away, choose no.

Open the `todo-app` folder in your code editor. First, the icons: add this line inside the `<head>` of `index.html`.

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />
```

Then replace everything in `src/App.css` with these styles, so that we can focus only on React and Firebase:

```css title="src/App.css"
body {
  margin: 0;
  background: #f3f4f8;
  font-family: system-ui, sans-serif;
}

.App {
  max-width: 480px;
  margin: 0 auto;
  padding: 32px 16px;
  color: #1f2d3d;
}

.App h1 {
  text-align: center;
}

.input {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.input input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  border: 1px solid #c5cbd6;
  border-radius: 8px;
  font-size: 16px;
}

button {
  border: 0;
  border-radius: 8px;
  padding: 12px;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

.add-btn {
  background: #338eda;
}

.add-btn i {
  margin-right: 8px;
}

.del-btn {
  background: #ec3750;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  background: white;
}

.task {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.task p {
  margin: 0;
  overflow-wrap: anywhere;
}
```

Remove the line `import './index.css'` from `src/main.jsx`, and replace everything in `src/App.jsx` with this:

```jsx title="src/App.jsx"
import React from 'react'
import './App.css'

function App() {
  return (
    <div className="App">
      <h1>Todo App</h1>
    </div>
  );
}

export default App;
```

Now run `npm run dev` and open the address it prints. If you see the title, you are good to go.

## Creating a Firebase Project

You can access [Firebase](https://firebase.google.com) with your Google account.

> **Firebase**: Google's Firebase is Backend-as-a-Service(BaaS), which makes it easy to add a back-end to our applications without writing server code.

We are going to use Firebase Realtime Database as a database for our Todo App. 

The **Firebase Realtime Database** is cloud-hosted. Data is stored as JSON and synchronized in real-time to every connected client. When you add a task in one tab, you can watch it appear in another.

Open [Firebase](https://firebase.google.com) and, after signing in, click `Go to console` in the top right corner.

The console gets redesigned from time to time, so if a button isn't quite where these steps say, look for the same words nearby.

1. Click the button to create a new Firebase project. If you don't have any projects yet, it's the main thing on the page.
2. Name your project as you wish and click `Continue`.
3. You may be asked about AI assistance and Google Analytics. You don't need either for this workshop.
4. Click `Create project`, wait for it to finish, then click `Continue`.

🎉 Bingo!!! Your Firebase project is created.

Then let's configure our Project with Firebase.

## Configuring Project with Firebase

1. On the project overview page, click the Web `(</>)` icon. If you don't see it, click `Add app` first.
2. Give your app a nickname and click `Register app`.

Firebase now shows you your app's credentials. This code helps your project connect to your Firebase project. Copy the `firebaseConfig` object.

Hop on to your project and create a new file, `Firebase.js`, inside the `src` folder.

In `Firebase.js`, import what you need from the `firebase` package, which you already installed, and paste the config you copied. Your `Firebase.js` file will be like this, with **your own values**:

```js title="src/Firebase.js"
import { initializeApp } from 'firebase/app' // <–– importing firebase
import { getAuth, signInAnonymously } from 'firebase/auth'
import { getDatabase } from 'firebase/database' // <–– and its database

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  databaseURL: 'YOUR_DATABASE_URL',
  projectId: 'YOUR_PROJECT_ID',
  appId: 'YOUR_APP_ID'
}

const app = initializeApp(firebaseConfig) // <–– initializing firebase
export const db = getDatabase(app)
const { user } = await signInAnonymously(getAuth(app))
export const listPath = `todo/${user.uid}`
```

Keep any extra lines Firebase gave you. It's fine if there's no `databaseURL` yet: you'll add it in the next step.

These values identify your project to Firebase. They end up in the code every visitor downloads, so what protects your data is the database's security rules, not hiding the config.

## Creating Database

Now let's create a database for our application.

First open **Authentication** in your project. Under **Sign-in method**, enable **Anonymous** and save. The [anonymous sign-in](https://firebase.google.com/docs/auth/web/anonymous-auth) in `Firebase.js` gives this browser a user ID. We’ll use it to keep each person’s list separate.

1. Open **Realtime Database** in the Firebase console.
2. Click `Create Database`.
3. Pick a location, choose to start in **locked mode**, and finish.

Your Realtime Database is created, holding `null` (nothing). Its address is at the top of the page. Make sure it's the same as the `databaseURL` in your `Firebase.js`, and add it if that line is missing.

On the **Rules** tab, replace the rules on this new database with the following and click **Publish**.

```json
{
  "rules": {
    "todo": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

Here `$uid` matches one path segment. The [database rules](https://firebase.google.com/docs/database/security/rules-conditions) check that it matches the signed-in user. Our `listPath` points at that person’s part of the tree. Use practice tasks, as clearing browser data can lose access to this anonymous account.

Now that we have a database let's create a Todo App using the database.

## CRUD Operations

CRUD stands for Create, Read, Update, and Delete.

These are the four most basic operations that can be performed with most traditional database systems, and they are the backbone for interacting with any database. 

![A diagram of a database with four operations under it: create, read, update and delete](https://cdn.hackclub.com/01a2cd3b-e89b-796f-844c-f77cfa5abc9b/crud.png)

If you want to learn more theory about CRUD, check it [here](https://en.wikipedia.org/wiki/Create,_read,_update_and_delete)

## Creating Todo App

Let's create the interface of the Todo App to perform CRUD operations.

Create a new folder inside the `src` folder and name it as `components`. All of our Todo App components will be in this folder.

### Inputting a Todo

Create a new file in the `components` folder and name it `Input.jsx`. Import `React` into the component, create the functional component and export it.

```jsx
import React from 'react'

function Input() {
  return null // code goes here
}
 
export default Input
```

Also, import the database from the `Firebase.js` file you created before at the top, to use it inside this component.

```jsx
import { db, listPath } from '../Firebase'
```

Create a `div` with a class of `input` inside the component.  

```jsx
import React from 'react'
import { db, listPath } from '../Firebase'

function Input() {
  return (
    <div className="input">
      {/* code goes here*/}
    </div>
  )
}

export default Input
```

Add an `input` and a button `Add Todo` with a class of `add-btn` inside the `div` element.

```html
<div className="input">
  <input type="text" placeholder="Enter a Todo..." />
  <button className="add-btn">
  <i className="fa fa-plus-circle" aria-hidden="true"></i><span id="btn-text">Add Todo</span> 
  </button>
</div>
```

Here, `<i className="fa fa-plus-circle">` is the [plus icon](https://fontawesome.com/v4.7.0/icon/plus-circle) from [Font Awesome](https://fontawesome.com/v4.7.0/icons/) for styling. We linked Font Awesome in `index.html` before.

Form elements like `<input>`, `<select>` and `<textarea>` in React are slightly different from those of HTML. In HTML, they are responsible on their own to handle the user input and update their respective values. But in React, the forms are controlled by components using state. Learn more about React forms [here](https://react.dev/reference/react-dom/components/input).

Create a state value and update it every time the input changes using the `handleChange` function.

```jsx
import React, { useState } from 'react' // <–– importing useState hook
import { db, listPath } from '../Firebase'

function Input() {
  const [task, setTask] = useState('') // <–– creating state variable

  function handleChange(e) {
    setTask(e.target.value) // <–– updating the state value
  }

  return (
    <div className="input">
      <input type="text" placeholder="Enter a Todo..." value={task} onChange={handleChange} />
      <button className="add-btn">
      <i className="fa fa-plus-circle" aria-hidden="true"></i><span id="btn-text">Add Todo</span> 
      </button>
    </div>
  )
}

export default Input
```

### Create operation

Let's add the inputted data into the database when the user clicks the `Add Todo` button.

Add a `onClick` attribute which invokes `handleClick` function.

```html
<button className="add-btn" onClick={handleClick} >
  <i className="fa fa-plus-circle" aria-hidden="true"></i><span id="btn-text">Add Todo</span> 
</button>
```

Now let's write the `handleClick` function.

Data in the Realtime Database is one big JSON tree, and we point at a place in it with a `reference`. The functions for working with it come from `firebase/database`, so add this import to `Input.jsx`:

```js
import { ref, push, set } from 'firebase/database'
```

```js
function handleClick() {
  const todoRef = ref(db, listPath) // <—— a reference to the "todo" list in the database
  // code goes here
}
```

To add data to the database, you can use `set()` to save data to a specified reference, replacing any existing data at that path. 

We use the `push()` method to append data to a list in multiuser applications. The `push()` method generates a unique key every time a new child is added to the specified Firebase reference. 

**More Info:** By using these auto-generated keys for each new element in the list, several clients can add children to the same location simultaneously without writing conflicts. The unique key generated by `push()` is based on a timestamp, so list items are automatically ordered chronologically.

⚠ **Note**: Using `set()` overwrites data at the specified location, including any child nodes.

```js
function handleClick() {
  if (!task.trim()) return // don't save empty todos
  const todoRef = ref(db, listPath)
  const newTodoRef = push(todoRef)
  const todo = {
    task,
    completed: false
  }
  set(newTodoRef, todo)
  setTask('')
}
```

Here 👆, we added the data that we get as input into the database. By default, the task is incomplete. After the data is added to the database, the input field is cleared by setting `task` to an empty string(`setTask("")`).

<details>

<summary>Your final code in Input.jsx should look like this.</summary>

```jsx
import React, { useState } from 'react'
import { ref, push, set } from 'firebase/database'
import { db, listPath } from '../Firebase'

function Input() {
  const [task, setTask] = useState('')

  function handleChange(e) {
    setTask(e.target.value)
  }
  function handleClick() {
    if (!task.trim()) return
    const todoRef = ref(db, listPath)
    const newTodoRef = push(todoRef)
    const todo = {
      task,
      completed: false
    }
    set(newTodoRef, todo)
    setTask('')
  }

  return (
    <div className="input">
      <input type="text" placeholder="Enter a Todo..." value={task} onChange={handleChange} />
      <button className="add-btn" onClick={handleClick}>
      <i className="fa fa-plus-circle" aria-hidden="true"></i><span id="btn-text">Add Todo</span> 
      </button>
    </div>
  )
}

export default Input
```

</details>

Now import `Input.jsx` into `App.jsx` and check your output by adding some data.

```jsx
import React from 'react'
import Input from './components/Input' // <—— importing Input.jsx
import './App.css'

function App() {
  return (
    <div className="App">
      <h1>Todo App</h1>
      <Input />
    </div>
  );
}

export default App;
```

Looks good, doesn't it!

![The app with First Todo typed into the box next to the Add Todo button](https://cdn.hackclub.com/01a2cd3b-e916-76cd-8833-3602761f9698/input.png)

The data you added through the `input` will be appended to our Firebase Database! You can watch it arrive on the Realtime Database page in the console.

### Creating Todo List

Create a new component, `TodoList.jsx`, in the components folder. Import `React`, the database, and the two database functions we need, then create and export a functional component.

```jsx
import React, { useState, useEffect } from 'react'
import { ref, onValue } from 'firebase/database'
import { db, listPath } from '../Firebase'

function TodoList() {
  // code goes here
  return (
    <div className="todo-list">

    </div>
  )
}

export default TodoList
```

### Read operation

We will then read the data in the database, fetch it into an array, and display it on the screen.

Create a state variable `todoList`. This will be the empty array to which we add the data fetched from the database.

```jsx
 const [todoList, setTodoList] = useState([]) // <—— state variable 
```

We will start listening when the component appears and stop when it is removed. To do that, we use the `useEffect` hook.

```jsx
useEffect(() => {
  // code goes here
}, [])
```

We have our data stored in a specified reference (location).

To read data at a path and listen for changes, we will use the `onValue()` function. It is what synchronizes data in real time.

```jsx
useEffect(() => {
  const todoRef = ref(db, listPath)
  // Synchronizing: we'll call onValue here
}, [])
```

`onValue()` takes two things:

1. The reference you want to watch.
2. A callback function, which Firebase runs once with the current data, and again every time anything at that location changes.

The callback is passed a `snapshot` containing all data at that location, including child data. If there is no data, calling `val()` on the snapshot returns `null`.

```jsx
onValue(todoRef, (snapshot) => {
  const todos = snapshot.val() // <—— value of the data snapshot
})
```

`onValue()` also returns a function that stops listening. Returning it from `useEffect` tells React to call it when the component is removed, so you never end up with two listeners.

⭐ **Important**: The callback runs every time data is changed at the specified database reference, including changes to children. To limit the size of your snapshots, add the event listener only at the lowest level needed for watching changes. For example, adding the listener to the root of your database is not recommended.

Firebase gives us an object whose keys are the ids that `push()` made. We need an array to put into the state, so declare an empty array and add each todo to it, along with its `id`.

```jsx
onValue(todoRef, (snapshot) => {
  const todos = snapshot.val()
  const todoList = []
  for(let id in todos) {
    todoList.push({id,...todos[id]}) // <—— adding todos to todoList
  }
  setTodoList(todoList) // <—— setting the state
})
```

Now that we have the data in `todoList`, we can map through it to display it.

Initially it is an empty array, and mapping an empty array simply shows nothing.

For now, let's display our list using the `<h1>` tag but later, we will create a separate component for rendering it.

```jsx
return (
  <div className="todo-list">
    {todoList.map((todo) => <h1 key={todo.id}>{todo.task}</h1>)}
  </div>
)
```

<details>

<summary>Your TodoList component's code so far:</summary>

```jsx
import React, { useState, useEffect } from 'react'
import { ref, onValue } from 'firebase/database'
import { db, listPath } from '../Firebase'

function TodoList() {
  const [todoList, setTodoList] = useState([])

  useEffect(() => {
    const todoRef = ref(db, listPath)
    // Synchronizing
    return onValue(todoRef, (snapshot) => {
      const todos = snapshot.val()
      const todoList = []
      for (let id in todos) {
        todoList.push({ id, ...todos[id] })
      }
      setTodoList(todoList)
    })
  }, [])
  
  return (
    <div className="todo-list">
      {todoList.map((todo) => <h1 key={todo.id}>{todo.task}</h1>)}
    </div>
  )
}

export default TodoList
```

</details>

This will display the data that is retrieved from the database. Import and render the `TodoList` component in `App.jsx`, which is now complete:

```jsx title="src/App.jsx"
import React from 'react'
import Input from './components/Input'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  return (
    <div className="App">
      <h1>Todo App</h1>
      <Input />
      <TodoList />
    </div>
  );
}

export default App;
```

![Two todos listed under the box for adding new ones](https://cdn.hackclub.com/01a2cd3b-e99b-7a98-816f-237a0030bb38/list.png)

So far, we have done **Create** and **Read** operations. Halfway done!!! 🙌

Let's continue to work with **Update** and **Delete** operations.

### Creating Todo Item

Create another file, `Todo.jsx`, in the `components` folder. Import React and the database. Also, create a functional component that takes a prop `todo`.

```jsx
import React from 'react'
import { db, listPath } from '../Firebase'

function Todo({ todo }) {
  return (
    <div className="todo-item">

    </div>
  )
}

export default Todo
```

Update the `TodoList` by importing `Todo` and rendering it.

```jsx
return (
  <div className="todo-list">
    {todoList.map((todo) => <Todo todo={ todo } key={ todo.id } />)}
  </div>
)
```

Here, 👆 we are rendering a `Todo` component for each todo and also passing the data to that component as prop, using the `map()` method. The `key` helps React tell the items apart, so we use each todo's unique id. Learn more about `map()` [here](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map). If you want to know more about rendering multiple components, check [this](https://react.dev/learn/rendering-lists).

<details>

<summary>Your final TodoList component looks like this:</summary>

```jsx
import React, { useState, useEffect } from 'react'
import { ref, onValue } from 'firebase/database'
import { db, listPath } from '../Firebase'
import Todo from './Todo'

function TodoList() {
  const [todoList, setTodoList] = useState([])

  useEffect(() => {
    const todoRef = ref(db, listPath)
    // Synchronizing data
    return onValue(todoRef, (snapshot) => {
      const todos = snapshot.val()
      const todoList = []
      for (let id in todos) {
        todoList.push({ id, ...todos[id] })
      }
      setTodoList(todoList)
    })
  }, [])
  
  return (
    <div className="todo-list">
      {todoList.map((todo) => <Todo todo={ todo } key={ todo.id } />)}
    </div>
  )
}

export default TodoList
```

</details>

Hop on to the `Todo` component, and let's display the data.

```jsx
function Todo({ todo }) {
  return (
    <div className="todo-item">
      <div className="task">
        <input type="checkbox" />
        <p>{todo.task}</p>
      </div>
      <div className="buttons">
        <button className="del-btn"><i className="fa fa-trash" aria-hidden="true"></i></button>
      </div>
    </div>
  )
}
```

This displays the todo items with a `checkbox` and `delete` button.

Let's add functionality to the buttons.

### Update operation

When the `checkbox` is checked, the task is completed. Let's update the value of `completed` to `true`.

Add the `onChange` attribute to the checkbox that invokes `completeTodo` function. Whether the `checkbox` is checked or not depends on the `completed` value.

```jsx
<input type="checkbox" onChange={ completeTodo } checked={ todo.completed }/>
```

To write to some children of a node without overwriting the others, we can use the `update()` function. Add this import to `Todo.jsx` (we'll use `remove` in a moment):

```jsx
import { ref, update, remove } from 'firebase/database'
```

Then write the function inside the component. The reference `listPath` followed by a slash and the task id points at this one todo:

```jsx
function completeTodo() {
  update(ref(db, `${listPath}/${todo.id}`), {
    completed: !todo.completed
  })
}
```

The above code updates the `completed` in the database.

Go to your browser and check whether it's working.

![The first of two todos ticked off](https://cdn.hackclub.com/01a2cd3b-ea13-70df-b065-c6e5b4762990/completed.png)

Also, let's add styling for the completed tasks before our `completeTodo()` function.

```jsx
const completedStyle = { // <—— styles for completed task
    fontStyle: "italic",
    opacity: 0.4,
    textDecoration: "line-through"
}
```

And apply that style to the paragraph containing our task.

```jsx
<p style={todo.completed ? completedStyle : null} >{todo.task}</p>
```

<details>

<summary>Our code so far:</summary>

```jsx
import React from 'react'
import { ref, update } from 'firebase/database'
import { db, listPath } from '../Firebase'

export default function Todo({ todo }) {
  const completedStyle = { // <—— styles for completed task
    fontStyle: "italic",
    opacity: 0.4,
    textDecoration: "line-through"
   }

  function completeTodo() {
    update(ref(db, `${listPath}/${todo.id}`), {
      completed: !todo.completed
    })
  }
  return (
    <div className="todo-item">
      <div className="task">
        <input type="checkbox" onChange={ completeTodo } checked={todo.completed}/>
        <p style={todo.completed ? completedStyle : null} >{todo.task}</p> {/* <—— adding a style depending on todo.completed */}
      </div>
      <div className="buttons">
        <button className="del-btn"><i className="fa fa-trash" aria-hidden="true"></i></button>
      </div>
    </div>
  )
}
```

</details>

Now our completed tasks will be styled accordingly.

![The completed todo is grey and struck through](https://cdn.hackclub.com/01a2cd3b-eaa7-7557-9084-aac1250cefd0/struck-off.png)

Let's add functionality to our `delete` button.

### Delete operation

Add `onClick` attribute to the button with a `deleteTodo` function.

```jsx
<button className="del-btn" onClick={ deleteTodo }>
  <i className="fa fa-trash" aria-hidden="true"></i>
</button>
```

The simplest way to delete data is to call `remove()` on a reference to that data location.

```jsx
function deleteTodo() {
  remove(ref(db, `${listPath}/${todo.id}`))
}
```

<details>

<summary>Our final Todo component will be something like this:</summary>

```jsx
import React from 'react'
import { ref, update, remove } from 'firebase/database'
import { db, listPath } from '../Firebase'

function Todo({ todo }) {
  const completedStyle = {
    fontStyle: "italic",
    opacity: 0.4,
    textDecoration: "line-through"
  }
  
  function completeTodo() {
    update(ref(db, `${listPath}/${todo.id}`), {
      completed: !todo.completed
    })
  }
  function deleteTodo() {
    remove(ref(db, `${listPath}/${todo.id}`))
  }

  return (
    <div className="todo-item">
      <div className="task">
        <input type="checkbox" onChange={ completeTodo } checked={todo.completed}/>
        <p style={todo.completed ? completedStyle:null} >{todo.task}</p>
      </div>
      <div className="buttons">
        <button className="del-btn" onClick={ deleteTodo }><i className="fa fa-trash" aria-hidden="true"></i></button>
      </div>
    </div>
  )
}

export default Todo
```

</details>

That's it, folks! We completed our Full-stack Todo App. ✌

![The list after the first todo was deleted, with only the second one left](https://cdn.hackclub.com/01a2cd3b-eb52-7c5d-8225-e12c48a765cc/deleted.png)

To see the "real-time" part, open the same URL in two tabs in the same browser profile. Add a todo in one tab, check it off in the other, then delete it. Both lists should follow along. A private window gets its own empty list.

## Hacking

Now it's your turn to customize.

* Go wild with the styles. Create your custom Todo Apps.
* Add more functionality. Eg:- chance to edit the added todo, alert before deleting any todo, etc.
* Filter the tasks as completed and due.

## Inspiration

Here are some ideas for what to build next with the same tools:

* A Todo App where you can edit a task after adding it, using a component library such as [Material UI](https://mui.com/material-ui/) for styling.
* A contact form that saves each message to the database.
* A phonebook app, which needs more than one input for each entry.
