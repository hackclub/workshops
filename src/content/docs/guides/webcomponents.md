---
title: "Intro to Web Components"
description: "Learn to make your own HTML elements with web components."
type: workshop
authors:
  - { name: "shmishtopher", github: "shmishtopher" }
source: "https://workshops.hackclub.com/webcomponents/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "CSS", "HTML"]
difficulty: intermediate
time: "1 hour"
imported: true
finish: false
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-eb91-7bae-9a1f-58c04627d3ae/webcomponents.png"
---

## Before You Start

Before delving into the wonderful world of web components, you should be comfortable with a few important concepts.

1.  Tree data structures
2.  CSS pseudo classes and pseudo elements
3.  ES6-style JavaScript

These three things are all you need to be able to start working with web components. This workshop will guide you through the process of designing your own custom elements by teaching you how to build a dummy contacts application.

### Your folders

Make a project folder that looks like this. The files start empty, and you'll fill them in as you go.

```text
contacts/
├── index.html
├── styles/
│   ├── color.css
│   ├── base.css
│   └── contact.css
└── scripts/
    ├── app.js
    ├── list.js
    └── contact.js
```

### Serving the folder

Browsers refuse to load JavaScript modules (`type="module"`) from a page you opened by double-clicking it, where the address starts with `file://`. You have to *serve* the folder, which means running a small web server that hands the files to the browser. Either install the Live Server extension in VS Code, as [Set up a web page](/docs/place-to-code/#a-web-page) describes, and click **Go Live**, or, if you have [Node.js](https://nodejs.org), open a terminal in the folder, run `npx serve` and open the address it prints.

Start with this `index.html`:

```html
<!DOCTYPE html>

<!--
  @version    [YOUR_VERSION]
  @author     [YOUR_NAME]
  @copyright  [YOUR_COPYRIGHT]
-->

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <link rel="stylesheet" href="styles/color.css" />
    <link rel="stylesheet" href="styles/base.css" />
    <link rel="stylesheet" href="styles/contact.css" />
  </head>

  <body>
    <x-app></x-app>

    <script type="module">
      import { App } from './scripts/app.js'
      import { List } from './scripts/list.js'
      import { Contact } from './scripts/contact.js'

      customElements.define('x-contact', Contact)
      customElements.define('x-list', List)
      customElements.define('x-app', App)
    </script>
  </body>
</html>
```

`<x-app>` is a tag we are inventing. Each file in `scripts` will `export` one class, the script here will `import` the three classes, and `customElements.define` tells the browser which class is behind which tag.

If you serve this now, the page is blank and the browser console (press <kbd>F12</kbd>) shows errors, since the scripts don't export anything yet. Style choice is highly subjective and largely irrelevant to the subject of learning web components. Here are some starter CSS files to put in your styles directory.

```css
/**
 * styles/color.css
 *
 * @version     [YOUR_VERSION]
 * @author      [YOUR_NAME]
 */

:root {
  --primary: #1bcf9a;
  --primary-light: #66ffcb;
  --primary-dark: #009d6c;

  --accent: #f45532;
  --accent-light: #ff885e;
  --accent-dark: #ba1c04;

  --text-dark-high: rgba(0, 0, 0, 0.87);
  --text-dark-medium: rgba(0, 0, 0, 0.6);
  --text-dark-low: rgba(0, 0, 0, 0.38);

  --text-light-high: rgba(255, 255, 255, 1);
  --text-light-medium: rgba(255, 255, 255, 0.87);
  --text-light-low: rgba(255, 255, 255, 0.6);

  --white: #ffffff;
  --off-white: #f5f5f7;
}
```

```css
/**
 * styles/base.css
 *
 * @version     [YOUR_VERSION]
 * @author      [YOUR_NAME]
 */

html,
body,
x-app {
  width: 100%;
  height: auto;
  min-height: 100%;

  padding: 0;
  margin: 0;

  overflow-x: hidden;
  overflow-y: auto;

  background: var(--off-white);
  color: var(--text-dark-medium);

  font-size: 16px;
  font-family: 'HelveticaNeue-Light', 'Helvetica Neue Light', 'Helvetica Neue',
    Helvetica, Arial, 'Lucida Grande', sans-serif;
  font-weight: 300;

  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
}
```

```css
/**
 * styles/contact.css
 *
 * @version     [YOUR_VERSION]
 * @author      [YOUR_NAME]
 */

x-list {
  width: calc(100% - 20px);
  height: auto;
  max-width: 700px;
}

x-contact > div {
  width: calc(100% - 20px);
  height: 120px;

  margin: 0;
  margin-top: 10px;
  margin-bottom: 10px;
  padding: 10px;

  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);

  background: var(--white);
  color: var(--text-dark-high);

  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
}

x-contact > div > div:first-child {
  width: 50px;
  height: 50px;

  padding: 0;
  margin: 20px;

  color: var(--text-dark-high);
  background: var(--text-dark-low);

  border: none;
  border-radius: 25px;

  display: flex;
  justify-content: center;
  align-items: center;
}
```

## Designing Custom Elements

Custom elements can be modeled as classes that extend `HTMLElement`. The first thing that you'll need is a constructor that calls `super`.

```js
/**
 * scripts/contact.js
 *
 * @version     [YOUR_VERSION]
 * @author      [YOUR_NAME]
 */

export class Contact extends HTMLElement {
  constructor() {
    super()
  }
}
```

The contact component should be in charge of formatting and rendering contacts. It should get this information through its attributes; we tell the component which attributes to react to with `observedAttributes` and how to react with `attributeChangedCallback`.

```js
export class Contact extends HTMLElement {
  constructor() {
    super()
    this.name = ''
    this.email = ''
    this.phone = ''
  }

  static get observedAttributes() {
    return ['name', 'email', 'phone'] // list attributes here
  }

  attributeChangedCallback(name, oldVal, newVal) {
    this[name] = newVal ?? ''
    if (this.isConnected) this.render()
  }
}
```

Now that your component knows which data to respond to, you need to tell it how to display that data to the user's browser. This can be done in hundreds of different ways, the way you'll see here is just one of them.

```js
export class Contact extends HTMLElement {
  constructor() {
    super()
    this.name = ''
    this.email = ''
    this.phone = ''
  }

  static get observedAttributes() {
    return ['name', 'email', 'phone'] // list attributes here
  }

  attributeChangedCallback(name, oldVal, newVal) {
    this[name] = newVal ?? ''
    if (this.isConnected) this.render()
  }

  connectedCallback() {
    this.render()
  }

  render() {
    const card = document.createElement('div')
    const initial = document.createElement('div')
    initial.textContent = this.name.slice(0, 1)
    const details = document.createElement('div')
    for (const value of [this.name, this.email, this.phone]) {
      const line = document.createElement('div')
      line.textContent = value
      details.appendChild(line)
    }
    card.append(initial, details)
    this.replaceChildren(card)
  }
}
```

And that's it! Put this last version in `scripts/contact.js`. `connectedCallback` draws the contact when it's added to the page. `attributeChangedCallback` draws it again if a field changes. Using `textContent` keeps the values from the API as plain text, even if they contain HTML. `replaceChildren` swaps in the updated card so the old one doesn't stick around.

You will take a deeper look at the callbacks used in this component later on in this workshop. Back in your `index.html` file, you'll notice that this component is not registered as 'contact', but as 'x-contact'. This is because all custom element names must contain a dash "-" character, which keeps them apart from built-in HTML tags.

The next component that you will explore is the list component. This component will be slightly more complex. Again, you will start with the constructor.

```js
/**
 * scripts/list.js
 *
 * @version     [YOUR_VERSION]
 * @author      [YOUR_NAME]
 */

export class List extends HTMLElement {
  constructor() {
    super()
    this.url = 'https://jsonplaceholder.typicode.com/users'
  }
}
```

You will design this component to pull data from a dummy API endpoint and then push that data to the necessary contact components. Since it doesn't need to react to data passed down from higher up in the component tree, you won't need `observedAttributes` or `attributeChangedCallback`. Put this in `scripts/list.js`:

```js
export class List extends HTMLElement {
  constructor() {
    super()
    this.url = 'https://jsonplaceholder.typicode.com/users'
  }

  async connectedCallback() {
    let data
    try {
      const response = await fetch(this.url)
      if (!response.ok) throw new Error('Could not load contacts')
      data = await response.json()
    } catch {
      data = [{ name: 'Ada', email: 'ada@example.org', phone: '555-0100' }]
    }
    this.replaceChildren()

    for (const contact of data) {
      const el = document.createElement('x-contact')
      el.setAttribute('name', contact.name)
      el.setAttribute('email', contact.email)
      el.setAttribute('phone', contact.phone)
      this.appendChild(el)
    }
  }
}
```

Here is what happens when an `<x-list>` appears on the page:

1. `connectedCallback` runs. It is marked `async` so that it can use `await`.
2. `fetch(this.url)` asks [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a free service with made-up data, for ten users. `response.json()` turns the reply into an array of objects, and `await` waits until that is done.
3. The loop goes through the users. For each one, `document.createElement('x-contact')` makes a new contact component, `setAttribute` hands it the data (which is what triggers its `attributeChangedCallback`), and `appendChild` puts it inside the list.

This is how components talk to each other: the parent passes data down to its children through attributes.

One more component left! This one is very simple, it simply acts as a wrapper for our application. When `<x-app>` appears on the page, it puts an `<x-list>` inside itself, and the list takes it from there. Put it in `scripts/app.js`:

```js
export class App extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<x-list></x-list>'
  }
}
```

And that's it! Reload your served page and you should see a column of ten contact cards, each with a circle showing the first letter of the name. If the service is unavailable, the `catch` block displays one local sample card for Ada. If the page is blank, check the browser console for a missing file or broken import. Let's take a close look at the lifecycle hooks you have access to.

## Lifecycle Hooks

| Name                       | Called                                                                         | Use                                                         |
| -------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `constructor`              | every time an instance of the element is created                               | setting up initial state and event listeners                |
| `connectedCallback`        | every time the element is inserted into the DOM                                | running setup code, such as fetching resources or rendering |
| `disconnectedCallback`     | every time the element is removed from the DOM                                 | running clean up code                                       |
| `attributeChangedCallback` | every time an observed attribute has been added, removed, updated, or replaced | reacting to changes in state                                |
| `adoptedCallback`          | every time an element has been moved into a new document                       | setup code for the new document                             |

A simple counter, for example, might use the `constructor` and the `connectedCallback`. It uses the constructor to set up the initial state, and `connectedCallback` to render it. Increment here does two things: it increments the internal value and renders the state. As your components grow in size, you may want to separate these concerns.

```js
class ExampleCounter extends HTMLElement {
  constructor() {
    super()
    this.value = 0
    this.addEventListener('click', this.increment)
  }

  connectedCallback() {
    this.innerHTML = `<div>${this.value}</div>`
  }

  increment() {
    this.value++
    this.innerHTML = `<div>${this.value}</div>`
  }
}

customElements.define('example-counter', ExampleCounter)
```

Put `<example-counter></example-counter>` on a page that runs this script, and click the number to count up. Note that `this.value++` is on its own line: written inside the template as `${this.value++}`, it would show the old number first and add one afterwards, so the screen would always be one click behind.

## Shadow DOM

Our cards use the ordinary document so the page's CSS can style them. If you want styles that stay inside one component, try a shadow DOM instead. You can add a shadow DOM to your element with `this.attachShadow({ mode: 'open' })`.

```js
class ExampleElement extends HTMLElement {
  constructor() {
    super()
    this.root = this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    this.root.appendChild(document.createElement('div'))
  }
}
```

That's all you need to know to start working on some awesome projects using web components. If you want to test your understanding of the concepts, here are some extensions to your basic demo:

1.  Transition the project from DOM to shadow DOM
2.  Refine the styles to use shadow DOM selectors
3.  Add methods to list to add and remove entries
