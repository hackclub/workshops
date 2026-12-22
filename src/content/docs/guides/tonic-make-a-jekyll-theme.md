---
title: "Make Your Own Jekyll Theme"
description: "Build a Jekyll theme with layouts, includes and Sass, then publish it as a gem and on GitHub Pages."
type: guide
authors:
  - { name: "sporeball" }
  - { name: "reemlifa" }
  - { name: "MathiasDPX" }
source: "https://github.com/hackclub/tonic/tree/main/learn/tasks"
topics: [Web]
languages: ["HTML", "CSS", "Ruby"]
difficulty: beginner
time: "3 hours"
finish: false
imported: true
license: "MIT"
---

In this guide you will build your own Jekyll theme, from an empty repository to a published site. It starts from the [tonic-starter](https://github.com/hackclub/tonic-starter) template.

## GitHub setup

...we'll need a place for your Jekyll theme to live!

We're going to use a website called **GitHub** for this.

Have you heard of **GitHub** before?

You really only need to remember two things about GitHub.

![manufacturetocat](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/manufacturetocat.png)

First, it lets you _share_ your code with others and second, it lets you keep track of all the _changes_ you've made to your code over time!

Also, using GitHub will make it really easy for people to use your Jekyll theme on their site.

Go to [GitHub](https://github.com) and **sign in**, or **sign up** if you don't have an account yet.

We're going to create a **new repository** to store your Jekyll theme in.

We'll be using a _template repository_ called **tonic-starter** as a baseline.

![public template](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/public_template.png)

Let's visit the [tonic-starter](https://github.com/hackclub/tonic-starter) repository now.

Now, click **"Use this template"**, then click **"Create a new repository"**.

![use this template](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/use_this_template.png)

Make sure that _you're the owner_, then give your new repository a _fun name_.

![repository name](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/repository_name.png)

Don't just call it **"my-theme"**, like I've done here!

Make sure the repository is set to **Public** so anyone can see it...

![repository visibility](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/repository_visibility.png)

Then, click **"Create repository"**!

![create repository](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/create_repository.png)

Each time you upload changes to GitHub, your repository gains one **commit**.

To accomplish this, I'd like to have you create a **codespace**.

This is a feature provided by GitHub that lets you develop your theme completely online.

If you know what you're doing, it's possible to push commits without one...

However, I **strongly recommend** that you set one up!

It'll make installing Jekyll and other required tools **much easier**.

If you aren't allowed to download things on your computer, it might even be your only option!

So, how do you create a codespace?

You'll want to go to your repository and click **"Code"**.

![code button](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/code_button.png)

Click **"Codespaces"**, then click **"Create codespace on main"**.

![create codespace on main](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/create_codespace_on_main.png)

This will open a fresh codespace in a new tab!

It'll take a couple of minutes to set itself up for the first time but as soon as you see something like this, that means it's all done!

![shell prompt](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/shell_prompt.png)

Let's go to your repository and create a codespace now.

I'll show you how to push a commit from your codespace in a little while.

## Jekyll setup

This task will be an easy one!

Now that you've set up the Tonic starter and created a codespace the last thing we need to do before we begin is install **Jekyll**!

Jekyll is based on a programming language called **Ruby**.

If you wanted to work on your theme offline, you'd have to install Ruby yourself first which can be a little tricky!

Luckily, your codespace already has it installed!

Let's go to your codespace now.

To install Jekyll, we'll need to run a couple of commands in your codespace's **terminal**.

All you need to do is click on the **Terminal** tab in your codespace...

![terminal tab](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/terminal_tab.png)

...type in this command, and press **Enter**.

```
sudo gem install bundler jekyll
```

This will install both **Jekyll** and a tool called **Bundler** which is needed by the codespace.

After a minute or two, you'll see a line that reads _"Successfully installed jekyll-4.4.1".

That means Jekyll is ready to use!

To see what the Tonic starter looks like, type in this command.

```
bundle exec jekyll serve --watch
```

This is the command you'll use every time you want to see your theme in action!

The **--watch** flag will allow you to see your changes every time you refresh the page.

If you're crafty, you'll have seen this popup in the bottom right corner.

![application is available](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/application_is_available.png)

If you missed that, there's another way to see what the popup is talking about.

Click on the **Ports** tab, and find the port labeled **4000**.

![ports tab](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/ports_tab.png)

Right-click on the **forwarded address**, then choose **Open in Browser**.

![forwarded address](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/forwarded_address.png)

The end result should be...

![tonic starter](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/tonic_starter.png)

Well, that's not very exciting, is it?

Don't worry, though - in a little while I'll teach you how to make it look amazing!

## Your first page

Now that you've installed Jekyll it's time to give your Jekyll theme a front page!

In the next section, you'll use **HTML** and **CSS** to start building your theme.

However, when other people use your theme, they create pages using a language called **Markdown**.

So, it's important that you learn about it, too!

Markdown is known for its simplicity.

![markdown paragraph](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/markdown_paragraph.png)

In fact, you don't need any extra symbols to write most of the content on a page!

However, there are a few symbols that you need to know about.

You can make text **bold** by adding two asterisks on either side...

![markdown bold](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/markdown_bold.png)

...and make text _italic_ by adding one asterisk on either side.

![markdown italic](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/markdown_italic.png)

Headings can be added to a page using up to 6 **#**'s before a line of text...

![markdown headings](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/markdown_headings.png)

...and links to other pages can be added by combining parentheses and square brackets.

![markdown link](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/markdown_link.png)

Finally, there's the **front matter block**.

![empty front matter block](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/empty_front_matter_block.png)

You can see one of these in the **index.md** file in your codespace.

The front matter block is completely unique to Jekyll, and allows you to _configure_ a page.

For example, if you wanted to set a page's title or layout, you'd do it here.

I'd like you to update the **index.md** file in your codespace.

This is the file that Jekyll will show as the front page of your whole theme!

So, you should update this file with information about it.

Whether you're making something light, dark, or space-themed the **index.md** file is where you need to tell that to the world!

This is what that file looks like now.

![tonic starter index](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/tonic_starter_index.png)

Let me show you an example of what I'd like you to do to it!

First, update it to use the name of your theme, instead of **tonic-starter**.

![tonic starter index 2](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/tonic_starter_index_2.png)

Then, add a sentence or two describing what your theme is going to look like.

![tonic starter index 3](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/tonic_starter_index_3.png)

Finally, add the line **title: Home** inside the front matter block!

![tonic starter index 4](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/tonic_starter_index_4.png)

This line won't have any effect for now, but it will be important in a little bit.

Do you see this icon on the left side of the codespace?

![source control icon](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/source_control_icon.png)

It's the icon for **Source Control** and it allows you to upload the changes you make to your theme!

If you click on it, you should see something like this.

![source control](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/source_control.png)

You'll want to write a short message describing the changes you made...

![source control with message](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/source_control_with_message.png)

Then, click **"Commit"**!

The first time you do this, you'll get a warning about staged changes.

![no staged changes](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/no_staged_changes.png)

The easiest thing to do is just click **"Always"**.

That way, every time you click **"Commit"**...

it'll add **all** of the changes that you made automatically.

Finally, the **"Commit"** button will be replaced with **"Sync Changes"**.

![sync changes](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/sync_changes.png)

Click on it, and you'll get another warning.

![pull and push](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/pull_and_push.png)

This time, click **"OK, Don't Show Again"**.

Now, your commit is pushed and anybody will be able to see the changes you made in the history!

If you look towards the bottom half of the screen...

![source control graph](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/source_control_graph.png)

...you'll see a section labeled **"Graph"**.

Right-click on your new commit, then click **"Open on GitHub"** to get the link to it!

## The config file

So, you've created a codespace and set up Jekyll inside of it.

At this point, you're probably wondering something...

**How is a Jekyll theme actually built?**

This is the section of the task list where we'll find out.

The Tonic starter is purposely missing several key parts of a complete Jekyll theme.

Before I teach you how to add them, however...

I should teach you about the one key part that's already there!

In your codespace, there's a file called `_config.yml`.

![config yml](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/config_yml.png)

Jekyll uses this file to apply settings to your entire theme.

Let's look inside!

The Tonic starter config includes four keys: **title**, **description**, **encoding**, and **exclude**.

![config yml contents](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/config_yml_contents.png)

**title** and **description** are self-explanatory.

**encoding** should always be set to **utf-8**.

Finally, **exclude** takes a list of files which should not be included when the site is served.

If you look in the `_site` folder, you'll notice that the only file inside is **index.html**.

![site contents](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/site_contents.png)

That means when you bring it online with **jekyll serve**, none of the other files will be accessible.

There's something wrong with your `_config.yml` file right now.

![config yml contents](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/config_yml_contents.png)

The title still says **"tonic-starter"**, and the description is empty!

Let's update the `_config.yml` file to use your theme's name, and add a short description inside the quotes.

Remember to commit your changes, too!

First, every time you change the `_config.yml` file, you'll have to **fully restart Jekyll** to see the changes.

That means pressing **Control+C** in the terminal and running **bundle exec jekyll serve --watch** again.

Second, you can add your own options to the `_config.yml` file!

For example, you might want to add an option to allow people to use a dark mode provided by your theme.

![enable dark theme](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/enable_dark_theme.png)

This is not part of Jekyll by default - you'd have to write the code to make this happen yourself!

I'll show you how to do that later on.

Lastly, any option in the `_config.yml` file can be **overwritten** by a site that uses it.

![footer](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/footer.png)

For example, look at this **footer** option from the **nimmoi** theme, by sporeball.

On nimmoi's website, the footer links to _sporeball_'s website, since she's the one who made it but if you wanted to use nimmoi on your own site, you could use your own `_config.yml` file to change it.

## Layouts

Earlier, I mentioned that you would be using **HTML** to create your theme.

But what is it, and what is it actually used for?

**HTML** is the language that websites are made of.

![html5](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/html5.png)

If you think of a website like a building, then HTML is like the foundation!

It may not look that pretty, but you can't build your site without it.

HTML uses _tags_ to place content on a webpage.

![html p](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/html_p.png)

Each tag has an opening part, some content, and a closing part.

Tags are allowed to contain other tags, like this...

![html body](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/html_body.png)

...and if you build up enough of them, you get a complete page!

![html](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/html.png)

When you write individual pages using **Markdown**, like I showed you earlier...

Jekyll has to convert them into HTML before it can show you the contents of the page.

In order to tell Jekyll how to make that conversion, you use what's called a **layout**!

All of your theme's layouts live in a folder called `_layouts`.

![layouts folder](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/layouts_folder.png)

The Tonic starter doesn't include this folder, so you'll have to create it yourself.

You can create a new folder in your codespace by right-clicking underneath **tonic-starter.gemspec** then clicking **"New Folder..."**.

Let's open your codespace and create the `_layouts` folder now.

Creating a layout is as simple as adding a **.html** file to the `_layouts` folder.

To allow for different types of content, your theme can have as many layouts as you want.

For now, though, let's right-click on the `_layouts` folder and create just one file called **default.html**.

Here's the code I'd like you to put inside of it.

```
<html>
  <body>

  </body>
</html>
```

This creates an HTML page with nothing in it except a **body** to hold the contents.

But wait... how do we actually add our content?

There's a special keyword for that: `{{ content }}`.

```
{{ content }}
```

This comes from a language called **Liquid**, which you'll learn about later.

Add it inside the **body** tag, and Jekyll will fill in the content for each page automatically!

I'll show you how to expand upon this layout in a little while.

For now, let's use it on your theme's front page!

All you need to do is open **index.md** and add this line inside the front matter block.

```
layout: default
```

After all of these changes, your theme will still look exactly the same.

However, these changes will be helpful to us later on!

## Includes

In the last task, I showed you how to add a basic layout to your Jekyll theme using HTML.

As you add more features, however, that layout will become more difficult to manage.

Let's say you wanted to add some navigation to your theme, like in sporeball's theme **lifeblood**.

![lifeblood navigation](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/lifeblood_navigation.png)

Wouldn't it be nice if you could split things up and keep all the navigation code in its own file?

That way, the main layout file could stay nice and clean.

Luckily, Jekyll has a feature called **includes** that allows you to do exactly that!

All of your theme's includes live in a folder called `_includes`.

![includes folder](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/includes_folder.png)

Similar to layouts, you create an include by adding a **.html** file to this folder and you can have as many of them as you want.

This time, however, the files don't have to be full pages!

Let's open your codespace and create the `_includes` folder now.

We're going to make an include for the HTML **head** tag.

Rather than containing content you can see, like the **body** tag the **head** tag allows you to _configure_ a page using settings you can't always see.

It's sort of like HTML's version of the `_config.yml` file!

Let's create a file inside the `_includes` folder called **head.html**.

Here's the code I'd like you to put inside of it.

```
<head>
  <title>{{ page.title }} | {{ site.title }}</title>
  
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
```

The first line inside the head tag uses some keywords from Liquid to fill in the page title and the next two lines contain some settings that are used on almost every website.

In particular, the last line will help your Jekyll theme look good on both desktop and mobile devices.

Next, open **default.html** in the `_layouts` folder, and add this code on a new line above the **body** tag.

```
{% include head.html %}
```

Now, when you run **jekyll serve**, the page will still look the same...

![my theme](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/my_theme.png)

...but the title of the page will change, to match what we put in the include!

![title](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/title.png)

## Sass

This task is a difficult one, but I promise it'll be worth it!

You've probably noticed that your theme looks a little... plain.

![my theme](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/my_theme.png)

Every other website out there has a style that makes it unique...

But right now, your theme has no style at all!

This is the task where you'll learn to change that.

The language that styles are made of is called **CSS**.

![css](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/css.png)

CSS uses _style rules_ to determine how a webpage should look.

![css rule](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/css_rule.png)

Each style rule has a _selector_ and some _properties_ and if you build up enough of them, you can make your website look however you want!

Jekyll supports CSS out of the box, of course but it also supports another language called **Sass**.

**Sass** describes itself as a _"CSS extension language"_.

![sass](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/sass.png)

It adds a few features on top of CSS to improve the code you're able to write.

So, I'm going to teach you how to use Sass for your Jekyll theme instead!

Don't worry - if you know CSS already, it's not too big of a change.

All of your theme's Sass code lives in a folder called `_sass`.

This is the last main folder you'll create that starts with an underscore!

Let's open your codespace and create the `_sass` folder now.

Each **.scss** file in the `_sass` folder is understood to be a single **partial**.

That means they each contain _one part_ of the styles for your site.

For example, you could have one partial for basic styles, one for text, and one for other elements.

Let's add a file to the `_sass` folder called **base.scss**.

Here's the code I'd like you to put inside of it.

```
body {
  background-color: #fff;
  font-family: sans-serif;
  margin: auto;
  max-width: 70ch;
  color: #000;
}
```

This is a single CSS rule that changes five properties on the **body** tag.

The first two properties set a background color and a nicer font for the body and the next two provide a simple way to center the contents of the page.

Finally, the last property sets a text color for the body.

To tell Jekyll to apply this style rule, we'll need to make changes in two more places.

First, we need to create another **.scss** file to _import_ the partial.

Let's make a new folder called **assets**.

Inside, create a new **.scss** file with the _same name as your theme._

![my theme scss](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/my_theme_scss.png)

This is the code I'd like you to put inside that file.

```
---
---

@import "base.scss";
```

All it does is import the partial that we added to the `_sass` folder.

From now on, you might see an error coming from this new file.

![scss error](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/scss_error.png)

Don't worry - this error can be safely ignored!

Because the file has a front matter block inside, Jekyll will know what to do with it.

Lastly, we need to tell Jekyll to actually use the styles that we added!

Let's go to the **head.html** file in the `_includes` folder and add a **link** tag inside the **head** tag.

Here's an example of what that tag should look like.

```
<link rel="stylesheet" href="{{ '/assets/my-theme.css' | relative_url }}">
```

It uses some Liquid keywords in the **href** to make sure Jekyll uses the right file location.

Be careful - you'll need to change the **"my-theme.css"** part to match what you named your file!

Now, if you run **jekyll serve**, you should see something like this!

![styled index md](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/styled_index_md.png)

Doesn't that look a lot nicer?

There's only one problem that I can see...

The colors are still the same!

I'd like you to go back to the **base.scss** file in the `_sass` folder and change the colors.

For each color code, if you click on the square next to it...

![background color](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/background_color.png)

...it'll open up a _color picker!_

![color picker](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/color_picker.png)

Pick whichever colors you want - just make sure you can still read the text!

Going forward, the example theme I'll be showing you will be pink!

![pink index md](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/pink_index_md.png)

Now that you know the basics of Sass, I'd like to see you do some more with it.

Maybe you could add a subtle _background image_ to the **body** or replace the solid color with a _gradient_.

You could use a site like **Google Fonts** to find a more exciting font than _sans-serif_ or add variables in a **:root** rule to provide a dark theme for users who prefer it.

If you already have a website, maybe you could make your theme look like that instead?

Or you could do all of these things and more!

The point is to go further, _do some research_, and make something you're **really proud of.**

The choice is yours. This step is optional, but **highly recommended!**

Just remember to keep pushing commits to your repository as you work.

## The README file

You've come so far in building your Jekyll theme!

At this point, you probably want to share it with the world...

**But how will people know what your theme is about?**

That's where a great README file comes in!

Right now, your GitHub repository probably has a pretty basic README.md file.

But we can make it so much better by adding information that helps people understand and use your theme!

A good README should tell people what your theme does, how to install it, and how to use it.

Let's think about what to include!

Your README should have a clear **title**, a **description** of what makes your theme special a **features** list showing off what you've built and **installation instructions** so people can actually use it!

Now, go ahead and update your README.md file with all this information.

Make it personal! Tell people what inspired your theme and what makes it unique.

Include screenshots if you can - people love to see what they're getting!

Don't forget to commit your changes when you're done!

Here are some pro tips for making your README even better!

First, use **badges** to show things like license type, gem version, or build status.

You can create these easily with services like shields.io!

Second, organize your content with clear headings and sections.

People should be able to quickly find installation instructions, usage examples, and contribution guidelines.

Third, don't forget to include a license section!

Most Jekyll themes use the MIT license, which is very permissive.

Finally, consider adding a **Contributing** section to welcome other developers.

You never know - someone might want to help improve your theme!

## Gems

So, you've built an amazing Jekyll theme and shared it on GitHub.

But at this point, you're probably wondering something...

**How do I make it easy for others to actually use my theme?**

This is where RubyGems comes to the rescue!

RubyGems is the package manager for Ruby, and Jekyll themes can be published as gems.

Instead of making people download and copy files...

They can just add one line to their Gemfile and run **bundle install**!

To publish your theme as a gem, you'll need a **.gemspec** file in your repository root.

This file tells RubyGems everything it needs to know about your theme.

Let's create one!

A basic gemspec includes your theme name, version, description, author info, and which files to include.

The most important parts are the **files** list and the `add_runtime_dependency` for Jekyll.

Make sure to exclude development files like **.git**, `node_modules`, and any build artifacts!

You should also set a proper **homepage** URL pointing to your GitHub repository.

Once you have your gemspec file ready, there's one more step...

Now you need to create an account on **rubygems.org** and get your API key.

Once you have that, you can build and push your gem with just two commands:

`gem build your-theme-name.gemspec` and `gem push your-theme-name-*.gem`

Let's set up your gemspec file and publish your first version!

Create a **.gemspec** file for your theme, then let me know when you've done that.

Before we wrap up, here are three important tips for gem publishing:

First, always test your gem locally before publishing by running **gem build** and **gem install** with the generated **.gem** file.

Second, use semantic versioning - start with **0.1.0** and increment appropriately for bug fixes, features, and breaking changes.

Third, consider adding a `_sass` folder and proper file organization to make your gem more professional!

Remember, once your gem is published, people can install your theme by adding it to their Gemfile:

**gem "your-theme-name"** - just like that!

They'll also need to update their `_config.yml` to set **theme: your-theme-name** and then run **bundle install** to get everything set up automatically.

Congratulations - you're now ready to share your theme with the world!

## GitHub Pages

After making this beautiful theme, you may want to show it to the world

To get millions and millions of downloads

The best way to showcase a theme is with a demo!

But you don't want to let Jekyll run 24/7 just to show it

That's where GitHub Pages comes to save you

It lets you host a static website on their domain for free

The thing is that you don't have control over how it will look on the user's end

Because they have a [whitelist](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll#themes) for what we can use

But don't worry, GitHub also has a wonderful tool called  Workflows!

Instead of letting GitHub build our site, we'll do it ourself

First, we'll need to create a file named 'jekyll.yml' inside '.github/workflows' that you also need to make

Now, let's write our workflow

```
name: Deploy Jekyll site to Pages

on:
  push:
    branches: ["main"]

  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v5

      - name: Setup Ruby
        uses: ruby/setup-ruby@v1.263.0
        with:
          ruby-version: '3.4'
          bundler-cache: true
          cache-version: 0

      - name: Setup Pages
        id: pages
        uses: actions/configure-pages@v5

      - name: Build with Jekyll
        run: bundle exec jekyll build --baseurl "${{ steps.pages.outputs.base_path }}"
        env:
          JEKYLL_ENV: production

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4

```

We now build our site ourselves without GitHub restrictions ⛓️‍💥

We just need to tell GitHub to use our workflow, which is even easier

Just go back to your GitHub repository and straight to Settings

In the Pages section, just change 'Deploy from a branch' to 'GitHub Actions'

![github pages workflow](https://raw.githubusercontent.com/hackclub/tonic/main/assets/img/github_pages_workflow.png)

After waiting a bit for your site to deploy...

You can go to https://username.github.io/repo and see your beautiful site
