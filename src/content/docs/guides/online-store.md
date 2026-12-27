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
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fed-53a4-710e-bc09-bf139fc9bdfa/0000image__3___1__50.webp"
imported: true
slides: "https://www.figma.com/proto/ZZtBSywMbFgI8T3NWVWXP7/Online-Store-Odyssey?page-id=0%3A1&node-id=8-2&scaling=contain"
slides_source: "https://www.figma.com/file/ZZtBSywMbFgI8T3NWVWXP7/Online-Store-Odyssey?node-id=8%3A2"
slides_pdf: "https://cdn.hackclub.com/019c5a62-e382-72d2-8855-0c511b82481e/online_store_odyssey-min.pdf"
poster: "https://cdn.hackclub.com/019c5a65-9632-7fe6-8610-47f8a1227166/online-store-poster.pdf"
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

> You made it to your home for the next hour. Time to set up camp.

### Create an Account

Head over to [figma.com](https://www.figma.com/) and create an account! Afterwards, complete the onboarding portion of registration. Select the **Free** plan, and choose "**Design with Figma**" first.

You should be instantly booted into a new design file!

![Figma New File](https://cdn.hackclub.com/01a28fec-e7d1-77ce-a99e-1e7c97768d81/0figma_new_file.png)

<details>
<summary>Not there?</summary>

If you're redirected to the dashboard instead, just click the **+ New Design File** button!
<video controls style="width: 400px"> <source src="https://cdn.hackclub.com/019c5a70-63a8-7108-9a21-78f0303b11a8/file_from_dashboard.mp4" type="video/mp4" /></video>

</details>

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

Situated at the top of your screen, this contains every tool you need to start designing, we'll break them down below :)).

![Right Sidebar](https://cdn.hackclub.com/01a28fec-efc7-7556-9539-fad37b7a2cfb/1pasted_image_20230716011129.png)

### Right Sidebar

This section opens the properties of the currently selected layer or tool. You can edit attributes such as font size, stroke, etc., and prototype!

---

Figma relies on a layered system of groups. Think about it like you're stacking sheets on top of each other. Here are the main types of objects in Figma.

### Frame

The foundational element for your designs is called a "frame"! It acts like a top-level container for your content. We normally set these to the dimensions of a target device to see what our design might look like on it.

![A frame in Figma with the design of a charm store's home page](https://cdn.hackclub.com/01a28fec-f2ee-7d57-9b22-6d491b18c761/0frame.gif)

### Group

A group combines related objects together. This is a temporary union that helps reduce the number of layers that you have to work with as you design.

You can group a selection of layers together with `Ctrl + G`!

![A button group: buttons that belong together in one layer](https://cdn.hackclub.com/01a28fec-f853-7b4f-ba9d-dd1c2f2aa695/0group.gif)

### Layers

Layers are the building blocks in any Figma Design. They can be anything from images, vector objects, or text. Anytime you insert an image or create a rectangle, you're making a layer!

---

Let's have a quick rundown of the tools we'll be using in our design.

Your workshop host should have given you a cheat sheet for Figma's tools; this is your chance to read through it!

You can view the digital copy [here](https://cdn.hackclub.com/019c5a70-3dd2-7b00-a51b-a03e565e192a/figma_tools.pdf)

**Phew!** That was a lot of content. Like I said earlier, feel free to come back and review :D

Hacker, it's time to make your first piece of art.

---

## Make your first painting. 🖼️

Before we start designing, we always should think about what we want to design!

Take this time to think about the name of your corporation and the products you might sell. Once you've got it, continue :D

---

Let's give your project an awesome name! Click into the area which says "Untitled" and give it a name of your choosing (you can change this at any time).

![Name your Project](https://cdn.hackclub.com/01a28fec-fb8a-7bbe-87a1-a8f1ecfc9afd/0image.png)

Next, we'll make a frame for the landing page of our website. We'll do this by clicking the hashtag-esque button on the navbar, and clicking **Desktop > Macbook Pro 16"** as our size.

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

Hmm... Think back to the tools we learned about earlier, maybe something in the "Move Tools" section?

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

> [!question]- What tool should I use to create the string?
> We have a lot of different choices, I could use the **Line** tool to make a simple straight string, or the **Pen** tool to create a more realistic, curvy, string.
>
> I think I'll stick with the **Line** tool, thanks for your help!

This is cool, but something seems a bit off.
![String](https://cdn.hackclub.com/01a28fed-0e0e-7782-a127-d39a100e5e26/3pasted_image_20230718012123.png)

There isn't a hole for the string to go through!! It would be easy to just use another circle to indicate the hole, but the gradient background makes it hard to replicate.

If only, we could cut a hole in the circle...

**WAIT NEVERMIND WE CAN YAYAYAYA**

Let's first create a circle to designate the hole, and then select both the charm and the circle destined to be a hole on top of it.

![Circle](https://cdn.hackclub.com/01a28fed-1067-7659-a2f1-3d5eb43c278c/4pasted_image_20230718012451.png)

At the top of your screen, you'll see an icon that looks like two overlapping rectangles; click that!

![Boolean operators](https://cdn.hackclub.com/01a28fed-1266-7e91-b066-05636a0b653c/5pasted_image_20230718012524.png)

These are Figma's boolean operators!! 😍😍

You have four options:

1. Union selection.
   - Merges two layers together. If the objects overlap, then the shape's outline consists of it's sublayers, not including segments that overlap.
   - Think of it as a bitwise OR operator — `A | B`
2. Subtract selection.
   - Removes a layer's intersection (and itself!) from another layer. This is the opposite of a union.
   - Think of it as `A & ~B`.
3. Intersect selection.
   - Removes everything but the intersection between the two.
   - Think of it as a bitwise AND operator — `A & B`
4. Exclude selection.
   1. Keeps everything except the intersection between the two.
   2. Think of it as a bitwise XOR operator — `A ^ B`

> [!question]- Which one do we need?
> The **Subtract** boolean operator! We want to remove the smaller circle from the larger one.
>
> Awesome! Now we'll select both and perform that operation:
> ![Subtract](https://cdn.hackclub.com/01a28fed-1452-7f7d-a32c-308ceba1a493/6pasted_image_20230718112359.png)

It's starting to look more and more like a charm!
![Charm](https://cdn.hackclub.com/01a28fed-1698-7ff4-98bc-0184ded15e53/7pasted_image_20230718112519.png)

Now, I'll add some decorations and drop shadow, and we'll have a completed element!

![Charm with effects](https://cdn.hackclub.com/01a28fed-18ea-7620-8889-b0b8385d8b07/8pasted_image_20230718112914.png)

If I have multiple layers that I want to fit into a circle, I can use Figma's **Mask** tool!
![Mask select](https://cdn.hackclub.com/01a28fed-1b06-7af7-9f29-84a7c4ae9642/9pasted_image_20230718113841.png)
_Here, I've created a new circle to use as the frame and selected all the layers I want to be inside of it!_

This tool allows you to use a layer as a "cutout" for another, and we can even adjust it after masking!

Here's the result:
![Masked layers](https://cdn.hackclub.com/01a28fed-1e53-7594-9ad4-8487a2001cec/0pasted_image_20230718114047.png)

Now, we'll place in a product image (ill use the mockup we designed earlier).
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

Try creating the Navbar by yourself :)

---

Looks like you've got the hang of it! Remember to look back at the tool cheat sheet from earlier and start to build out your store.

Here are the pages you should build out **right now**:

1. **Landing Page** (add your own creative splash on this!)
2. **About Page**
3. **Product Listing Page** (can be on the landing page)
4. **Product Pages** (for each one you sell)

To make these, you can create separate frames for each page.

Good luck hacker! We'll see you on the other side.

---

## SO MANY DUPLICATES 😱

While you were designing your pages, you may have realized how many reused components are on each page. So, if you wanted to add an extra button or link, you had to go through every single page and edit it.

Fear not, Figma has a wonderful tool called: **Assets**!

These are layers that reference another layer instead of having its own value. If you are familiar with pointers and references, these are basically the same thing.

### Layer

![Layer Animation](https://cdn.hackclub.com/01a28fed-32dc-7d2d-a7e7-5bc05af18381/0color-scheme-_remix_.gif)

### Asset

![Asset Animation](https://cdn.hackclub.com/01a28fed-358c-7e74-a2ae-b2f6c53fdc3c/0color-scheme-_remix___1_.gif)

First, we'll create a new page so that we have our final prototype in one place. We can do this by expanding the "Page" icon on the left sidebar and clicking the '+' icon when it appears. Name this page **Assets**.

Now, we'll copy over the elements that we want to turn into components.

![Copied Elements](https://cdn.hackclub.com/01a28fed-3879-742e-834e-3ae5e6c73a51/0pasted_image_20230717003414.png)

Now, select the entire asset, right-click, and select "**Create Component**"

![Create Component](https://cdn.hackclub.com/01a28fed-3aa1-73f9-aa8a-f7a2af6c540f/1pasted_image_20230717003457.png)

Do the same for every other asset you want to create. You'll know you've done it correctly if they appear purple in the left sidebar.

![Component layers](https://cdn.hackclub.com/01a28fed-3cb5-7f94-9ba4-a5049183d087/2pasted_image_20230717003601.png)

When you open the **Assets** tab in the left sidebar, you'll get the chance to drag it into your project!

![Asset sidebar](https://cdn.hackclub.com/01a28fed-3f03-7441-9572-8b803c72e2ce/3pasted_image_20230717003648.png)

You did it hacker!

## Make it ✨ Magical ✨

Well, we have our pages, but it doesn't feel right. What's missing?

Right. It just feels like we're scrolling through images. Let's make this an actual prototype.

You might have noticed a **Prototype** tab in the right sidebar; this tab helps us make interactions by clicking different areas of the page.

For example, if we click an element on our **About** page, we'll get options to create an interaction.

![Prototype tab](https://cdn.hackclub.com/01a28fed-40f1-7aa9-81dc-32e1235d7b89/4pasted_image_20230717004550.png)

Let's try that!
![Interaction](https://cdn.hackclub.com/01a28fed-4392-7100-9844-68334b0f89c6/5pasted_image_20230717004607.png)

For now, we'll just use the **On Click** trigger with the **Navigate to** response. This gives us a list of frames in our project we can jump to:
![Navigate to?](https://cdn.hackclub.com/01a28fed-4592-7893-a6be-71f890e2433f/6pasted_image_20230717004656.png)

Select the one you want and customize the transition!
p.s. for similar pages (such as your product page), it might be more intuitive for a "**Smart Animate**" transition.

For example, I set the transition between the home and about page to "**Smart Animate**", and this is the result:
![Animation Preview](https://cdn.hackclub.com/01a28fed-49f8-7263-9583-4838ae215fb5/02023-07-18_11-49-28.gif)

**Follow the same technique for every single clickable element!**

---

Once you're finished, click the present icon on the top right corner (looks like a play button) and enjoy the show! Make sure you're on the final prototype page and not the assets page!

Splendid! Here are my interactions in my example design:
![Final prototype](https://cdn.hackclub.com/01a28fed-4ec4-7419-8f89-853a7793c59f/7pasted_image_20230717005112.png)

Hopefully, your design looks totally unique and different!

Get ready to pitch it to the hosts... 🍿

## Up for a challenge?

There's a really awesome tool in your toolbar that I haven't mentioned.
![Plugins?!](https://cdn.hackclub.com/01a28fed-5145-7d4c-9088-8dec69c731ea/8pasted_image_20230717005231.png)

The **Plugins** tab :00

It's a community-run store with a lot of amazing pre-made components/tools to help with your Figma design.

Feel free to browse through and find something awesome for your design. One that I thought was really cool is called "_MeshFlow Gradients_".

## Your next adventure.


If you'd like to implement this prototype into a working website, work through [HTML Basics](/guides/guide-to-web-dev-01-html-basics/) and [CSS Basics](/guides/guide-to-web-dev-02-css-basics/) to build your design in HTML and CSS! Also, try enabling "**Dev Mode**" in Figma (a switch on the top right corner) to see property values in CSS and example code for some objects!

It's been a blast building this with you! Catch you later :>
<video controls style="width: 400px"> <source src="https://cdn.hackclub.com/019c5a6f-a8e7-7f68-b2e5-f059886bffb1/0718.mp4" type="video/mp4"/> </video>
<br/>
<small>"Oh, Christmas Tree" Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 4.0 License
http://creativecommons.org/licenses/by/4.0/</small>
