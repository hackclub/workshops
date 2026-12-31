---
title: "Twine"
description: "Build a text adventure game with Twine."
type: workshop
authors:
  - { name: "remixz", github: "remixz" }
source: "https://workshops.hackclub.com/twine/"
license: "CC BY-SA 4.0"
topics: [Games]
category: "Visual novels"
difficulty: beginner
time: "1 hour"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a28ff2-522b-7b07-8ba0-f2b99b42df77/9overview-2.png"
---

Welcome! In this workshop you'll be creating your very own text adventure using a tool called [Twine](https://twinery.org). It uses an easy-to-follow interface to lay out your story, but you'll also be using some very basic functions called "macros", which we'll be discussing later. We'll write a story about a mysterious message in a chat room and export it as a playable web page.

A text adventure is like any sort of adventure game today, but everything is described through, as the name suggests, text. These were popular in the early days of computing, before every computer had the power to render "complex" graphics, even though many early graphics were only pixel art! Because they are simple in this way, they're a great platform for us to target when starting out. However, just because they only display text doesn't mean they can't be complex in their own rights. Here are some examples of very complex text adventures:

- [Zork](https://en.wikipedia.org/wiki/Zork) - One of the earliest text adventures created, it was essentially the definition of the genre, as it was able to understand more complex commands, through the usage of prepositions and conjunctions.
- [The Hitchhiker's Guide to the Galaxy](https://www.bbc.co.uk/programmes/articles/1g84m0sXpnNCv84GpN2PLZG/the-hitchhikers-guide-to-the-galaxy-game-30th-anniversary-edition) - Based on the book of the same title, this is one of the most complicated text adventures created. It's known for its extreme user-unfriendliness. If you try it... expect to die! A lot!

We'll start smaller than those examples. Our first goal is to let the reader follow a clue, then choose whether to go back or open a hidden room.

## Creating your story

Open [Twine in your browser](https://twinery.org/2/). In the story library choose **Story → New** and give the story a name. Use **Harlowe** as the story format for the styling and macros in this guide.

A passage is like a page in a book. Double-click the first passage on the map to [edit it](https://twinery.org/reference/en/editing-stories/editing-passages.html). Choose **Rename** in the passage editor and call it `meta`. Type this into the passage body.

```text
You're in #meta. Just before midnight, a message appears.
"Check #random. Don't tell the others."
```

Close the editor. Twine saves the text in your browser. Choose **Build → Test** to see the story in a new tab.

![Story preview of first passage](https://cdn.hackclub.com/01a28ff2-4d85-7bf7-acd1-3ccd48ca4691/0preview-1.png)

You should see your opening lines. Close the preview tab to return to the story map.

## Adding new passages

So far, our story is pretty simple: It's just one passage! For this to be an adventure, we're probably going to want a bit more. Thankfully, this is pretty easy to do in Twine. This is also going to be the first time we use what's called "syntax", which refers to special instructions that computer programs use to understand what you want to do.

Let's open up our first passage again by double clicking on it. So far, we've written about the #meta channel on Slack. Let's add a link to the #random channel. To create a new passage, it's pretty simple: With a special syntax, we tell Twine what the title of our new passage is. Our new passage is going to be called "random". We'll create a couple of blank lines in the editor, and then enter this: `[[random]]`.

![Passage editor with new link syntax](https://cdn.hackclub.com/01a28ff2-4fe8-7472-9706-ff3e31d00bea/3editor-2.png)

That syntax of wrapping the title in two square brackets tells Twine that we want to create a clickable link, and when clicked, show the contents of the passage with the title we gave it. Close out of the passage editor, and you'll notice something...

![Story overview with two passage boxes](https://cdn.hackclub.com/01a28ff2-522b-7b07-8ba0-f2b99b42df77/9overview-2.png)

Twine recognized that the passage we specified didn't exist, so it made it for us. How convenient! You'll also notice there's an arrow going between the first passage and this new passage. This is Twine letting us know that the link is functional. In other terms, it parsed the syntax we wrote correctly. Let's add something to our new passage the same way we did with our first, by double clicking it. We'll also add a link back to our first passage, just to show again how we create links.

![Passage editor with link syntax again](https://cdn.hackclub.com/01a28ff2-5435-7509-9396-ac7b898ba5ed/4editor-3.png)

In the `random` passage, try this text.

```text
An unfamiliar door icon pulses beside your name.
[[Go back to #meta->meta]]
[[Open the door->secret]]
```

Now open the new `secret` passage and write an ending. Try `Surprise! Your friends have built you a birthday game.` Choose **Build → Test** again. Can you visit both rooms and get back to the start from #random?

![Animation of going between passages](https://cdn.hackclub.com/01a28ff2-56a5-7cd2-a677-7a41c50eb218/7link-demo.gif)

Radical! At this point, you now know the basics of Twine: You create passages with a special syntax, and link them together. You might want to take some time now to write out more of your story. Before you do though, let's learn one more helpful piece of syntax.

## Customizing link text

So far, when the links are shown in our story, they've just been the name of the passage. Although you could make the names of the rooms whatever you want to be shown in the story, this could lead to problems later. For example, you might want to have the same text in multiple places, but not have them link to the same passage. As well, this overall might become disorganized, since the sentences may be out of context, and it'll be confusing to go through in the story overview.

Instead, we can use some syntax to specify what the link says when shown in the story. If we wanted our link to the `random` passage to say "Go to the #random channel", we would replace `[[random]]` with `[[Go to the #random channel->random]]` You'll notice we added an arrow, with `->`.

![Passage editor with new display text syntax](https://cdn.hackclub.com/01a28ff2-58e6-70e5-83e3-95bb2eb6ba24/5editor-4.png)

The text **before** `->` is what readers see. The name **after** it is the destination passage. Check the spelling carefully, since a typo can create a new, empty passage.

Equipped with these two pieces of syntax, you can start making some real progress on your text adventure. When you've written something fun, you can start on the next sections, which will talk about formatting your text with new syntax, and how to use a macro to generate content dynamically.

If you're stuck on your story, feel free to work with others! Collaboration is super important when coding, and can lead to some great results. Don't worry: there's no cheating in Hack Club.

## Formatting your story

Through things like **bolding** and _italicizing_, you can help to convey different types of tone throughout your story. You can see [a full reference of the types of text styling here](https://twine2.neocities.org/#markup_style), but here's a quick cheatsheet:

- `*Italics*` -> Creates _Italics_
- `**Bolding**` -> Creates **Bolding**
- `***Bold italics***` -> Creates _Bold italics_
- `~~Crossed out~~` -> Creates ~~Crossed out~~

You'll also notice on that page it mentions that macros can be used to format your text. Let's talk about what a macro is, and how you can use them.

## Adding macros to your story

A [Harlowe macro](https://twine2.neocities.org/#markup_macro) can change text while someone plays. Let's use [`color`](https://twine2.neocities.org/#macro_text-colour) to highlight a clue. Add the following to any passage.

```
(color: red + white)[Pink]
```

Let's break down this syntax into two parts:

- `(color: red + white)` - We start with a regular bracket, and then type out the word `color`, followed by a colon. This is the macro call, which tells Twine what we want to do. After the colon, we put our color. In their case, they've highlighted that Twine will combine colors if you use a `+` symbol in between color names, so you can have a wide range of colors. We'll experiment with that in a second. After the last color, we put a closing bracket, to show we've finished the macro call.
- `[Pink]` After that, there's a single square bracket, followed by the word "Pink", and then a closing square bracket. This is the text we want Twine to color, which in this case is `red + white`, which makes pink. Any amount of text can go in-between the opening and closing square brackets. Let's add this to our story:

![Passage editor with color macro](https://cdn.hackclub.com/01a28ff2-5aff-7ed5-a893-d2e22e123ae1/6editor-5.png)

In our case, we made the text just plain red. However, you can try experimenting with colors. Try combining a couple different colors to see what you get.

Try a custom colour, too. Write `(color: "#90C3D4")[My custom colour!]`. The parentheses hold the macro and the square brackets hold the words it affects. Test again and check that only those words change colour.

## Save and share your adventure

Twine saves edits in this browser. Before leaving a shared computer, choose [**Build → Publish to File**](https://twinery.org/reference/en/publishing/publishing.html). Save the HTML file somewhere you can find later. Open it in your browser and try every choice. A blank page at the end of a link usually means there's an empty passage on your map.

You can send the HTML file to a friend to play offline. To [put your page online](/docs/place-to-code/#put-your-page-online), make a folder containing a copy of the file named `index.html`. To keep editing on another computer, choose [**Library → Import**](https://twinery.org/reference/en/story-library/creating.html) and open the original file.

## Wrap-up

Great work! It may not have seemed like you did a lot of coding, but through this workshop, you were introduced to some fundamental basics, such as the idea of using syntax to tell a computer to do something, or using macros to return a result from an input. Here are some ideas for how you could expand your story:

- Try using some different macros! [There's a full list of them here](https://twine2.neocities.org/#macro_set), all with explanations and example usages. Some of the terminology may be new to you, but try researching what you don't know.
- The documentation linked to in the last point also has some other text formatting that we didn't go over here. Try experimenting with those.

Overall, by the end of this meeting, you should have a solid story written. It doesn't have to be super long or complicated, but you should be proud of it! Until next time!
