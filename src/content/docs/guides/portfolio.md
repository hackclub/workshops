---
title: "Portfolio"
description: "Build your first website, a portfolio about you."
type: workshop
authors:
  - { name: "jonleung", github: "jonleung" }
source: "https://workshops.hackclub.com/portfolio/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["HTML", "CSS"]
difficulty: beginner
time: "1 hour"
imported: true
thumbnail: "https://cdn.hackclub.com/01a28fee-c40a-722e-8ffe-4d9411ecbf8f/2p_final.png"
---

_This workshop has been retired and is no longer maintained or recommended._

---

Short link to this workshop: https://workshops.hackclub.com/portfolio

## Goals

Goals for this workshop:

- Make your personal website
- Put it on the internet for the whole world to see!

Your final design looks like this:

> ![JS Bin with the HTML on the left and the finished page on the right](https://cdn.hackclub.com/01a28fee-c40a-722e-8ffe-4d9411ecbf8f/2p_final.png)

Here is a link to a [live demo][final_output].

And here is the [final code][final_output_code] for the live demo.

To do this, you will be learning the basics of two languages: HTML and CSS.

Every website that you have ever seen are written in these two languages.

We will be building this website on an online code editor called JS Bin.

[final_output]: https://jsbin.com/gist/81d45193dab5236afbba?output
[final_output_code]: https://jsbin.com/gist/81d45193dab5236afbba?html,css,output

## Creating a GitHub account

Before we go to JS Bin, we want a GitHub account that we can use to sign in
with.

GitHub is a website used by many professional coders to collaborate on code.
Think Dropbox, but for code.

GitHub also has a login feature similar to how Facebook has "Facebook login".
Let's make a GitHub account so we can login to JS Bin and many websites in the
programming ecosystem!

### 1) In a new window, open https://github.com

> ![GitHub's home page with the sign-up form](https://cdn.hackclub.com/01a28fee-c71b-79fc-b79b-23e2230885a1/7c9_v2_setup_1.png)

### 2) Create an account with a valid email

> ![The sign-up form filled in with a username, email address and password](https://cdn.hackclub.com/01a28fee-ca18-79f7-b9b1-ba1c6a795832/8c9_v2_setup_2.png)

### 3) Click "Sign up for GitHub"

> ![The Sign up for GitHub button circled](https://cdn.hackclub.com/01a28fee-cdc4-7d6e-a65c-c65dc491ceca/9c9_v2_setup_3.png)

### 4) Ignore everything on the page and click "Finish sign up"

> ![An arrow to the Finish sign up button on GitHub's plan page](https://cdn.hackclub.com/01a28fee-d260-7d8e-95c4-64125d37087d/0finish_signup.png)

And now we're done creating a GitHub account!

## Creating a JS Bin Account

Now that we have a GitHub account:

1. Open https://jsbin.com in a new window
2. Click "Login or Register"

> ![The Login or Register via GitHub menu in JS Bin](https://cdn.hackclub.com/01a28fee-d5cd-7e8f-b279-decb79b2b94b/5login_or_register.gif)

## 4) Login with GitHub

Now click "Authorize application"

> ![An arrow to the Authorize application button](https://cdn.hackclub.com/01a28fee-d8ee-756f-b47b-b3d2e475a881/2authorize_application.png)

And we're all set!

## JS Bin is like Microsoft Word for Code

Just like you use Microsoft Word to write English, we can use JS Bin to write
code.

Go ahead and close the popup:

> ![JS Bin with its welcome panel open above the code](https://cdn.hackclub.com/01a28fee-dc8d-763e-8efa-fb0571ce6398/2close.gif)

Then delete everything on the left. We don't need it right now.

> ![All the starter code in JS Bin selected](https://cdn.hackclub.com/01a28fee-e030-7f07-8902-5b147ab5e1e5/2delete.gif)

Then write your name in the text box. My name is `Jonathan Leung` so that's
what I will write:

> ![Typing a name in the HTML box](https://cdn.hackclub.com/01a28fee-e380-7146-b399-cfc6b29f82ff/2jonathan_leung.gif)

Notice that what you write on the left side of the screen is reflected
on the right.

> ![JS Bin with the note: the left side is where you write the code](https://cdn.hackclub.com/01a28fee-e6da-7991-981e-03d096ee853e/4left.png)

Note that we are writing "HTML" code.

> ![JS Bin with the note: the right side is what the website looks like based on the code you wrote](https://cdn.hackclub.com/01a28fee-ea61-7930-8272-5c90d5e5519a/7right.png)

<!-- This is a link to the original image in case any changes
     want to be made in the future: ![JS Bin with a name on the left and the same name on the right](https://cdn.hackclub.com/01a2b4a9-f1ca-7c95-988a-c55291e9135a/original.png) -->

Let's look at the final website to figure out what we need to do next:

> ![The finished page with an arrow to the sentence under the name](https://cdn.hackclub.com/01a2b4a9-f945-7ad0-bd37-5e4bc21a87c0/final_1_highlight_description.png)

Ah, we also need to add a description! Let's add it!

## Adding the description

Go ahead and write a short 1 sentence description about yourself. Don't worry
about getting it perfect, you can always change it later!

> ![Typing a sentence under the name](https://cdn.hackclub.com/01a28fee-edc4-76ed-a7f8-299dd1c0e68d/4welcome.gif)

Hmm... It looks funny on the right side:

> ![The code has a new line between the name and the sentence, but the page shows them on one line](https://cdn.hackclub.com/01a28fee-f0f5-712f-b655-f6a674782849/2space.png)

Let's understand why:

## HTML Tags

The code that we are writing on the left is called "HTML". (Feel free to
[Google what HTML stands for and learn more about it][google_html])

Any adding blank lines or more than one space between your words in HTML does
will not change what your website looks like.

However we can change the style of some things on the page by adding **HTML
tags**.

[google_html]: https://www.google.com/search?q=html

## The Heading HTML Tag

HTML "tags" are used to organize the content of a web page.

For example, if I want `Jonathan Leung` to be a heading of my webpage, I can
put it inside of a heading tag, like so:

```html
<h1>Jonathan Leung</h1>
```

Let's try it:

> ![Typing an h1 tag around the name, which makes all the text large](https://cdn.hackclub.com/01a28fee-f454-710f-8fec-ab0120c95869/6heading.gif)

And voila! This is our result:

> ![The name shown as a heading, with the sentence in normal text below it](https://cdn.hackclub.com/01a28fee-f7d6-7753-bab4-1c40d6fcc4a9/4heading_result.png)

Hey, look, it's all big and bold!

### More about headings

There are six different heading tags, `h1` through `h6`.

The `h1` tag indicates that its text is the the most important and `h6` the
least important.

If we write out all the tags (don't bother doing this):

> ![The same name in h1 to h6 tags, each smaller than the last](https://cdn.hackclub.com/01a28fee-fa38-7dc9-9197-d2d2521e06e5/3h1_through_h6.png)

we see that the closer the tag is to h1, the larger the text.

### Some Terminology

```html
<h1>Jonathan Leung</h1>
^^^^ this is called the h1 tag specifically it is the OPENING h1 tag
```

```html
<h1>Jonathan Leung</h1>
^^^^^ this is the CLOSING h1 tag
```

Note that many HTML tags have both an "opening" and "closing tag"

**Next:**

Now we need to put the description in the appropriate tag:

> ![The sentence under the heading circled](https://cdn.hackclub.com/01a28fee-fd1c-75d8-83f0-5eae1bd70ce2/3description_next.png)

## The HTML Paragraph Tag

When you look at a different website, say the Wall Street Journal, we can see

> ![A newspaper article with an arrow to its title: this is a heading](https://cdn.hackclub.com/01a28fee-ffd8-7716-bd08-5d5989ce9003/5heading_wsj.png)

> ![A newspaper article with an arrow to its text: this is a paragraph](https://cdn.hackclub.com/01a29050-dd64-7d5c-802f-15452d8dff7b/4paragraph_wsj.png)

We use the `h1` tag for headings.

We use the `p` tag for paragraphs and the main text for a website.

For me, `I welcome you to the internet.` is the main text of my website.

So I would write:

`<p>I welcome you to the internet.</p>`

Like so:

> ![The sentence inside a p tag](https://cdn.hackclub.com/01a29050-e9f1-7a45-a87a-9359698ca973/3p.gif)

It doesn't look like much changed but it has!

> ![JS Bin with the HTML on the left and the finished page on the right](https://cdn.hackclub.com/01a28fee-c40a-722e-8ffe-4d9411ecbf8f/2p_final.png)

## Adding the image

To add an image, we use the image tag:

```html
<img src="http://website.com/MY_IMAGE.png" />
```

Let's try adding a picture of me to the page (just for time's sake, let's just
use a picture of me and after you finish the tutorial, you can change it to a
picture of yourself).

This is a link to my picture:

    https://cdn.hackclub.com/01a29051-b981-7215-8cae-1d6fcaa474d6/0C6P1T0G.jpg

Feel free to copy and paste that into JS Bin and do the following:

> ![An img tag that shows a very large photo](https://cdn.hackclub.com/01a29050-e11e-7719-b2aa-cd352732f10a/1img.gif)

The image is taking a lot of room right now but if we scroll down on the right
side, we see that our original text is still there:

> ![Scrolling down past the large photo to the name and the sentence](https://cdn.hackclub.com/01a29050-e1b2-70b6-8844-48ff30e4cda1/1scroll_down.gif)

Ok. Let's make the picture smaller

But before we do that, let's understand how the image tag works:

```html
<img src="https://cdn.hackclub.com/01a29051-b981-7215-8cae-1d6fcaa474d6/0C6P1T0G.jpg" /> ^ "img" is the tag name
```

```html
<img src="https://cdn.hackclub.com/01a29052-3992-73d0-9aef-e36c448b56c4/0C6P1T0G.jpg" />

Note that <img /> does not have a closing tag
```

```html
<img src="https://cdn.hackclub.com/01a29051-f579-750f-a9f8-33c881ac1adf/0C6P1T0G.jpg" />
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ this part is an attribute of the image tag
(think of attributes like settings)
```

For example, in an `<input>` tag:

```html
<input type="text" />
```

- `type` is the name of the attribute
- `"text"` is the value of the `type` attribute

```html
<img src="https://cdn.hackclub.com/01a29051-b981-7215-8cae-1d6fcaa474d6/0C6P1T0G.jpg" /> ^^^ "src" is the name of the
attribute (think the name of the setting, like temperature)
```

```html
<img src="https://cdn.hackclub.com/01a29051-b981-7215-8cae-1d6fcaa474d6/0C6P1T0G.jpg" /> ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
"https://cdn.hackclub.com/01a29051-b981-7215-8cae-1d6fcaa474d6/0C6P1T0G.jpg" is the value of the "src" attribute (think
value of the setting like 350)
```

## Changing the look and feel with CSS

Ok. The image is way too big. Let's fix it.

So so far, we have only been adding content to the page and not really
changing its look and feel.

HTML is used for the content. There's this other language called CSS that we use
to change the way things look and feel.

So if we want to change the size of an image, we need to use CSS.

To write CSS code, click "CSS" in the menu:

> ![Clicking CSS in JS Bin's menu](https://cdn.hackclub.com/01a29050-e79d-7f74-ae0c-9702f9879378/4css.gif)

Type the the code in the CSS box (don't copy and paste code you want to
learn because you won't remember it!)

```css
img {
  width: 50%;
}
```

> ![Typing a CSS rule that makes the photo smaller](https://cdn.hackclub.com/01a29050-e892-7435-ac47-74378669832c/050_percent.gif)

Cool! The image shrunk!

## The basics of CSS

Let's understand the code.

> ![The CSS rule: img { width: 50%; }](https://cdn.hackclub.com/01a29050-f093-73ce-ba27-c6fe60060c1a/7css_img_example.png)

Read the following as one long sentence:

> ![The rule with an arrow to img](https://cdn.hackclub.com/01a29050-ebee-7fcb-aa1a-8d112491d8f6/7img_css_highlight.png) "For every `img` tag on the web page"

> ![The rule with arrows to its two curly brackets](https://cdn.hackclub.com/01a29050-fa43-790d-8de1-8050e2f1813e/6css_curly_braces.png) I want all the style properties inside the curly
> brackets to apply:

> ![The rule with the word width highlighted](https://cdn.hackclub.com/01a29051-019b-7db4-83b7-3fa4d9ee158d/9css_property.png) specifically, I want the width

> ![The rule with the value 50% highlighted](https://cdn.hackclub.com/01a29051-09b4-70c5-a853-92288c1c0778/8css_value.png) to be 50% of the width of the page.

**Vocabulary**

> ![The rule with an arrow to img](https://cdn.hackclub.com/01a29050-ebee-7fcb-aa1a-8d112491d8f6/7img_css_highlight.png)) `img` is called the selector, it "selects" all
> of the `img` tags and applies all of the settings inside of the curly braces

> ![The rule with arrows to its two curly brackets](https://cdn.hackclub.com/01a29050-fa43-790d-8de1-8050e2f1813e/6css_curly_braces.png) `{` `}` are called curly braces

>  the thing on the left side of the semicolon is called the `"property", in this case it is`width`

> ![The rule with the value 50% highlighted](https://cdn.hackclub.com/01a29051-09b4-70c5-a853-92288c1c0778/8css_value.png) `50%` is what's known as the `"value"`

### But what happens if I resize the page?

> ![The photo shrinks along with the page](https://cdn.hackclub.com/01a29050-f637-743c-8d0c-98363cc9e099/6resize_page.gif)

Hmm... I don't want my image to change sizes if my page changes sizes.

## Pixels

Let's change the units from a percentage to pixels.

This will now set the width of the image to always be `200px` or 200 pixels
no matter the size of the page.

> ![Changing the width to 200px](https://cdn.hackclub.com/01a2b4aa-02b4-7479-ba1c-bd6f86805b90/pixels.gif)

And if we try to resize the page:

> ![The photo keeps its size when the page is resized](https://cdn.hackclub.com/01a29050-ff2c-7f46-b775-212d21c5737b/5pixels.gif)

nothing happens.

## We've made good progress:

This is where we want to go:

> ![The goal: a centered page with a round photo, a name, a short text and three icons](https://cdn.hackclub.com/01a29050-ed98-76f6-8673-5d39de30b403/7final.png)

We're here right now:

> ![The page so far: a square photo, a name and a sentence, all on the left](https://cdn.hackclub.com/01a29050-f7ff-751c-8861-ecf21befe97e/0current.png)

## Making the image a circle

While we're working on the image, let's make it nice and rounded.

We're going to use one of the most useful tools in programming to figure out how
to do this, the great and mighty Google.

To figure out how to make an image nice and rounded, I might Google something
like, `make image circular in css`

This is the first result I get

> ![A search result about making rounded images with CSS](https://cdn.hackclub.com/01a29050-ee52-7518-85e4-aeb0fbf0f685/0rounded_image.png)


I focus on this line:

> ![A CSS rule with an arrow to border-radius: 50%](https://cdn.hackclub.com/01a29050-efdc-7e35-b34b-c3ea26115f47/7how_to_circular_highlight.png)

It seems like I just need to add

```css
border-radius: 50%;
```

Since I want this to apply my `img` tag, I add here:

> ![Typing border-radius: 50% in the CSS box](https://cdn.hackclub.com/01a29050-f30d-7099-ad06-f1a16abf03fc/6border_radius.gif)

Hey! It works!

> If you have chosen to use an image that is not square (like the one we
> provided), you may notice that your image is not a perfect circle.
> Unfortunately there is not simple way to fix this with CSS, it is easier just
> to crop your image reupload it.

Note that this was just a brief introduction to using Google to figure out
how to do something. You will be doing this _A LOT_ more of this in the
future.

## We've made more progress!

This is where we want to go:

> ![The goal: a centered page with a round photo, a name, a short text and three icons](https://cdn.hackclub.com/01a29050-ed98-76f6-8673-5d39de30b403/7final.png)

We're here right now:

> ![The page with a round photo on the left](https://cdn.hackclub.com/01a29051-11e6-7265-9c3c-efe6a1551781/5current_2.png)

Now we have to:

- Center everything
- Change the font

## Adding the body tag

We want to center everything in the entire page.

1. We can add a tag called the `body` tag.
2. Put everything inside of the body tag.
3. Now that everything is inside the body tag, if we tell the CSS to center
   the body, it will center **everything** inside of the body.

### 1. We can add a tag called the `body` tag.

> ![Typing a body tag at the top of the HTML](https://cdn.hackclub.com/01a29050-fe41-7377-a420-130f8c618313/5body.gif)

### 2. Put everything inside of the body tag.

> ![Pasting the rest of the HTML inside the body tag](https://cdn.hackclub.com/01a29051-0c4f-7465-8bce-33b5535c3148/3body_copy.gif)

### 3. Tell the CSS to center everything in the body tag.

> ![Typing a CSS rule for body that centers the text](https://cdn.hackclub.com/01a29051-1c25-7b07-b676-7e8bc741d5ba/1center.gif)

To go over the vocabulary of what we just did:

- We added the new tag, `body`
- This selects all the `body` elements on the page (there's only 1)
- And then we select the body tag and set one of it's properties, `text-align`,
  to `center`. This centers everything inside of the body tag

This is one way to center everything on the page.

This is what I added in the CSS. Again, don't copy and paste or else you won't
remember.

```css
body {
  text-align: center;
}
```

> ![The page with everything centered](https://cdn.hackclub.com/01a29050-f9e7-7114-b341-5a4c625484fb/3text-align.png)

## Changing the font

Now we also need to change the font:

We are going to use the font `Arial` (feel free to use another font as well)

Here's what it looks like after the change:

> ![The centered page in the Arial font](https://cdn.hackclub.com/01a29051-1896-74a0-a214-1d4531391e6d/1arial.png)

To go over the vocabulary of what we just did:

- We the `font-family` attribute to the `body` selector and set the value to
  `Arial`.

This changed the font for the text in the `h1` and `p` tag because they are
both inside of the `body` tag.

## Now for the final changes:

The website already looks complete but there are some things that are missing.

As an analogy, if I said the sentence "Me want apple.", you would know what I
meant but the sentence is grammatically incorrect.

In the same way, Chrome understands the code that we have written even though it
is "grammatically" incorrect. To fix it, we need to use the tags that JS Bin
initially gave us.

Let's open up a new tab and open JS Bin.

> ![Opening jsbin.com in a new tab](https://cdn.hackclub.com/01a29050-f055-72ce-862b-c8296d90a001/0jsbin.gif)

For now, I won't explain what all this code means, you can

- Google for what it means
- Or ask someone else that might know what it means

Let's

1. Copy this starter code into our current project.
2. Move the code in our `body` tag into their `body` tag.
3. Delete our old `body tag`.

### 1. Copy this starter code into our current project.

> ![Pasting the starter code above the existing HTML](https://cdn.hackclub.com/01a29050-f26f-7ae9-b2eb-f8d61a175136/0copy_template.gif)

### 2. Move the code in our `body` tag into their `body` tag.

> ![Moving the page's code into the new body tag](https://cdn.hackclub.com/01a29050-f376-7aea-b9c3-03003b7dff51/0body_cut.gif)

### 3. Delete our old `body tag`.

> ![The old body tag selected, ready to be deleted](https://cdn.hackclub.com/01a29050-fd52-7784-b05f-8e50f62eb63e/1delete_old_body.gif)

Huzzah! We did it! We're done!

## Get a link that everyone can see

Now that you're logged in, JS Bin will not "turn off" your website.

So if you get the output URL, you can share this with everyone on the
entire internet now and they will be able to see your website!

> ![JS Bin's Share menu with the page's link](https://cdn.hackclub.com/01a29050-fbcb-7257-9b5c-15fa0eda394c/0get_url.gif)

## Done!

Huzzah, we did it! You can take this URL and share it with your friends now!

> ![Three cheering minions](https://cdn.hackclub.com/01a29051-240f-7972-8a1e-f10f4944afd1/0celebrate2.gif)
