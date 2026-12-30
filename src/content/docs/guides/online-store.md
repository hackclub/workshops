---
title: "Design Your Own Digital Store"
description: "Design your own online store with Figma, from products to colors and layout."
type: workshop
authors:
  - { name: "ryanchou-dev", github: "ryanchou-dev" }
source: "https://jams.hackclub.com/jam/online-store"
topics: [Web]
category: "Websites and CSS"
languages: ["Figma"]
difficulty: beginner
time: "2 hours"
thumbnail: "https://cdn.hackclub.com/01a28fed-53a4-710e-bc09-bf139fc9bdfa/0000image__3___1__50.webp"
imported: true
slides: "https://www.figma.com/proto/ZZtBSywMbFgI8T3NWVWXP7/Online-Store-Odyssey?page-id=0%3A1&node-id=8-2&scaling=contain"
slides_source: "https://www.figma.com/file/ZZtBSywMbFgI8T3NWVWXP7/Online-Store-Odyssey?node-id=8%3A2"
slides_pdf: "https://cdn.hackclub.com/019c5a62-e382-72d2-8855-0c511b82481e/online_store_odyssey-min.pdf"
poster: "https://cdn.hackclub.com/019c5a65-9632-7fe6-8610-47f8a1227166/online-store-poster.pdf"
changed: improved
---

<video controls style="width: 400px"> <source src="https://cdn.hackclub.com/019c5a70-6b6c-7f5d-9d32-d0685d8b70fa/store_preview.mp4" type="video/mp4" /></video>

[Sample Figma Design](https://www.figma.com/file/R0x2u5Z0n1wcOAbVVekcei/The-Cow-Charm?type=design&node-id=34%3A423&mode=design&t=68QuGZqGJfs2QT92-1)
[Interactive Demo](https://www.figma.com/proto/R0x2u5Z0n1wcOAbVVekcei/The-Cow-Charm?page-id=34%3A423&type=design&node-id=34-507&viewport=535%2C362%2C0.09&t=RaHKT5mf6K7wXh1B-1&scaling=scale-down&starting-point-node-id=34%3A507&mode=design)


<details>
<summary>psst</summary>

Here's an example of what a finished product might look like! however, your project is going to be completely unique. The feel and flow of your project should be very different ;)

</details>

---

> Hacker!
> Are you awake? Hurry up; we have a boat to catch.

---

In this workshop, you'll design **your very own store** on the web, from the products you'll sell to the colors and feel of the website. When you're finished, share your design and explain the choices you made.

If your website looks like something you would make, you did a great job 🎉
Otherwise, go back and brainstorm ways to make your project ✨ unique ✨

Today, we'll be designing our website using [**Figma**](https://figma.com/), a design tool to create functional and awesome user interfaces! If you're worried about code, don't worry. There isn't going to be any code yet, you'll have full artistic freedom after we explain Figma's features!



There are **6** important steps in this workshop! Feel free to backtrack and reference old points as you design your dream store!

#### Outline:

1. **Embark on your journey.** (create your first Figma file)
2. **Open your inventory**. (learn about the tools in your hot bar & Figma structure)
3. **Make your first painting.** (create the landing page for your store)
4. **SO MANY DUPLICATES.** (simplify repetitive elements with components)
5. **Make it ✨ Magical ✨** (connect your pages with interactions)
6. **Your next adventure awaits...** (next steps)

Packed your things? Let's rock this.

---

## Embark on your journey. 🛶

> You made it to your home for the next two hours. Time to set up camp.

### Create an Account

Sign in or make an account at [figma.com](https://www.figma.com/). A free Starter account is enough. From your drafts, create a new **Figma Design** file.

If you're working with a team, click the Share button in the top right and add your groupmates' emails with "Edit" permissions!

You're all set now! ≧(´▽｀)≦

---

## Open your inventory ⚒️

<details>
<summary>A weirdly shaped creature takes off its hood</summary>

Hey there. I'm Orpheus, your humble guide to Figma!

We're about to go over a lot of info, so don't worry if you forget some of it.
I suggest you read through this section and then use it as a cheat sheet if you ever get stuck!

</details>

It _speaks_:

Okay! So, let's go over the structure of the Figma editor.

---

![Left Sidebar](https://cdn.hackclub.com/01a28fec-ea89-7f9f-ae68-5b3f38036a8a/0pasted_image_20230716011036.png)

### Left Sidebar

Here, you'll keep track of the current objects in your design (text, shapes, images), and be able to access assets & pages (we'll go over this later).

![Toolbar](https://cdn.hackclub.com/01a28fec-ecd0-754c-95a3-6643887a7f0a/0pasted_image_20230716011117.png)

### Toolbar

This contains every tool you need to start designing, we'll break them down below :)). The screenshot shows Figma's older toolbar along the top of the screen. In the current Figma, the toolbar floats at the **bottom** of the screen, and some buttons that used to sit at the top have moved to the right sidebar, so a few screenshots below won't match your screen exactly.

![Right Sidebar](https://cdn.hackclub.com/01a28fec-efc7-7556-9539-fad37b7a2cfb/1pasted_image_20230716011129.png)

### Right Sidebar

This section shows the properties of the currently selected layer or tool. You can edit attributes such as font size, stroke, etc., and prototype!

---

Figma relies on a layered system of groups. Think about it like you're stacking sheets on top of each other. Here are the main types of objects in Figma.

### Frame

The foundational element for your designs is called a "frame"! It acts like a top-level container for your content. We normally set these to the dimensions of a target device to see what our design might look like on it.

![A frame in Figma with the design of a charm store's home page](https://cdn.hackclub.com/01a28fec-f2ee-7d57-9b22-6d491b18c761/0frame.gif)

### Group

A group combines related objects together. This is a temporary union that helps reduce the number of layers that you have to work with as you design.

You can group a selection of layers together with `Ctrl + G` (`Cmd + G` on a Mac)!

![A button group: buttons that belong together in one layer](https://cdn.hackclub.com/01a28fec-f853-7b4f-ba9d-dd1c2f2aa695/0group.gif)

### Layers

Layers are the building blocks in any Figma Design. They can be anything from images, vector objects, or text. Anytime you insert an image or create a rectangle, you're making a layer!

---

Let's have a quick rundown of the tools we'll be using in our design. Press the letter to pick a tool. Some tools share a button in the toolbar, so click the small arrow next to a button to see the others.

| Tool | Shortcut | What it does |
| --- | --- | --- |
| Move | `V` | Select things, move them and resize them |
| Scale | `K` | Resize something along with its text size, borders and so on |
| Hand | `H` (or hold `Space`) | Pan around the canvas |
| Frame | `F` | Draw a frame, such as one page of your site |
| Rectangle | `R` | Draw a rectangle |
| Line | `L` | Draw a straight line |
| Ellipse | `O` | Draw a circle or oval (hold `Shift` for a perfect circle) |
| Star | in the shape menu | Draw a star |
| Pen | `P` | Draw your own shapes and curves |
| Text | `T` | Add text |
| Comment | `C` | Leave a note for your teammates |

There is also a [picture cheat sheet of the tools](https://cdn.hackclub.com/019c5a70-3dd2-7b00-a51b-a03e565e192a/figma_tools.pdf) you can keep open.

**Phew!** That was a lot of content. Like I said earlier, feel free to come back and review :D

Hacker, it's time to make your first piece of art.

---

## Make your first painting. 🖼️

Before we start designing, we always should think about what we want to design!

Take this time to think about the name of your corporation and the products you might sell. Once you've got it, continue :D

---

Let's give your project an awesome name! Click into the area which says "Untitled" and give it a name of your choosing (you can change this at any time).

![Name your Project](https://cdn.hackclub.com/01a28fec-fb8a-7bbe-87a1-a8f1ecfc9afd/0image.png)

Next, we'll make a frame for the landing page of our website. Pick the **Frame tool** (`F`), the hashtag-esque button in the toolbar, then choose **Desktop > MacBook Pro 16"** in the list that appears in the right sidebar. A frame is one page of your site, so double-click its name and call it **Home**.

<video controls style="width: 400px"> <source src="https://cdn.hackclub.com/019c5a70-6c16-773e-b5fd-a808d4c305ad/2023-07-15_21-19-10.mp4" type="video/mp4"/> </video>

Note that you can always extend the height of the frame as you need.

Can you believe it? You've created your first layer in Figma. 🎉

> I really love cows. In fact, I love them so much I'd like to make a business selling cow charms. I want to name it something unique and original. I GOT IT!
>
> ~ the cow charm ~

Inside your frame, we'll create a _text object_! Once the tool is selected, click anywhere in your frame to create a text box. You may type whatever you'd like here.

wait a minute...
![Text is too small naurr](https://cdn.hackclub.com/01a28fec-ff0b-7037-9f5d-388845e6be8a/0pasted_image_20230716031051.png)

What do you think we should do?

<details>
<summary>Hint</summary>

Hmm... Think back to the tools we learned about earlier, maybe one of the ones that resizes things?

</details>
<details>
<summary>Solution</summary>

Luckily we can scale this up with the **Scale Tool (K)**. Scale the text to your desired size and place it where you want on the frame.

We can also select it using the **Move Tool (V)** and edit the font size in the text box's properties.

</details>

---

Let's try adding stars to our page. We can do this by selecting the **Star Tool** and placing them as we want. If a sharp grey star isn't what I want, I can choose the _Fill Color_ and the _Corner Radius_ in the layer's properties after selecting it. In fact, I can also change the number of angles and the size of each angle of the star. If you ever want to edit some property of an object, you always check the right sidebar!

> Might there be some property to smite?
> Veer your eyes to the right.

#### Quiz Time!

<details>
<summary>Try to find these properties yourself! (expand for solution)</summary>

Look for the corner radius, the number of points (count), the size of the points (ratio) and the fill color.


![Needed Properties](https://cdn.hackclub.com/01a28fed-022e-7b97-8434-a90c98b71bdf/0pasted_image_20230716203619_480.png)

</details>

Now, I'll make the background black, text white, and change the color and size of the stars!
![Initial background](https://cdn.hackclub.com/01a28fed-04ce-74bf-9d58-7a5458b5a98c/0pasted_image_20230718011242.png)

I want the background to resemble a dark sky with a bright moon, so I'll set it to a gradient with dark shades of purple. You can find the settings of the **Fill Color**.

![Gradient](https://cdn.hackclub.com/01a28fed-07ca-7eae-97fa-0326d1ab6bbe/1pasted_image_20230718011436.png)

It's time to create the ✨ charm ✨! I'll make a Circle with the **Ellipse Tool** and import the images I want to use for the design.

![First charm](https://cdn.hackclub.com/01a28fed-0a9c-7f01-8805-2bbfa24bd270/2pasted_image_20230718011702.png)

It's starting to come together! It would be really awesome to have it drop down from the top of the screen, but I'm not sure how to create a string.

#### Quiz Time!

<details>
<summary>What tool should I use to create the string?</summary>

We have a lot of different choices, I could use the **Line** tool to make a simple straight string, or the **Pen** tool to create a more realistic, curvy, string.

I think I'll stick with the **Line** tool, thanks for your help!

</details>

This is cool, but something seems a bit off.
![String](https://cdn.hackclub.com/01a28fed-0e0e-7782-a127-d39a100e5e26/3pasted_image_20230718012123.png)

There isn't a hole for the string to go through!! It would be easy to just use another circle to indicate the hole, but the gradient background makes it hard to replicate.

If only, we could cut a hole in the circle...

**WAIT NEVERMIND WE CAN YAYAYAYA**

Let's first create a small circle to mark the hole, on top of the charm, and then select both the charm and the small circle (click one, then hold `Shift` and click the other). The hole circle has to be above the charm in the layers list.

![Circle](https://cdn.hackclub.com/01a28fed-1067-7659-a2f1-3d5eb43c278c/4pasted_image_20230718012451.png)

With both selected, look for the icon that looks like two overlapping squares and click it. It's near the top of the right sidebar in the current Figma (the screenshots show it at the top of the screen, where it used to be).

![Boolean operators](https://cdn.hackclub.com/01a28fed-1266-7e91-b066-05636a0b653c/5pasted_image_20230718012524.png)

These are Figma's boolean operators!! 😍😍

You have four options:

1. Union selection.
   - Merges two layers together. If the objects overlap, then the shape's outline consists of its sublayers, not including segments that overlap.
   - Think of it as a bitwise OR operator: `A | B`
2. Subtract selection.
   - Removes a layer's intersection (and itself!) from another layer. This is the opposite of a union.
   - Think of it as `A & ~B`.
3. Intersect selection.
   - Removes everything but the intersection between the two.
   - Think of it as a bitwise AND operator: `A & B`
4. Exclude selection.
   1. Keeps everything except the intersection between the two.
   2. Think of it as a bitwise XOR operator: `A ^ B`

<details>
<summary>Which one do we need?</summary>

The **Subtract** boolean operator! We want to remove the smaller circle from the larger one. You can also press `Alt + Shift + S` (`Option + Shift + S` on a Mac).

Awesome! Now we'll select both and perform that operation:

![Subtract](https://cdn.hackclub.com/01a28fed-1452-7f7d-a32c-308ceba1a493/6pasted_image_20230718112359.png)

</details>

It's starting to look more and more like a charm!
![Charm](https://cdn.hackclub.com/01a28fed-1698-7ff4-98bc-0184ded15e53/7pasted_image_20230718112519.png)

Now, I'll add some decorations and drop shadow, and we'll have a completed element!

![Charm with effects](https://cdn.hackclub.com/01a28fed-18ea-7620-8889-b0b8385d8b07/8pasted_image_20230718112914.png)

If I have multiple layers that I want to fit into a circle, I can use a **mask**! Draw a circle underneath those layers, select the circle and the layers, then right-click and choose **Use as mask**.
![Mask select](https://cdn.hackclub.com/01a28fed-1b06-7af7-9f29-84a7c4ae9642/9pasted_image_20230718113841.png)
_Here, I've created a new circle to use as the frame and selected all the layers I want to be inside of it!_

This tool allows you to use a layer as a "cutout" for another, and we can even adjust it after masking!

Here's the result:
![Masked layers](https://cdn.hackclub.com/01a28fed-1e53-7594-9ad4-8487a2001cec/0pasted_image_20230718114047.png)

Now, we'll place in a product image. Take a photo of something you'd sell, or draw one, and drag the file into Figma. I'm using a mockup I made before.
![Background + Product](https://cdn.hackclub.com/01a28fed-2148-76e9-a666-a785c81b1db9/1pasted_image_20230722221003.png)
_To make the background stars, I created 4 stars and dropped the opacity to ~60%_

From here, I can add some text using the **Text Tool (T)**, setting its fill color to whatever I want.

![With Text](https://cdn.hackclub.com/01a28fed-23e8-7e2b-b1c9-e421b5bf0f5f/2pasted_image_20230722221229.png)

Awesome! I'll create a couple more to create a grid-like format.

![Few more!](https://cdn.hackclub.com/01a28fed-26a4-7804-841e-01a265de2abd/3pasted_image_20230722221310.png)

As you might have guessed, the footer will also be the same; we'll use a rectangle as a background:
![Step 1](https://cdn.hackclub.com/01a28fed-28ed-7777-a07d-17c9d6d9638d/4pasted_image_20230722221404.png)

Add in star shapes with the **Star Tool** and add our logo!
![Step 2](https://cdn.hackclub.com/01a28fed-2b67-7cc4-b1dc-6627932e414d/5pasted_image_20230722221434.png)

After that, it's up to us to add whatever information we think is necessary. I'll add a privacy & terms page and a contact us page :D

![Step 3](https://cdn.hackclub.com/01a28fed-2ed1-707a-b9bb-9b930a16129d/6pasted_image_20230722221519.png)

Try creating the Navbar by yourself :) A navbar is the strip across the top of every page that takes you around the site. If you get stuck, here is one way:

1. With the **Rectangle** tool (`R`), draw a thin bar across the whole top of your frame and give it a fill color.
2. With the **Text** tool (`T`), put your store's name on the left of the bar.
3. On the right, make two buttons: a small rectangle with a rounded corner radius, with a word on top of it. Make one say **About** and one say **Cart**.
4. Select the bar and everything on it, group them with `Ctrl + G`, and name the group **Navbar**.

---

Looks like you've got the hang of it! Now build out your store.

Here are the pages you should build out **right now**:

1. **Landing Page** (add your own creative splash on this!)
2. **About Page**
3. **Product Listing Page** (can be on the landing page)
4. **Product Pages** (for each one you sell)

To make these, create a separate frame for each page, all the same size. The quickest way is to select your Home frame, press `Ctrl + D` (`Cmd + D` on a Mac) to duplicate it, move the copy to empty space, rename it, then delete the middle part and keep the navbar and footer.

**About page.** Add a big heading, a few sentences on who you are and why you sell what you sell, and a picture or some shapes from your landing page.

**Product listing.** For each product, make a "card": a rectangle with the product on it, with its name and price underneath. Make one card look good, then select all its parts, group them, and duplicate the group. Change the picture, name and price on each copy and line them up in a row.

**Product pages.** Make one frame per product, such as **Product: in the stars**. A simple layout is the product card made large on the left, and on the right its name (large text), its price, a short description and an **Add to cart** button. Once one looks right, duplicate the frame for your other products and swap the details.

Good luck hacker! We'll see you on the other side.

---

## SO MANY DUPLICATES 😱

While you were designing your pages, you may have realized how many reused components are on each page. So, if you wanted to add an extra button or link, you had to go through every single page and edit it.

Fear not, Figma has a wonderful tool called: **Assets**!

You turn a design into a **component** once, and every copy of it (an **instance**) references that original instead of having its own values. Change the original and every copy updates. If you are familiar with pointers and references, these are basically the same thing.

### Layer

![Layer Animation](https://cdn.hackclub.com/01a28fed-32dc-7d2d-a7e7-5bc05af18381/0color-scheme-_remix_.gif)

### Asset

![Asset Animation](https://cdn.hackclub.com/01a28fed-358c-7e74-a2ae-b2f6c53fdc3c/0color-scheme-_remix___1_.gif)

First, we'll create a new page to keep the original components in one place. Find the list of pages in the left sidebar, click the '+' next to it, and name this page **Assets**.

Now, we'll copy over the elements that we want to turn into components.

![Copied Elements](https://cdn.hackclub.com/01a28fed-3879-742e-834e-3ae5e6c73a51/0pasted_image_20230717003414.png)

Now, select the entire asset, right-click, and select "**Create component**" (or press `Ctrl + Alt + K`, `Option + Command + K` on a Mac)

![Create Component](https://cdn.hackclub.com/01a28fed-3aa1-73f9-aa8a-f7a2af6c540f/1pasted_image_20230717003457.png)

Do the same for every other asset you want to create. You'll know you've done it correctly if they appear purple in the left sidebar.

![Component layers](https://cdn.hackclub.com/01a28fed-3cb5-7f94-9ba4-a5049183d087/2pasted_image_20230717003601.png)

Go back to the page with your frames. Open the **Assets** tab in the left sidebar, delete the old navbar and footer from each page, and drag the components in instead. From now on, edit them on the Assets page and every page follows.

![Asset sidebar](https://cdn.hackclub.com/01a28fed-3f03-7441-9572-8b803c72e2ce/3pasted_image_20230717003648.png)

You did it hacker!

## Make it ✨ Magical ✨

Well, we have our pages, but it doesn't feel right. What's missing?

Right. It just feels like we're scrolling through images. Let's make this an actual prototype.

You might have noticed a **Prototype** tab in the right sidebar; this tab helps us make interactions by clicking different areas of the page.

For example, if we click an element on our **About** page while the **Prototype** tab is open, we can add an interaction with the **+** button, or drag from the circle on the element's edge to another frame.

![Prototype tab](https://cdn.hackclub.com/01a28fed-40f1-7aa9-81dc-32e1235d7b89/4pasted_image_20230717004550.png)

Let's try that!
![Interaction](https://cdn.hackclub.com/01a28fed-4392-7100-9844-68334b0f89c6/5pasted_image_20230717004607.png)

For now, we'll just use the **On Click** trigger with the **Navigate to** response. This gives us a list of frames in our project we can jump to:
![Navigate to?](https://cdn.hackclub.com/01a28fed-4592-7893-a6be-71f890e2433f/6pasted_image_20230717004656.png)

Select the one you want and customize the transition!
p.s. for similar pages (such as your product page), it might be more intuitive for a "**Smart Animate**" transition.

For example, I set the transition between the home and about page to "**Smart Animate**", and this is the result:
![Animation Preview](https://cdn.hackclub.com/01a28fed-49f8-7263-9583-4838ae215fb5/02023-07-18_11-49-28.gif)

Link each card to its product frame, and link the store name on each page back to Home. To preview the cart, duplicate a product frame, rename it **Cart** and replace the description with the item, quantity and total. Point **Add to cart** and **Cart** to that frame. This is a mockup, so the total stays the same until you edit it.

---

Once you're finished, click the present button in the top right corner (looks like a play button) or press `Ctrl + Alt + Enter` (`Command + Option + Return` on a Mac), and enjoy the show! Make sure you're on the page with your frames and not the Assets page!

Splendid! Here are my interactions in my example design:
![Final prototype](https://cdn.hackclub.com/01a28fed-4ec4-7419-8f89-853a7793c59f/7pasted_image_20230717005112.png)

Hopefully, your design looks totally unique and different!

Try the prototype with a friend. Ask them to find a product, open its page and get back to the store without your help. If they get stuck, check the link on that button.

## Up for a challenge?

There's a really awesome tool in your toolbar that I haven't mentioned.
![Plugins?!](https://cdn.hackclub.com/01a28fed-5145-7d4c-9088-8dec69c731ea/8pasted_image_20230717005231.png)

**Plugins** :00

They're a community-run collection of pre-made tools to help with your Figma design. Open **Actions** in the toolbar and search for plugins there.

Feel free to browse through and find something awesome for your design. Try searching for "mesh gradient" to make soft, colorful backgrounds.

## Your next adventure.


If you'd like to implement this prototype into a working website, work through [HTML Basics](/guides/guide-to-web-dev-01-html-basics/) and [CSS Basics](/guides/guide-to-web-dev-02-css-basics/) to build your design in HTML and CSS! While you build it, click a layer in Figma and read its sizes, colors and font settings off the right sidebar to use in your CSS. (Figma's **Dev Mode** shows ready-made CSS, but it isn't included in the free Starter plan.)

It's been a blast building this with you! Catch you later :>
<video controls style="width: 400px"> <source src="https://cdn.hackclub.com/019c5a6f-a8e7-7f68-b2e5-f059886bffb1/0718.mp4" type="video/mp4"/> </video>
<br/>
<small>"Oh, Christmas Tree" Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 4.0 License
http://creativecommons.org/licenses/by/4.0/</small>
