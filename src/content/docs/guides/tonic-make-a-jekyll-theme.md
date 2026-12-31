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
ysws: tonic
difficulty: beginner
time: "2 hours"
finish: false
imported: true
license: MIT
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e792-797f-b5f8-b335e14d3978/tonic-make-a-jekyll-theme.png"
---

In this guide you will build your own Jekyll theme, from a starter repository to a published site. It starts from the [tonic-starter](https://github.com/hackclub/tonic-starter) template.

## GitHub setup

First, we'll need a place for your Jekyll theme to live!

We're going to use a website called **GitHub** for this.

You really only need to remember two things about GitHub.

![manufacturetocat](https://cdn.hackclub.com/01a2b5bd-b0a4-7c23-8c49-69ba02d42b3f/manufacturetocat.png)

First, it lets you _share_ your code with others and second, it lets you keep track of all the _changes_ you've made to your code over time!

Also, using GitHub will make it really easy for people to use your Jekyll theme on their site.

Go to [GitHub](https://github.com) and **sign in**, or **sign up** if you don't have an account yet.

We're going to create a **new repository** to store your Jekyll theme in.

We'll be using a _template repository_ called **tonic-starter** as a baseline.

![public template](https://cdn.hackclub.com/01a2b5bd-b147-743e-9b1a-81c6c3effc9a/public_template.png)

Let's visit the [tonic-starter](https://github.com/hackclub/tonic-starter) repository now.

Now, click **"Use this template"**, then click **"Create a new repository"**.

![use this template](https://cdn.hackclub.com/01a2b5bd-b1dd-7a08-928e-77a22a442de4/use_this_template.png)

Make sure that _you're the owner_, then give your new repository a _fun name_.

![repository name](https://cdn.hackclub.com/01a2b5bd-b26a-728d-9ea2-740193d32eb9/repository_name.png)

Don't just call it **"my-theme"**, like I've done here!

Make sure the repository is set to **Public** so anyone can see it...

![repository visibility](https://cdn.hackclub.com/01a2b5bd-b32d-77c1-ab2a-0d3f5b5ee18a/repository_visibility.png)

Then, click **"Create repository"**!

![create repository](https://cdn.hackclub.com/01a2b5bd-b3ca-7bdd-b809-c0bd1604aba1/create_repository.png)

A **commit** saves a snapshot. Pushing sends your commits to GitHub.

We'll edit the theme in a **codespace**, GitHub's online development environment. You can also clone the repository and [install Jekyll locally](https://jekyllrb.com/docs/installation/).

So, how do you create a codespace?

You'll want to go to your repository and click **"Code"**.

![code button](https://cdn.hackclub.com/01a2b5bd-b44e-71a4-9f08-f5a2e821c59d/code_button.png)

Click **"Codespaces"**, then click **"Create codespace on main"**.

![create codespace on main](https://cdn.hackclub.com/01a2b5bd-b501-7606-a89b-b6a4467d9912/create_codespace_on_main.png)

This will open a fresh codespace in a new tab!

It'll take a couple of minutes to set itself up for the first time but as soon as you see something like this, that means it's all done!

![shell prompt](https://cdn.hackclub.com/01a2b5bd-b5ae-710c-92de-f5db0c9566e9/shell_prompt.png)

I'll show you how to push a commit from your codespace in a little while.

## Jekyll setup

Jekyll is written in **Ruby**. Open the **Terminal** tab in your codespace and check the tools first.

```sh
ruby --version
bundle --version
```

Use Ruby 3.4 for the same setup as the publishing workflow below. If Ruby is missing, follow the [Jekyll installation guide](https://jekyllrb.com/docs/installation/). If only Bundler is missing, run `gem install bundler`.

The starter's `Gemfile` points Bundler to `tonic-starter.gemspec`. Before installing, give `spec.authors` and `spec.summary` real values and change the Jekyll dependency to these three lines. They get us the Dart Sass converter that supports `@use`, and `bigdecimal`, which Jekyll needs but Ruby 3.4 no longer includes.

```ruby
spec.add_runtime_dependency "jekyll", "~> 4.4"
spec.add_runtime_dependency "jekyll-sass-converter", "~> 3.0"
spec.add_runtime_dependency "bigdecimal"
```

To see what the Tonic starter looks like, type in these commands. The first fetches the gems your project lists, and the second builds your site and serves it.

```
bundle install
bundle exec jekyll serve --watch
```

`bundle exec jekyll serve --watch` is the command you'll use every time you want to see your theme in action!

The **--watch** flag will allow you to see your changes every time you refresh the page.

If you're crafty, you'll have seen this popup in the bottom right corner.

![application is available](https://cdn.hackclub.com/01a2b5bd-b718-7309-a929-dee19825c538/application_is_available.png)

If you missed that, there's another way to see what the popup is talking about.

Click on the **Ports** tab, and find the port labeled **4000**.

![ports tab](https://cdn.hackclub.com/01a2b5bd-b7ab-775b-8a5d-64e5ccf9fb2f/ports_tab.png)

Right-click on the **forwarded address**, then choose **Open in Browser**.

![forwarded address](https://cdn.hackclub.com/01a2b5bd-b857-74a6-9a43-2c2bd6f8aecc/forwarded_address.png)

The end result should be...

![tonic starter](https://cdn.hackclub.com/01a2b5bd-b8e8-7c76-bcfe-2055cb7561b9/tonic_starter.png)

Well, that's not very exciting, is it?

Don't worry, though - in a little while I'll teach you how to make it look amazing!

## Your first page

Now that you've installed Jekyll it's time to give your Jekyll theme a front page!

In the next section, you'll use **HTML** and **CSS** to start building your theme.

However, when other people use your theme, they create pages using a language called **Markdown**.

So, it's important that you learn about it, too!

Markdown is known for its simplicity.

![markdown paragraph](https://cdn.hackclub.com/01a2b5bd-b98c-773d-b6dd-a7dd89f6cc5c/markdown_paragraph.png)

In fact, you don't need any extra symbols to write most of the content on a page!

However, there are a few symbols that you need to know about.

You can make text **bold** by adding two asterisks on either side...

![markdown bold](https://cdn.hackclub.com/01a2b5bd-ba14-7dda-b738-c252ffb4b7c8/markdown_bold.png)

...and make text _italic_ by adding one asterisk on either side.

![markdown italic](https://cdn.hackclub.com/01a2b5bd-bab9-7fc6-b17d-688a3b4ae009/markdown_italic.png)

Headings can be added to a page using up to 6 **#**'s before a line of text...

![markdown headings](https://cdn.hackclub.com/01a2b5bd-bb69-7f20-885b-524c7bdbe8eb/markdown_headings.png)

...and links to other pages can be added by combining parentheses and square brackets.

![markdown link](https://cdn.hackclub.com/01a2b5bd-bc36-729a-94cd-73026fc12b6c/markdown_link.png)

Finally, there's the **front matter block**.

![empty front matter block](https://cdn.hackclub.com/01a2b5bd-bccf-768c-b2d3-3546f87c32e7/empty_front_matter_block.png)

You can see one of these in the **index.md** file in your codespace.

Jekyll reads this block at the top of a file to _configure_ a page.

For example, if you wanted to set a page's title or layout, you'd do it here.

Open **index.md** in your codespace.

This is the file that Jekyll will show as the front page of your whole theme!

So, you should update this file with information about it.

Whether you're making something light, dark, or space-themed the **index.md** file is where you need to tell that to the world!

This is what that file looks like now.

![tonic starter index](https://cdn.hackclub.com/01a2b5bd-bd65-71cc-bbc5-ef37a5b1bd88/tonic_starter_index.png)

Here's one way to introduce your theme.

First, update it to use the name of your theme, instead of **tonic-starter**.

![tonic starter index 2](https://cdn.hackclub.com/01a2b5bd-be2e-7d94-9fc5-fec39da49286/tonic_starter_index_2.png)

Then, add a sentence or two describing what your theme is going to look like.

![tonic starter index 3](https://cdn.hackclub.com/01a2b5bd-bfae-746d-bf9b-740102739be8/tonic_starter_index_3.png)

Finally, add the line **title: Home** inside the front matter block!

![tonic starter index 4](https://cdn.hackclub.com/01a2b5bd-c035-7022-9db5-ea85e4ff998c/tonic_starter_index_4.png)

This line won't have any effect for now, but it will be important in a little bit.

Do you see this icon on the left side of the codespace?

![source control icon](https://cdn.hackclub.com/01a2b5bd-c106-79ca-bf1d-70131e3ce849/source_control_icon.png)

It's the icon for **Source Control** and it allows you to upload the changes you make to your theme!

If you click on it, you should see something like this.

![source control](https://cdn.hackclub.com/01a2b5bd-c183-7dd4-bb68-8e16cf0f6432/source_control.png)

Review the changed files and click the **+** beside `index.md` to stage it. Stage your gemspec changes too. Write a short message like “Add a homepage and set up Jekyll”, click **Commit**, then **Sync Changes**. If prompted, confirm that you want to push to your repository.

Now, your commit is pushed and anybody will be able to see the changes you made in the history!

If you look towards the bottom half of the screen...

![source control graph](https://cdn.hackclub.com/01a2b5bd-cb3b-7ff3-937f-e70c920ea198/source_control_graph.png)

...you'll see a section labeled **"Graph"**.

Right-click on your new commit, then click **"Open on GitHub"** to get the link to it!

## The config file

So, you've created a codespace and set up Jekyll inside of it.

At this point, you're probably wondering something...

**How is a Jekyll theme actually built?**

Let's find out.

The Tonic starter is purposely missing several key parts of a complete Jekyll theme.

Before I teach you how to add them, however...

I should teach you about the one key part that's already there!

In your codespace, there's a file called `_config.yml`.

![config yml](https://cdn.hackclub.com/01a2b5bd-cbeb-7603-ba94-f177921a1663/config_yml.png)

Jekyll uses this file to apply settings to your entire theme.

Let's look inside!

The Tonic starter config includes four keys: **title**, **description**, **encoding**, and **exclude**.

![config yml contents](https://cdn.hackclub.com/01a2b5bd-ccc4-7f10-9edf-8fda987799f6/config_yml_contents.png)

**title** and **description** are self-explanatory.

**encoding** should always be set to **utf-8**.

Finally, **exclude** takes a list of files which should not be included when the site is served.

If you look in the `_site` folder, you'll notice that the only file inside is **index.html**.

![site contents](https://cdn.hackclub.com/01a2b5bd-cd5e-71cc-ad37-2dee16780298/site_contents.png)

That means when you bring it online with **jekyll serve**, none of the other files will be accessible.

There's something wrong with your `_config.yml` file right now.

![config yml contents](https://cdn.hackclub.com/01a2b5bd-ccc4-7f10-9edf-8fda987799f6/config_yml_contents.png)

The title still says **"tonic-starter"**, and the description is empty!

Let's update the `_config.yml` file to use your theme's name, and add a short description inside the quotes.

Remember to commit your changes, too!

First, every time you change the `_config.yml` file, you'll have to **fully restart Jekyll** to see the changes.

That means pressing **Control+C** in the terminal and running **bundle exec jekyll serve --watch** again.

Second, you can add your own options to the `_config.yml` file!

For example, you might want to add an option to allow people to use a dark mode provided by your theme.

![enable dark theme](https://cdn.hackclub.com/01a2b5bd-cdf1-7fb5-bea7-5d78cebccf1c/enable_dark_theme.png)

This is not part of Jekyll by default - you'd have to write the code to make this happen yourself!

Try it once you've styled your first page.

Lastly, any option in the `_config.yml` file can be **overwritten** by a site that uses it.

![footer](https://cdn.hackclub.com/01a2b5bd-ce9f-7745-9dc6-79090cb3add5/footer.png)

For example, look at this **footer** option from the **nimmoi** theme, by sporeball.

On nimmoi's website, the footer links to _sporeball_'s website, since she's the one who made it but if you wanted to use nimmoi on your own site, you could use your own `_config.yml` file to change it.

## Layouts

Earlier, I mentioned that you would be using **HTML** to create your theme.

But what is it, and what is it actually used for?

**HTML** is the language that websites are made of.

![html5](https://cdn.hackclub.com/01a2b5bd-cf8a-742f-a4ee-5af96d0e9f61/html5.png)

If you think of a website like a building, then HTML is like the foundation!

It may not look that pretty, but you can't build your site without it.

HTML uses _tags_ to place content on a webpage.

![html p](https://cdn.hackclub.com/01a2b5bd-d010-711d-b505-58f59a4fb052/html_p.png)

Most elements have an opening tag, some content and a closing tag.

Tags are allowed to contain other tags, like this...

![html body](https://cdn.hackclub.com/01a2b5bd-d0a6-7cb9-9f88-ba0231a59dc9/html_body.png)

...and if you build up enough of them, you get a complete page!

![html](https://cdn.hackclub.com/01a2b5bd-d17f-75db-9310-d9d957f44957/html.png)

When you write individual pages using **Markdown**, like I showed you earlier...

Jekyll has to convert them into HTML before it can show you the contents of the page.

A **layout** wraps the converted page in HTML that can be shared across your site.

All of your theme's layouts live in a folder called `_layouts`.

![layouts folder](https://cdn.hackclub.com/01a2b5bd-d228-75d2-a577-74c3a0f6bfbf/layouts_folder.png)

The Tonic starter doesn't include this folder, so you'll have to create it yourself.

You can create a new folder in your codespace by right-clicking underneath **tonic-starter.gemspec** then clicking **"New Folder..."**.

Creating a layout is as simple as adding a **.html** file to the `_layouts` folder.

To allow for different types of content, your theme can have as many layouts as you want.

For now, though, let's right-click on the `_layouts` folder and create just one file called **default.html**.

Put this code inside it.

```
<!DOCTYPE html>
<html>
  <body>

  </body>
</html>
```

The first line tells the browser to show the page the modern way. The rest creates an HTML page with nothing in it except a **body** to hold the contents.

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

In the last section, I showed you how to add a basic layout to your Jekyll theme using HTML.

As you add more features, however, that layout will become more difficult to manage.

Let's say you wanted to add some navigation to your theme, like in sporeball's theme **lifeblood**.

![lifeblood navigation](https://cdn.hackclub.com/01a2b5bd-d344-7576-8ba7-59bdd3f72388/lifeblood_navigation.png)

Wouldn't it be nice if you could split things up and keep all the navigation code in its own file?

That way, the main layout file could stay nice and clean.

Luckily, Jekyll has a feature called **includes** that allows you to do exactly that!

All of your theme's includes live in a folder called `_includes`.

![includes folder](https://cdn.hackclub.com/01a2b5bd-d3f9-7c1d-a82a-17c42d7d87db/includes_folder.png)

Similar to layouts, you create an include by adding a **.html** file to this folder and you can have as many of them as you want.

This time, however, the files don't have to be full pages!

Create the `_includes` folder next to `_layouts`.

We're going to make an include for the HTML **head** tag.

The **body** tag holds the content you can see. The **head** tag instead _configures_ a page using settings you can't always see.

It's sort of like HTML's version of the `_config.yml` file!

Let's create a file inside the `_includes` folder called **head.html**.

Put this code inside it.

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

![my theme](https://cdn.hackclub.com/01a2b5bd-d4a3-730e-9eb6-d31543d5ccd9/my_theme.png)

...but the title of the page will change, to match what we put in the include!

![title](https://cdn.hackclub.com/01a2b5bd-d56c-7cc7-b736-7015fe5d0bba/title.png)

## Sass

This part is a difficult one, but I promise it'll be worth it!

You've probably noticed that your theme looks a little... plain.

![my theme](https://cdn.hackclub.com/01a2b5bd-d4a3-730e-9eb6-d31543d5ccd9/my_theme.png)

Every other website out there has a style that makes it unique...

But right now, your theme has no style at all!

This is where you'll learn to change that.

The language that styles are made of is called **CSS**.

![css](https://cdn.hackclub.com/01a2b5bd-d5f3-7f03-8a8e-3375450a5143/css.png)

CSS uses _style rules_ to determine how a webpage should look.

![css rule](https://cdn.hackclub.com/01a2b5bd-d68b-7d00-afcb-8feb77a9e378/css_rule.png)

Each style rule has a _selector_ and some _properties_ and if you build up enough of them, you can make your website look however you want!

Jekyll supports CSS out of the box, of course but it also supports another language called **Sass**.

**Sass** describes itself as a _"CSS extension language"_.

![sass](https://cdn.hackclub.com/01a2b5bd-d721-7313-939b-aaea506a4279/sass.png)

It adds a few features on top of CSS to improve the code you're able to write.

So, I'm going to teach you how to use Sass for your Jekyll theme instead!

Don't worry - if you know CSS already, it's not too big of a change.

All of your theme's Sass code lives in a folder called `_sass`.

Create it now. It's the last main folder you'll create that starts with an underscore!

Each **.scss** file in the `_sass` folder is understood to be a single **partial**.

That means they each contain _one part_ of the styles for your site.

For example, you could have one partial for basic styles, one for text, and one for other elements.

Let's add a file to the `_sass` folder called **base.scss**.

Put this code inside it.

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

![my theme scss](https://cdn.hackclub.com/01a2b5bd-d7bc-7bb1-8356-b27df2a25371/my_theme_scss.png)

Put this code inside that file.

```
---
---

@use "base";
```

The two lines of dashes are an empty front matter block. They tell Jekyll to process this file. [`@use`](https://sass-lang.com/documentation/at-rules/use/) loads `_sass/base.scss` and includes its CSS. If your editor underlines the dashes, check the terminal where Jekyll is running. A successful build should produce `_site/assets/my-theme.css` with your own theme name.

Lastly, we need to tell Jekyll to actually use the styles that we added!

Let's go to the **head.html** file in the `_includes` folder and add a **link** tag inside the **head** tag.

Here's an example of what that tag should look like.

```
<link rel="stylesheet" href="{{ '/assets/my-theme.css' | relative_url }}">
```

It uses some Liquid keywords in the **href** to make sure Jekyll uses the right file location.

Be careful - you'll need to change the **"my-theme.css"** part to match what you named your file!

Now, if you run **jekyll serve**, you should see something like this!

![styled index md](https://cdn.hackclub.com/01a2b5bd-d912-7d56-94d0-fe28cb5d86f3/styled_index_md.png)

Doesn't that look a lot nicer?

There's only one problem that I can see...

The colors are still the same!

Go back to `_sass/base.scss` and change the colors.

For each color code, if you click on the square next to it...

![background color](https://cdn.hackclub.com/01a2b5bd-d9a7-746f-a51c-57981eaf7eb2/background_color.png)

...it'll open up a _color picker!_

![color picker](https://cdn.hackclub.com/01a2b5bd-da2f-7d1a-b91f-6ea4db991fca/color_picker.png)

Pick whichever colors you want - just make sure you can still read the text!

Going forward, the example theme I'll be showing you will be pink!

![pink index md](https://cdn.hackclub.com/01a2b5bd-db21-7041-b105-3adc2eed989f/pink_index_md.png)

Want to try a little more Sass?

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

To publish your theme as a gem, you need a **.gemspec** file in your repository root.

This file tells RubyGems everything it needs to know about your theme.

### Fill in the gemspec

The Tonic starter already has a gemspec, called **tonic-starter.gemspec**, with several values left empty. Rename it to match your theme, for example **your-theme-name.gemspec**, then fill it in like this:

```ruby
# coding: utf-8
# frozen_string_literal: true

Gem::Specification.new do |spec|
  spec.name = "your-theme-name"
  spec.version = "0.1.0"
  spec.authors = ["Your Name"]
  spec.email = ["you@example.com"]

  spec.summary = "A short sentence about your theme."
  spec.homepage = "https://github.com/your-username/your-repo"
  spec.license = "MIT"

  spec.files = `git ls-files -z`.split("\x0").select { |f| f.match(%r!^(assets|_layouts|_includes|_sass|LICENSE|README|_config\.yml|404\.md)!i) }

  spec.add_runtime_dependency "jekyll", "~> 4.4"
  spec.add_runtime_dependency "jekyll-sass-converter", "~> 3.0"
  spec.add_runtime_dependency "bigdecimal"

  spec.add_development_dependency "bundler"
end
```

- **name** is what people type to install your theme. It must not already be taken on RubyGems, and your stylesheet in `assets` should have the same name.
- **version** starts at `0.1.0`. You can't publish the same version twice, so raise it every time you release a change: `0.1.1` for a bug fix, `0.2.0` for a new feature.
- **authors**, **email** and **summary** describe the gem. Anyone who downloads it can see them, so only put in an email address you're happy to make public.
- **license** says what others may do with your theme. If you write `MIT`, add a `LICENSE` file with the MIT text to your repository too.
- **files** is the list of what goes into the gem: the folders you made, plus the licence and README. It asks Git for the list, so **commit your new files first**.

### Build, test and publish

Stop the preview with Ctrl+C, save the renamed gemspec, then build the site and package the theme. Replace `your-theme-name` in all the commands with your gem's name.

```sh
bundle install
bundle exec jekyll build
gem build your-theme-name.gemspec
gem specification ./your-theme-name-0.1.0.gem files
```

Check the list for your layout, head include, stylesheet and Sass partial. If something is missing, make sure Git tracks it and build again. That local gem is a finished, shareable theme. You can skip straight to GitHub Pages if you only want a demo.

To publish publicly, [create a RubyGems account](https://rubygems.org/sign_up), check the [publishing instructions](https://guides.rubygems.org/make-your-own-gem/) and run the following.

```sh
gem push your-theme-name-0.1.0.gem
```

The first time, it asks you to sign in to RubyGems. Follow the instructions it prints.

Once your gem is published, people can use your theme on their site. They add this line to their Gemfile:

```ruby
gem "your-theme-name"
```

set this in their `_config.yml`:

```yaml
theme: your-theme-name
```

and run `bundle install`. Their pages use your design by putting `layout: default` in the front matter.

Congratulations - you're now ready to share your theme with the world!

## GitHub Pages

After making this beautiful theme, you may want to show it to the world.

The best way to showcase a theme is with a demo!

But you don't want to keep Jekyll running all day just to show it.

That's where GitHub Pages comes in. It hosts a static website on its domain for free.

The catch is that GitHub's built-in Jekyll build only allows [certain themes and plugins](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll), and it uses its own versions of them.

But don't worry, GitHub also has a wonderful tool called **Actions**, which runs a list of steps (a _workflow_) for you every time you push.

Instead of letting GitHub build our site its way, we'll build it ourselves.

In your repository, make a folder called `.github`, a folder called `workflows` inside it, and a file called `jekyll.yml` inside that.

Put this workflow in the file:

```yaml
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
        uses: actions/checkout@v7

      - name: Setup Ruby
        uses: ruby/setup-ruby@v1.353.0
        with:
          ruby-version: '3.4'
          bundler-cache: true
          cache-version: 0

      - name: Setup Pages
        id: pages
        uses: actions/configure-pages@v6

      - name: Build with Jekyll
        run: bundle exec jekyll build --baseurl "${{ steps.pages.outputs.base_path }}"
        env:
          JEKYLL_ENV: production

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v5

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5

```

The `build` job installs Ruby and your gems and runs `jekyll build`. The `deploy` job then puts the result online. Commit and sync this file.

Then we just need to tell GitHub to use our workflow, which is even easier.

Go back to your GitHub repository and open **Settings**.

In the **Pages** section, change **Deploy from a branch** to **GitHub Actions**.

![github pages workflow](https://cdn.hackclub.com/01a2b5bd-dbec-7d0b-979d-5e0fc354af87/github_pages_workflow.png)

Open the **Actions** tab and wait for the workflow to get a green check mark. If it ran before you changed the setting, choose it in the list and click **Run workflow**.

Open the published URL in **Settings → Pages**. Check that the title and your chosen colours appear. If the page is unstyled, check that the CSS filename matches your theme and that the link uses `relative_url`.
