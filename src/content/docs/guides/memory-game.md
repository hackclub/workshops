---
title: "Memory Game"
description: "Create your own memory game using JavaScript."
type: workshop
authors:
  - { name: "giridhar7632", github: "giridhar7632" }
source: "https://workshops.hackclub.com/memory_game/"
license: "CC BY-SA 4.0"
topics: [Games, Web]
category: "Classic games"
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/019e0335-b171-7622-9cc4-209aaadda0f3/unknown-9.png"
imported: true
changed: improved
---

Memory Game, also known as Matching Game, is a simple card game where you need to match pairs by turning over two cards at a time. In this workshop, we are going to build a simple memory game using JavaScript.

![Final Project](https://cdn.hackclub.com/01a28fec-8e9e-7398-9356-db9ddafbf365/0memory_game.gif)

## How to play...

### Rules

- You will start by flipping over one card
- If the next card you flip matches, you get +1 to your score
- These cards then disappear
- If the next card you flip does not match, the cards flip back
- The game continues until you match all the cards on the board

## Prerequisites

![prerequisites](https://cdn.hackclub.com/01a28fec-918c-70b8-a0ff-16215d655632/0prerequisites.png)
You should have basic knowledge of HTML5, CSS3, and JavaScript. We will use some in-built functions of JavaScript. Also, the styling will be as simple as possible.

## Setup

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. Then paste these styles into `style.css`:

```css title="style.css"
body {
  text-align: center;
  font-family: sans-serif;
  color: white;
  background: #17171d;
}

/* four cards of 100 pixels in each row */
.board {
  display: flex;
  flex-wrap: wrap;
  width: 400px;
  margin: 0 auto;
}

.board img {
  width: 100px;
  height: 100px;
}
```

We will create a simple 3 x 4 memory card game in this workshop, using images as cards. Public links for the images will be provided along with the code. You can also add your images. Please make sure that they are 100 x 100 px to avoid further styling.

After setting up, let's get going.

## The HTML

Let's create the markup of our game.

Change the title and create a heading in the body. Now create a paragraph with a span of id `score`.

```html
<h1>~ Memory Game ~</h1>
<p>Score:<span id="score"></span></p>
```

Create a `div` element with a class of `board`. We will create the game board using JavaScript inside this `div`.

```html
<div class="board"></div>
```

<details>
  <summary>Your final index.html will look something like this.</summary>

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Memory Game</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <h1>~ Memory Game ~</h1>
    <p>Score:<span id="score"></span></p>
    <div class="board"></div>
    <script src="script.js"></script>
  </body>
</html>
```

</details>

Save and look at your page to check that all the tags are working. The black background comes from the styles you pasted in earlier, so yours may look a little different from the picture.

![CSS output](https://cdn.hackclub.com/01a28fec-971c-74e5-962c-a9b6b73c9776/0screenshot_2020-10-31_133838.png)

We completed the markup of our project. Now flip over to `script.js`, and let's start creating the game.

## The JavaScript

Create a DOM [event-listener](https://developer.mozilla.org/en-US/docs/Web/API/EventListener) for the event [DOMContentLoaded](https://developer.mozilla.org/en-US/docs/Web/API/Document/DOMContentLoaded_event). All our JavaScript code will be inside the event listener, which will be executed after the content of the web page is loaded.

```js
document.addEventListener('DOMContentLoaded', () => {
  // code goes here!
})
```

Inside the event-listener, create an array for the cards which we use for the game. Add two of each card for matching the cards. The public links for the images are provided in the code below. If you downloaded the images or using your images, then add the relative path to the images. Also, name them as you wish.

```js
document.addEventListener('DOMContentLoaded', () => {
  const cardArray = [
    {
      name: '1',
      img: 'https://cdn.hackclub.com/01a2b5be-b905-7994-b05a-40d6fb5100d4/11.png'
    },
    {
      name: '2',
      img: 'https://cdn.hackclub.com/01a2b5be-c74a-7fdf-a364-8035993321b7/22.png'
    },
    {
      name: '3',
      img: 'https://cdn.hackclub.com/01a2b5be-d78c-7e0b-858d-8c71b1ed9aeb/33.png'
    },
    {
      name: '4',
      img: 'https://cdn.hackclub.com/01a2b5be-ea66-7569-a9cc-84ff3aad8c95/44.png'
    },
    {
      name: '5',
      img: 'https://cdn.hackclub.com/01a2b5ca-1bd6-7495-a877-70ecd4f3d89d/55.png'
    },
    {
      name: '6',
      img: 'https://cdn.hackclub.com/01a2b5ca-3f08-7032-a3c8-a7a5a298aaba/06.png'
    },
    {
      name: '1',
      img: 'https://cdn.hackclub.com/01a2b5be-b905-7994-b05a-40d6fb5100d4/11.png'
    },
    {
      name: '2',
      img: 'https://cdn.hackclub.com/01a2b5be-c74a-7fdf-a364-8035993321b7/22.png'
    },
    {
      name: '3',
      img: 'https://cdn.hackclub.com/01a2b5be-d78c-7e0b-858d-8c71b1ed9aeb/33.png'
    },
    {
      name: '4',
      img: 'https://cdn.hackclub.com/01a2b5be-ea66-7569-a9cc-84ff3aad8c95/44.png'
    },
    {
      name: '5',
      img: 'https://cdn.hackclub.com/01a2b5ca-1bd6-7495-a877-70ecd4f3d89d/55.png'
    },
    {
      name: '6',
      img: 'https://cdn.hackclub.com/01a2b5ca-3f08-7032-a3c8-a7a5a298aaba/06.png'
    }
  ]

  // All the code goes here
})
```

Now we are good to create our game board.

## Game Board

Keep the rest of your code inside the `DOMContentLoaded` callback, below `cardArray` but before the closing `})`. The longer examples below show what your file should look like at each step. Use them to check your work instead of pasting them after the earlier snippets.

Now we have to create four constants as:

- `board`: the `div` element with class of `board` using [querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector).
- `result`: the `span` with an id of `score` to add the live score.
- `placeholder`: for placeholder image. The placeholder image represents the backside of our cards.
- `blank`: for the blank image. In place of the blank card, a blank image is displayed.

```js
const board = document.querySelector('.board')
const result = document.querySelector('#score')
const placeholder = 'https://cdn.hackclub.com/01a2b5ca-4e42-7050-8d1c-8fb1bb232199/7placeholder.png'
const blank = 'https://cdn.hackclub.com/01a2b5ca-5d3f-7f60-8581-f42c19c3791f/6blank.png'
```

Now create a function `createBoard()`, loop through the elements in `cardArray` with a `for` loop, and add the cards to our game board. The next few snippets all go inside that loop.

```js
function createBoard() {
  for (let i = 0; i < cardArray.length; i++) {
    // code goes here
  }
}
```

Create an `img` element using `document.createElement` for every card.

```js
const card = document.createElement('img')
```

Using `setAttribute()`, add `src` and `data-id` attributes to the image. Let's first set the `src` attribute to the placeholder image (i.e., let's assume the placeholder image as a reversed card). The link to the placeholder image is given in the code. Otherwise, add the relative path to the image.

```js
card.setAttribute('src', placeholder)
card.setAttribute('data-id', i)
```

**Explanation:** Here,

- [createElement()](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement) creates the HTML element specified by tagName
- [setAttribute()](https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute) sets the value of an attribute on the specified element
- [data attributes](https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes) let us store extra information on a standard HTML tag. Here, `data-id` remembers which entry of `cardArray` the image belongs to.

According to the game, we have to flip the card that is clicked. Add a `click` event-listener for the card. Every time a card gets clicked, the `flipCard` function will be executed, which we will define later on the flow. For now, comment the event-listener out (put `//` in front of it), because `flipCard` hasn't been defined yet.

```js
card.addEventListener('click', flipCard)
```

Then add the `card` into the `board` using `appendChild()`.

```js
board.appendChild(card)
```

The method [appendChild()](https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild) adds a node to the end of the list of children of a specified parent node.

The finished function, followed by a call that runs it, will be:

```js
// create game board
function createBoard() {
  for (let i = 0; i < cardArray.length; i++) {
    const card = document.createElement('img')
    card.setAttribute('src', placeholder)
    card.setAttribute('data-id', i)
    // card.addEventListener('click', flipCard)
    board.appendChild(card)
  }
}
createBoard()
```

Save your files, reload the page and see your game board.

It looks like this with all the cards turned down (i.e., placeholder images).

![Temporary output](https://cdn.hackclub.com/01a28fec-9ae9-7958-938e-f4fa5c87ba15/0jsop.png)

## Flip Card

When a card is clicked, let's flip the card.

Create two empty arrays `cardsClicked` and `cardsClickedId`. Also create a `cardsMatched` array to hold the matched cards. These go above your functions.

```js
let cardsClicked = []
let cardsClickedId = []
const cardsMatched = []
```

Create a function `flipCard()`. Then inside this function, create a variable `cardId`, which is the `data-id` attribute of the clicked card, using `getAttribute()`.

```js
function flipCard() {
  const cardId = this.getAttribute('data-id')
  // code goes here
}
```

Now add name of this card into `cardsClicked` array based on `cardId` using `push()` method. Also push the id of this card (i.e., `cardId`) into `cardsClickedId` array.

```js
cardsClicked.push(cardArray[cardId].name)
cardsClickedId.push(cardId)
```

Then add the front side of the card, the image in `cardArray` corresponding to `cardId`, using `setAttribute`.

```js
this.setAttribute('src', cardArray[cardId].img)
```

After selecting two cards, we have to check for a match. For that, if two cards are clicked, i.e., the length of `cardsClicked` array is equal to `2`, invoke `checkForMatch()` inside `setTimeout()` so that everything doesn't happen too fast.

```js
if (cardsClicked.length === 2) {
  setTimeout(checkForMatch, 500)
}
```

**Explanation:** Here,

- [getAttribute()](https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute) returns the value of a specified attribute on the element.
- [push()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) method adds one or more elements to the end of an array and returns the new length of the array.
- [setTimeout()](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setTimeout) sets a timer that executes a function or specified piece of code once the timer expires.

Final `flipCard` function will be:

```js
function flipCard() {
  const cardId = this.getAttribute('data-id')
  cardsClicked.push(cardArray[cardId].name)
  cardsClickedId.push(cardId)
  this.setAttribute('src', cardArray[cardId].img)
  if (cardsClicked.length === 2) {
    setTimeout(checkForMatch, 500)
  }
}
```

<details>
<summary> Here's what the code looks like so far: </summary>

```js
document.addEventListener('DOMContentLoaded', () => {
  const cardArray = [ /* the 12 cards we created before */ ]

  const board = document.querySelector('.board')
  const result = document.querySelector('#score')
  const placeholder = "https://cdn.hackclub.com/01a2b5ca-4e42-7050-8d1c-8fb1bb232199/7placeholder.png"
  const blank = "https://cdn.hackclub.com/01a2b5ca-5d3f-7f60-8581-f42c19c3791f/6blank.png"
  let cardsClicked = []
  let cardsClickedId = []
  const cardsMatched = []

  //creating game board
  function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
      const card = document.createElement('img')
      card.setAttribute('src', placeholder)
      card.setAttribute('data-id', i)
      card.addEventListener('click', flipCard)
      board.appendChild(card)
    }
  }

  //flip the card
  function flipCard() {
    const cardId = this.getAttribute('data-id')
    cardsClicked.push(cardArray[cardId].name)
    cardsClickedId.push(cardId)
    this.setAttribute('src', cardArray[cardId].img)
    if (cardsClicked.length === 2) {
      setTimeout(checkForMatch, 500)
    }
  }
  createBoard()
})
```

</details>


Don't forget to uncomment the event-listener of the card.
`checkForMatch` doesn't exist yet, so comment out the `if` statement in the `flipCard` function for now, then check that the images change when you click them. Remember to uncomment the `if` once you have written `checkForMatch`. The output works like this.

![Flip card](https://cdn.hackclub.com/01a28fec-9f2f-7901-919e-a82fadbe05c5/0flipcard.gif)

We created a flippable game board.

![Wooo!!](https://cdn.hackclub.com/01a28fec-a326-79d1-9f86-53fbe438f329/0woo__.gif)

Now that we have flipping cards let's handle the matching logic.

## Match Card

When we click the first card, it needs to wait until another card is flipped. Now, when the user clicks the second card, we will check to see if it's a match.

In order to do that, let’s create a function `checkForMatch()`. Inside the function, select all the images we created using `querySelectorAll()` and define a `cards` array. Also get the two elements in `cardsClickedId` array into two variables `firstCard` and `secondCard` respectively.

```js
function checkForMatch() {
  const cards = board.querySelectorAll('img')
  const firstCard = cardsClickedId[0]
  const secondCard = cardsClickedId[1]
  // upcoming code
}
```

If you click the same card again, a pop-up alert notifies you, and the cards flip back.

```js
if (firstCard === secondCard) {
  cards[firstCard].setAttribute('src', placeholder)
  cards[secondCard].setAttribute('src', placeholder)
  alert('You have clicked the same image!')
}
```

Else, if the two cards match, you get +1 to your score. These cards then disappear (i.e., a blank card is displayed). We add the matched cards to the `cardsMatched` array we created before using the `push()` method. The length of the `cardsMatched` array is your score.

```js
else if (cardsClicked[0] === cardsClicked[1]) {
  cards[firstCard].setAttribute('src', blank)
  cards[secondCard].setAttribute('src', blank)
  cardsMatched.push(cardsClicked)
}
```

Once we have a match, the blank cards are still "clickable", which is a flaw as far as user experience goes.

![clickable](https://cdn.hackclub.com/01a28fec-a728-7a1d-8ae3-5405becca3f8/0removeevent.gif)

So we have to remove the "click" event listener of the matched pairs. The [removeEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener) method removes from the EventTarget an event listener previously registered.

Replace your existing `else if` block with this version. It removes each matched card's listener.

```javascript
else if (cardsClicked[0] === cardsClicked[1]) {
  cards[firstCard].setAttribute('src', blank)
  cards[secondCard].setAttribute('src', blank)
  cards[firstCard].removeEventListener('click', flipCard)
  cards[secondCard].removeEventListener('click', flipCard)
  cardsMatched.push(cardsClicked)
}
```

If the next card you flip does not match, the cards flip back. The game continues until you match all the cards on the board.

```js
else {
  cards[firstCard].setAttribute('src', placeholder)
  cards[secondCard].setAttribute('src', placeholder)
}
```

We have to add the live score into `result` using `textContent`. After the logic is executed, we have to clear both the `cardsClicked` and `cardsClickedId` arrays no matter what.

```js
cardsClicked = []
cardsClickedId = []
result.textContent = cardsMatched.length
```

Then tell the player when they have won. There is one pair for every two cards, so the game is over when `cardsMatched` holds `cardArray.length / 2` pairs. Add this right after the lines above, still inside `checkForMatch`:

```js
if (cardsMatched.length === cardArray.length / 2) {
  result.textContent = 'Congratulations! You found them all!'
}
```

One bug is left. During the half second before `checkForMatch` runs, a quick player can click a third card, and it stays face up. To stop that, make this the first line of `flipCard`, so that clicks are ignored while two cards are already waiting:

```js
if (cardsClicked.length === 2) return
```

<details>
<summary>Our code so far: </summary>

```javascript
document.addEventListener('DOMContentLoaded', () => {
  const cardArray = [
    {
      name: '1',
      img: 'https://cdn.hackclub.com/01a2b5be-b905-7994-b05a-40d6fb5100d4/11.png'
    },
    {
      name: '2',
      img: 'https://cdn.hackclub.com/01a2b5be-c74a-7fdf-a364-8035993321b7/22.png'
    },
    {
      name: '3',
      img: 'https://cdn.hackclub.com/01a2b5be-d78c-7e0b-858d-8c71b1ed9aeb/33.png'
    },
    {
      name: '4',
      img: 'https://cdn.hackclub.com/01a2b5be-ea66-7569-a9cc-84ff3aad8c95/44.png'
    },
    {
      name: '5',
      img: 'https://cdn.hackclub.com/01a2b5ca-1bd6-7495-a877-70ecd4f3d89d/55.png'
    },
    {
      name: '6',
      img: 'https://cdn.hackclub.com/01a2b5ca-3f08-7032-a3c8-a7a5a298aaba/06.png'
    },
    {
      name: '1',
      img: 'https://cdn.hackclub.com/01a2b5be-b905-7994-b05a-40d6fb5100d4/11.png'
    },
    {
      name: '2',
      img: 'https://cdn.hackclub.com/01a2b5be-c74a-7fdf-a364-8035993321b7/22.png'
    },
    {
      name: '3',
      img: 'https://cdn.hackclub.com/01a2b5be-d78c-7e0b-858d-8c71b1ed9aeb/33.png'
    },
    {
      name: '4',
      img: 'https://cdn.hackclub.com/01a2b5be-ea66-7569-a9cc-84ff3aad8c95/44.png'
    },
    {
      name: '5',
      img: 'https://cdn.hackclub.com/01a2b5ca-1bd6-7495-a877-70ecd4f3d89d/55.png'
    },
    {
      name: '6',
      img: 'https://cdn.hackclub.com/01a2b5ca-3f08-7032-a3c8-a7a5a298aaba/06.png'
    }
  ]

  const board = document.querySelector('.board')
  const result = document.querySelector('#score')
  const placeholder = "https://cdn.hackclub.com/01a2b5ca-4e42-7050-8d1c-8fb1bb232199/7placeholder.png"
  const blank = "https://cdn.hackclub.com/01a2b5ca-5d3f-7f60-8581-f42c19c3791f/6blank.png"
  let cardsClicked = []
  let cardsClickedId = []
  const cardsMatched = []

  //creating game board
  function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
      const card = document.createElement('img')
      card.setAttribute('src', placeholder)
      card.setAttribute('data-id', i)
      card.addEventListener('click', flipCard)
      board.appendChild(card)
    }
  }

  //flip the card
  function flipCard() {
    if (cardsClicked.length === 2) return
    const cardId = this.getAttribute('data-id')
    cardsClicked.push(cardArray[cardId].name)
    cardsClickedId.push(cardId)
    this.setAttribute('src', cardArray[cardId].img)
    if (cardsClicked.length === 2) {
      setTimeout(checkForMatch, 500)
    }
  }

  //check for match
  function checkForMatch() {
    const cards = board.querySelectorAll('img')
    const firstCard = cardsClickedId[0]
    const secondCard = cardsClickedId[1]

    if (firstCard === secondCard) {
      cards[firstCard].setAttribute('src', placeholder)
      cards[secondCard].setAttribute('src', placeholder)
      alert('You have clicked the same image!')
    }
    else if (cardsClicked[0] === cardsClicked[1]) {
      cards[firstCard].setAttribute('src', blank)
      cards[secondCard].setAttribute('src', blank)
      cards[firstCard].removeEventListener('click', flipCard)
      cards[secondCard].removeEventListener('click', flipCard)
      cardsMatched.push(cardsClicked)
    }
    else {
      cards[firstCard].setAttribute('src', placeholder)
      cards[secondCard].setAttribute('src', placeholder)
    }
    cardsClicked = []
    cardsClickedId = []
    result.textContent = cardsMatched.length
    if (cardsMatched.length === cardArray.length / 2) {
      result.textContent = 'Congratulations! You found them all!'
    }
  }

  createBoard()
})

```

</details>


The cards still appear in the same order after each reload. Let's shuffle them. Start at the last position, swap it with a random position up to and including itself, then repeat for the previous position. This way each remaining card gets an equal chance at each spot.

![The memory game with its fruit pairs in the same order twice, not shuffled](https://cdn.hackclub.com/01a2b630-5df7-7215-8487-2a8e1cc7235d/1screenshot_2020-11-11_105448.png)


Add the following piece of code just after the `cardArray`, before the constants we created.

```javascript
for (let i = cardArray.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1))
  const saved = cardArray[i]
  cardArray[i] = cardArray[j]
  cardArray[j] = saved
}
```

Reload the page and check that the pairs have moved. Click three cards quickly. The third should stay face down. Match all six pairs to see your winning message.

![Hooray!!!](https://cdn.hackclub.com/01a28fec-aa91-797c-90c7-b1832d8923e0/0hooray.gif)

![final output](https://cdn.hackclub.com/01a28fec-ae15-7132-b6a4-cc569a500e24/0final-memory-game.gif)

<details>
<summary>The whole script.js with the shuffle</summary>

```js
document.addEventListener('DOMContentLoaded', () => {
  const cardArray = [
    {
      name: '1',
      img: 'https://cdn.hackclub.com/01a2b5be-b905-7994-b05a-40d6fb5100d4/11.png'
    },
    {
      name: '2',
      img: 'https://cdn.hackclub.com/01a2b5be-c74a-7fdf-a364-8035993321b7/22.png'
    },
    {
      name: '3',
      img: 'https://cdn.hackclub.com/01a2b5be-d78c-7e0b-858d-8c71b1ed9aeb/33.png'
    },
    {
      name: '4',
      img: 'https://cdn.hackclub.com/01a2b5be-ea66-7569-a9cc-84ff3aad8c95/44.png'
    },
    {
      name: '5',
      img: 'https://cdn.hackclub.com/01a2b5ca-1bd6-7495-a877-70ecd4f3d89d/55.png'
    },
    {
      name: '6',
      img: 'https://cdn.hackclub.com/01a2b5ca-3f08-7032-a3c8-a7a5a298aaba/06.png'
    },
    {
      name: '1',
      img: 'https://cdn.hackclub.com/01a2b5be-b905-7994-b05a-40d6fb5100d4/11.png'
    },
    {
      name: '2',
      img: 'https://cdn.hackclub.com/01a2b5be-c74a-7fdf-a364-8035993321b7/22.png'
    },
    {
      name: '3',
      img: 'https://cdn.hackclub.com/01a2b5be-d78c-7e0b-858d-8c71b1ed9aeb/33.png'
    },
    {
      name: '4',
      img: 'https://cdn.hackclub.com/01a2b5be-ea66-7569-a9cc-84ff3aad8c95/44.png'
    },
    {
      name: '5',
      img: 'https://cdn.hackclub.com/01a2b5ca-1bd6-7495-a877-70ecd4f3d89d/55.png'
    },
    {
      name: '6',
      img: 'https://cdn.hackclub.com/01a2b5ca-3f08-7032-a3c8-a7a5a298aaba/06.png'
    }
  ]

  // shuffle the cards
  for (let i = cardArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const saved = cardArray[i]
    cardArray[i] = cardArray[j]
    cardArray[j] = saved
  }

  const board = document.querySelector('.board')
  const result = document.querySelector('#score')
  const placeholder = "https://cdn.hackclub.com/01a2b5ca-4e42-7050-8d1c-8fb1bb232199/7placeholder.png"
  const blank = "https://cdn.hackclub.com/01a2b5ca-5d3f-7f60-8581-f42c19c3791f/6blank.png"
  let cardsClicked = []
  let cardsClickedId = []
  const cardsMatched = []

  //creating game board
  function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
      const card = document.createElement('img')
      card.setAttribute('src', placeholder)
      card.setAttribute('data-id', i)
      card.addEventListener('click', flipCard)
      board.appendChild(card)
    }
  }

  //flip the card
  function flipCard() {
    if (cardsClicked.length === 2) return
    const cardId = this.getAttribute('data-id')
    cardsClicked.push(cardArray[cardId].name)
    cardsClickedId.push(cardId)
    this.setAttribute('src', cardArray[cardId].img)
    if (cardsClicked.length === 2) {
      setTimeout(checkForMatch, 500)
    }
  }

  //check for match
  function checkForMatch() {
    const cards = board.querySelectorAll('img')
    const firstCard = cardsClickedId[0]
    const secondCard = cardsClickedId[1]

    if (firstCard === secondCard) {
      cards[firstCard].setAttribute('src', placeholder)
      cards[secondCard].setAttribute('src', placeholder)
      alert('You have clicked the same image!')
    }
    else if (cardsClicked[0] === cardsClicked[1]) {
      cards[firstCard].setAttribute('src', blank)
      cards[secondCard].setAttribute('src', blank)
      cards[firstCard].removeEventListener('click', flipCard)
      cards[secondCard].removeEventListener('click', flipCard)
      cardsMatched.push(cardsClicked)
    }
    else {
      cards[firstCard].setAttribute('src', placeholder)
      cards[secondCard].setAttribute('src', placeholder)
    }
    cardsClicked = []
    cardsClickedId = []
    result.textContent = cardsMatched.length
    if (cardsMatched.length === cardArray.length / 2) {
      result.textContent = 'Congratulations! You found them all!'
    }
  }

  createBoard()
})
```

</details>

## Hacking

It's your turn to customize.

- Use your creativity and go wild with the styles. You can use the desired theme and create different card games.
- The game consists of an even number of cards. You can add different levels with the different dimensions of the board, e.g.:- 3 x 4, 4 x 4, 6 x 4, etc.
- For more functionality of the game, you can add a timer, track the number of moves.
- You can also add a two-player mode with more cards.
- Also, there are many ways of creating the board. If you are good at JavaScript, use the `innerHTML` method for adding cards to the board.

I hope you love this workshop!
