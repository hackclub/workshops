---
title: "Personal Website"
description: "Make your first website from scratch."
type: workshop
authors:
  - { name: "MaxWofford", github: "MaxWofford" }
credits:
  - { name: "jonleung", for: "the optional circular portrait styling tip", url: "https://github.com/jonleung" }
source: "https://workshops.hackclub.com/personal_website/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Websites and CSS"
languages: ["HTML", "CSS"]
difficulty: beginner
time: "45 minutes"
imported: true
last_checked: "2026-12-19"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a28fee-0027-7581-97e2-34fbed5f1763/2dino_site.png"
---

Prophet Orpheus, our mascot, is here to guide you through making your own personal website.

It will look something like this:

![dinosaur reading a book](https://cdn.hackclub.com/01a28fee-0027-7581-97e2-34fbed5f1763/2dino_site.png)

Here's the [live demo][final_live_demo] and [final code][final_code] (see `index.html` and `style.css`).

This workshop should take around 45 minutes.

[final_live_demo]: https://prophetorpheus.github.io
[final_code]: https://github.com/prophetorpheus/prophetorpheus.github.io/tree/a98ec67da2651c18890389c72f21e1ce6bf139e1

## Part I: Setup

### Getting ready to code it on Codespaces

[GitHub Codespaces](https://github.com/features/codespaces) is an online code editor. It's similar to Google Docs, but has some important features that make it much better for typing code than a regular text editor.

To get started, make a GitHub account (or login if you have one) at [https://github.com/signup](https://github.com/signup).

Then, go to [https://github.com/new](https://github.com/new). 

Name your repository `my-site` and set its visibility to **Public** so you can use GitHub Pages for free. Add a README to create the first branch, then click **Create repository**. Anyone will be able to see what you put here, so leave personal details like your home address out.

![Input fields for creating a repository](https://cdn.hackclub.com/01a28fee-0298-7197-9d49-50567c87bb95/0image.png)

Next, go to [https://github.com/codespaces/new](https://github.com/codespaces/new).

![Create codespace](https://cdn.hackclub.com/01a28fee-05ab-7573-a3b4-c088e275590f/0image.png)

Select the repository that you just created, and then click "Create codespace"

Wait a bit for the codespace to load and then you should see this:

![New codespace](https://cdn.hackclub.com/01a28fee-0853-7d4c-9e0a-8bae5fe074d6/1screenshot9.png)

Congrats! You created a codespace. This is where you will write the code for your website.

## Part II: The HTML File

### 1) The HTML file

HTML stands for Hypertext Markup Language. Every website from the New York Times to Twitch uses HTML to display content on the web.

In the Explorer, click **New File** and name it `index.html`. It should sit alongside your README.

![Create index.html](https://cdn.hackclub.com/01a28fee-0ab1-7246-9cfc-542dc799bc21/0screenshot_new_file.png)

**Type**, in the `index.html` file, the following code. **DO NOT COPY AND PASTE.**

```html
<!DOCTYPE html>
<html>
  <head> </head>
  <body></body>
</html>
```

This structure is common to all HTML pages. In fact, you can take a look for yourself! Just right click on any web page, including this one, and click "View page source" (sometimes called "Inspect" depending on your browser) to see what's going on behind the scenes. You'll find each of these elements on every page – the doctype, and an HTML tag wrapped around a head and body.

<!-- Source https://developers.google.com/web/tools/chrome-devtools/inspect-styles/imgs/elements-panel.png -->

![Inspect element panel containing html and css styles for a website](https://cdn.hackclub.com/01a28fee-0cdb-7e12-98e6-6080df3b4f80/3elements-panel.png)

**Before proceeding, we'll briefly go over what our template means.**

HTML works by storing information inside tags. `<html></html>` is an example of one such tag. Inside `<html></html>`, we've placed two other sets of tags: `<head></head>` (which wraps around the "head") and `<body></body>` (which wraps around the "body"). The body holds everything you would see in the actual tab/window when you open the page, while the head conveys information about the page to the browser.

`<!DOCTYPE html>` tells the browser what version of HTML to expect. Since it is a language, HTML is constantly growing and updating, so there are multiple versions. In our case, we are going to use HTML5, the latest version.

### 2) Previewing the Page

Let's check out what our HTML file looks like in Live Preview!

To do this, click on the extensions button in the left pane

![Left pane](https://cdn.hackclub.com/01a28fee-0f5f-7df9-9992-173ce844a131/0screenshot_extensions.png)

Then, search for `Live Server` and click Install

![Searching for extension](https://cdn.hackclub.com/01a28fee-11aa-74f3-8203-0eb87ab47559/0screenshot2.png)

Then, go to the files again (Click on the first button in the left pane) and click `Go Live!` in the status bar

![Status bar](https://cdn.hackclub.com/01a28fee-13e1-79f8-b7e7-dca50459f379/0screenshot3.png)

A new tab should open with your page!

Every time you save (`Ctrl+S`) your page the live preview will update.

### 2.1) (Optional) Preview the page in the editor

Press `F1` and type `Simple Browser`

![Command Palete](https://cdn.hackclub.com/01a28fee-1636-73da-9e0e-a2e8e52b8d05/0screenshot4.png)

Press enter and input the link of the new tab that opened in the previous step and press enter again

You should now have the preview alongside the editor!

![Preview in editor](https://cdn.hackclub.com/01a28fee-1934-799b-8a5f-24aa4ca9881c/0screenshot5.png)

### 3) Adding Text to the Body

As you can see, the page is blank. This is because we haven't added anything to the `body` section yet. Let's add some content!

As mentioned before, all information is wrapped in tags. Tags are predefined in the language; think of them as the words in the language. For text, HTML provides a number of tags to store text. We'll be using two of the most basic ones: the h1 tag (`<h1>`) and the paragraph tag (`<p>`). The h1 tag is the first in a series of heading tags, with `h1` being the highest ranking, and `h6` being the lowest ranking. Just as with the other tags, you can place information within these tags by surrounding your content with an opening and closing tag.

Go ahead and add your name in a heading tag, and your description in a paragraph tag, in between the opening (`<body>`) and closing (`</body>`) tags. Here is Prophet Orpheus's name and description:

```html
<!DOCTYPE html>
<html>
  <head> </head>
  <body>
    <h1>Prophet Orpheus</h1>
    <p>Coder Dino Will code for food</p>
  </body>
</html>
```

If your description was a few paragraphs, or had line breaks, you may have noticed that one `<p></p>` doesn't quite cut it. Adding extra blank lines or spaces between words in HTML does not change the spacing of the content. We can solve this by placing each paragraph in its own `<p></p>`.

```html
<!DOCTYPE html>
<html>
  <head> </head>
  <body>
    <h1>Prophet Orpheus</h1>
    <p>Coder Dino</p>
    <p>Will code for food</p>
  </body>
</html>
```

Save your `index.html` and look at the Live Preview. Yay!

### 4) Adding Images to the Body

Pick a picture you have permission to use. You can drag your own image into the Explorer and use its filename as the source, or follow along with Prophet Orpheus below. Use `alt` to describe the image for readers who can’t see it.

Images are included in HTML via the image tag, or `<img>`. The image tag has an attribute called `src`, which will hold the _source_ URL of the image you want to display. As an example, if I were to add this picture of Prophet Orpheus, I would right click it and get the source URL, which in this case is https://github.com/hackclub/dinosaurs/raw/main/smart_dinosaur_docs.png, and put it in an image tag like so:

```html
<img
  src="https://github.com/hackclub/dinosaurs/raw/main/smart_dinosaur_docs.png"
  alt="Prophet Orpheus reading a book"
/>
```

You may have noticed that the image tag doesn't have a closing tag like `<h1></h1>` or `<body></body>`. That's because it is a [void element](https://www.w3.org/TR/html-markup/syntax.html#syntax-elements), meaning that it doesn't have any contents.

Go ahead and add this into your `index.html` now. I put my picture before my heading, and my code looks like this:

```html
<!DOCTYPE html>
<html>
  <head> </head>
  <body>
    <img
      src="https://github.com/hackclub/dinosaurs/raw/main/smart_dinosaur_docs.png"
      alt="Prophet Orpheus reading a book"
    />
    <h1>Prophet Orpheus</h1>
    <p>Coder Dino</p>
    <p>Will code for food</p>
  </body>
</html>
```

![dinosaur reading a book and text describing it below](https://cdn.hackclub.com/01a28fee-1b93-76cc-8e9d-82d0219ede7e/2no_css.png)

Remember, you need to **save** your program every time you want to see your updated website.

Though our website has some text on it and exists on the _internet_, we're not done. Our webpage is fully functional, but needs a little help in the look-and-feel department. Fret not. CSS will allow you to manipulate the styling of your page in all your needs.

## Part III: The CSS File

So what is CSS? CSS, also known as Cascading Style Sheets, is a language used for styling the tags (or "elements") on a web page.

While HTML oversees the content and the way it's structured, CSS is how you'll specify how you'd like your content to look—with it you can set things like colors, spacing, and more.

### 1) Using CSS

Create a `style.css` file like you created `index.html`. This is called an external style sheet because the CSS file is external to the HTML file (i.e., the stylesheet is not inside the HTML file).

Although we have a CSS file now, until we explicitly tell the HTML file to use the CSS file, it will not use it. We must explicitly link the CSS file in the HTML. We'll do this by typing the following into the head of `index.html` (between `<head>` and `</head>`), because the head is where we tell information about the page to the browser.

```html
<link rel="stylesheet" href="style.css" />
```

`<link />` is the link tag, which describes relationships between the current file (in this case, `index.html`), and some external file (`style.css`). In our example, `rel="stylesheet"` specifies what this relationship is, i.e., that `style.css` is a stylesheet, and `href` (hypertext reference) specifies where the file can be found (in this case, it's just the filename `style.css`). The link tag, similar to the image tag, is a self-closing tag, once again denoted by the `/` that precedes the `>`.

While you’re in the head, give your tab a title and set the viewport so the text is easy to read on phones. Our HTML file now looks like so:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Prophet Orpheus</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <img
      src="https://github.com/hackclub/dinosaurs/raw/main/smart_dinosaur_docs.png"
      alt="Prophet Orpheus reading a book"
    />
    <h1>Prophet Orpheus</h1>
    <p>Coder Dino</p>
    <p>Will code for food</p>
  </body>
</html>
```

### 2) Adding Styles to the Stylesheet

Now that we've linked our CSS file to our HTML file, let's write some CSS to resize the image.

Open up `style.css` and type the following:

```css
img {
  width: 200px;
}
```

A CSS stylesheet contains "rules," each of which consists of a selector, and attributes and values within brackets, known as a "declaration block".

In our case, the selector is `img`. This merely selects all image tags (and thus, all images). The rule then says to set the `width` (width) of all things selected (in our case, all the images) to `200px`. `px` refers to pixels, which are a unit of measurement on the screen. When this rule is applied, all the images on our page will have a width of 200 pixels.

If you want a square portrait to appear as a circle, add a class to that image so other images stay unchanged:

```html
<img
  class="profile-photo"
  src="https://github.com/hackclub/dinosaurs/raw/main/smart_dinosaur_docs.png"
  alt="Prophet Orpheus reading a book"
/>
```

Then add this rule to `style.css`:

```css
.profile-photo {
  width: 200px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 50%;
}
```

`border-radius: 50%` rounds the image into a circle. `object-fit: cover` crops the image to fill the square without stretching it. This tip is adapted from [jonleung's retired Portfolio workshop](https://workshops.hackclub.com/portfolio/) under the same CC BY-SA 4.0 license.

Next, we're going to center-align the entire body section.

We'll add

```css
body {
  text-align: center;
}
```

As with resizing the image, this rule specifies that every `body` tag should have a `text-align` attribute of `center`. This centers everything on our page because all of the content in our HTML file is written inside the body tag.

Now let's change the font of our text. We'll add another attribute, `font-family`, to the `body` rule, and set the value to `"Arial"`. Now it will look like this:

```css
body {
  text-align: center;
  font-family: 'Arial';
}
```

You can take this even further by adding a bit of color to the page! The attribute `color` **(spelled without a u)** allows you to set the text color, and `background-color` allows you to set a background color. You can find a list of supported color names over at [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/named-color). Keep in mind that it's a good idea to pick a combination of colors that will keep the text readable.

```css
body {
  text-align: center;
  font-family: 'Arial';
  background: azure;
  color: purple;
}
```

Now be sure to **save** to get the most recent version of your website. Ah, it is truly beautiful to behold.

![Children celebrating](https://cdn.hackclub.com/01a28fee-1dd4-7cb1-8408-0c581e1e5c49/0celebrate_harry_potter.gif)

## Part IV: Publishing

Right now only you can see your website. Let's fix that!

Save both files, then click **Source Control** (the branching icon) in the left sidebar.

![Left pane](https://cdn.hackclub.com/01a28fee-2096-78bd-898d-9265a9f6d737/0screenshot_git.png)

Under **Changes**, click the `+` beside `index.html` and `style.css` to stage them. Write a commit message like “Build my first website” and click **Commit**.

![Git panel](https://cdn.hackclub.com/01a28fee-22d8-76a2-ae17-57b7213443f3/0screenshot6.png)

That saves a snapshot in your codespace. To send it to GitHub, click **Sync Changes** and confirm, or open the **…** menu in Source Control and choose **Push**.

Open the repository on GitHub and check that `index.html` and `style.css` appear on your branch. Under **Settings → Pages**, choose **Deploy from a branch** as the source. Pick that branch (usually `main`) and `/ (root)`, then click **Save**. [GitHub’s Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) show where to find each setting.

![GitHub settings](https://cdn.hackclub.com/01a28fee-277d-708c-871d-3f4b11bd08d9/0screenshot_2024-04-18_at_15.55.28.png)

Give GitHub a few minutes to build the site. Refresh **Settings → Pages** and click **Visit site**. If you named the repository `my-site`, your address will look like `https://USERNAME.github.io/my-site/`. Open it in a private window to check that your picture and styles load without signing in.

### Publishing changes

Change a line of text and save. Stage the changed file, **Commit**, then **Sync Changes** or **Push** again. GitHub Pages rebuilds automatically. You can follow the build in the repository’s **Actions** tab.

![Two people singing and moving side to side in a car](https://cdn.hackclub.com/01a28fee-2c45-7271-9e01-ca6322ed0242/1celebrate_rush_hour.gif)

## Part V: Hacking

In this section, your challenge is to add additional features to your website to make it your own!

Want to use a different font? Google it!  
Want to add more pictures? Google it!  
Want to add more text? Your entire life story? Background image? Background music? Video? More pages? Google it!

A good way to get ideas for what to add to your website is to look at other people's websites. Find a website that you like, either from the below list or from somewhere else on the internet, pick one aspect of that website that you would like on your own website, and Google for ways to make it happen!

**Websites Made by Other Hack Club Hackers:**

- [Kognise](https://kognise.dev/)
- [Celeste](https://celeste.exposed/)
- [Sarthak Mohanty](https://sarthakmohanty.me/)
- [Kat Huang](https://katmh.com)
- [Theo Bleier](https://tmb.sh/)
- [Megan Cui](https://megancui.com/)
- [Matthew Stanciu](https://matthewstanciu.me/)
- [Sophie Huang](https://sohuang.github.io/)
- [Jevin Sidhu](http://jevinsidhu.com/)
- [Sam Poder](http://sampoder.com/)
- [Nisarga Adhikary](https://nisarga.me)

**Websites Made by Professionals:**

- [Melody Starling](https://melody.dev/)
- [Eel Slap](http://eelslap.com)
- [Alice Lee](http://byalicelee.com)
- [Lynn Fisher](https://lynnandtonic.com)
- [Tatiana Mac](https://tatianamac.com)
- [Mina Markham](http://mina.codes/)
- [Robb Owen](https://robbowen.digital)

### Additional Resources

These are some additional resources that you can use to make your site even better!

- [HTML Dog](http://www.htmldog.com/guides/html/beginner/): _Very beginner focused. If you're not sure which one to choose, pick this one._
  - If you also want to learn more about how to style your website with CSS, check out their [CSS tutorial](https://www.htmldog.com/guides/css/beginner/).
- [Free Code Camp](https://www.freecodecamp.org/learn/): _Interactive and very methodical._
- [Treehouse](https://teamtreehouse.com/library/html/introduction/): _Their videos are extremely comprehensive and thorough._

## Part VI: Sharing with the Community

Now that you have finished building a website, you should share your beautiful creation—because your site is on the internet, you can share it with anyone who is also online! Remember, it's as easy as giving them your URL!
