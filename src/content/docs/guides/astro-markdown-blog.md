---
title: "Make a blog with Astro and Markdown"
description: "Write posts in Markdown, render them with Astro content collections and deploy to Cloudflare Pages."
type: guide
authors:
  - { name: "miggy", github: "ImShyMike" }
source: "https://github.com/hackclub/haxmas/blob/main/src/content/day-11.md"
topics: ["Web"]
languages: ["TypeScript", "CSS"]
ysws: haxmas
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b487-4c90-70b5-8267-865b868a9ac6/workshop-banner.png"
---

This workshop will _hopefully_ teach you how to make a simple blog using [Astro](https://astro.build) in about 2 hours :3

The example project for this workshop can be found here: [https://haxmas-day-11.shymike.dev](https://haxmas-day-11.shymike.dev)

Have fun!

![workshop banner](https://cdn.hackclub.com/01a2b487-4c90-70b5-8267-865b868a9ac6/workshop-banner.png)

---

## Prerequisites

Install a current [Node.js LTS release](https://nodejs.org/en/download/) with npm and [Git](https://git-scm.com/downloads/). I'll use [VS Code](https://code.visualstudio.com/) as my editor. For the optional deployment, you'll need [GitHub](https://github.com/) and [Cloudflare](https://cloudflare.com/) accounts.

## 1) Create a new Astro project

To start, set up a new Astro project by running the following command in your terminal:

```bash
npm create astro@latest -- --template minimal
```

Name the folder `my-blog`. Say yes to installing dependencies and initializing Git. Then go into that folder and start the development server.

```bash
cd my-blog
npm run dev
```

You should now be able to head over to `http://localhost:4321` and see your new Astro project running!

![astro dev server](https://cdn.hackclub.com/01a2b487-543a-7217-b43e-3f56f073c233/setup.png)

## 2) Prepare the stylesheets

Open the `my-blog` folder in your editor. Create `src/styles/global.css` and `src/styles/post.css` now. Our pages import both files, so they need to exist from the start.

```css title="src/styles/global.css"
body {
  margin: 0;
  background: #f3f0ff;
  color: #2b2b3a;
  font: 1.05rem/1.6 system-ui, sans-serif;
}

h1, h2, h3 { color: #2e2553; line-height: 1.2; }
img { max-width: 100%; height: auto; }

.page-shell { max-width: 52rem; margin: 0 auto; padding: 2rem 1rem; }
.page-header { text-align: center; }
.page-header h1 { margin: 0; font-size: 2.4rem; }
.tagline { margin: 0.75rem 0 2rem; color: #5a5470; }

/* The homepage sits in the middle of the screen */
.home { min-height: 80vh; display: grid; place-items: center; }

.posts-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  background: #5144b5;
  color: white;
  font-weight: bold;
  text-decoration: none;
}

/* The cards on the list of posts */
.posts { display: grid; gap: 1.5rem; }
.post-card { padding: 1rem; background: white; box-shadow: 0 10px 30px rgb(46 37 83 / 0.12); }
.post-card p { margin: 0.4rem 0 0; }
.title-link { color: #2e2553; font-size: 1.3rem; font-weight: bold; text-decoration: none; }
.meta { color: #6b6580; font-size: 0.9rem; font-weight: bold; }
```

```css title="src/styles/post.css"
.post header {
  padding-bottom: 0.5rem;
  border-bottom: 3px solid #6b6580;
  text-align: center;
}

.post header h1 { margin: 0; font-size: 2.4rem; }
.post header p { margin: 0.75rem 0; }
.post .date { color: #6b6580; font-weight: bold; }
.post .body { padding: 1rem 1.5rem; }
```

With these two files your blog looks like the one in the pictures. Change the colors whenever you like!

## 3) The structure

The final structure of the project should look like this:

```text
src
├── assets
├── components
│   └── FormattedDate.astro
├── content
│   └── posts
├── layouts
│   └── BlogPost.astro
├── pages
│   ├── posts
│   │   ├── [...slug].astro
│   │   └── index.astro
│   └── index.astro
├── styles
│   ├── global.css
│   └── post.css
└── content.config.ts
```

Create the remaining folders as you go.

Don't worry about the contents of each file yet, that will be done later :P

## 4) Configuring content

Astro will need to read and parse our markdown files, for that we will need to configure stuff in `content.config.ts` so the posts in `src/content/posts` can be read properly.

```ts
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
    // Tell Astro where to look for blog posts
    loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
    // Schema of the data in each markdown file (using Zod)
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string(),
            pubDate: z.coerce.date(),
            heroImage: image().optional(),
        }),
});

// Export the collection
export const collections = { blog };
```

The `glob` loader finds Markdown files, even in subfolders. The [collection schema](https://docs.astro.build/en/guides/content-collections/) checks their frontmatter. `z.coerce.date()` turns the publication date into a `Date` so we can sort the posts. The collection is named `blog`, which is what we'll pass to `getCollection` later. Let's write a post! :3

## 5) Creating blog posts

To create a blog post, create a new markdown file in the `src/content/posts` directory.

I will be using the following markdown file as an example: `hello-world.md`

```text
---
title: Hello, World!
description: This is a very cool workshop
pubDate: 2025-08-08
---

# This is a title

This is a very cool blog post that was made using markdown :3

## And this is a subtitle

You can make stuff __bold__, *italic*, or even ~~strikethrough~~ like in regular markdown!


```

## 6) Making the homepage

The homepage is defined by the `src/pages/index.astro` file, you can see it at `http://localhost:4321`.

If you want a simple template, you can use the following snippet:

```astro
---
// Import CSS styles
import '../styles/global.css';
---

<html lang="en">
    <head>
        <meta charset="utf-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width" />
        <meta name="generator" content={Astro.generator} />
        <title>Astro</title>
    </head>
    <body>
        <main class="page-shell home">
            <div class="page-header">
                <h1>Astro</h1>
                <p class="tagline">Such a jolly blog!</p>
                <a href="/posts" class="posts-link">See Posts</a>
            </div>
        </main>
    </body>
</html>
```

![homepage](https://cdn.hackclub.com/01a2b487-5da2-7745-9387-f36776863aa1/homepage.png)

## 7) Displaying blog posts

To display a blog post, we will first need to create a layout and a page to render the blog posts :p

That's exactly what `BlogPost.astro` and `posts/[...slug].astro` are for!

The layout file will be used to structure the blog post page, while the slug file will be used to match the url to the correct blog post.

- `src/layouts/BlogPost.astro`:

```astro
---
import { Image } from 'astro:assets';
import type { CollectionEntry } from 'astro:content';

// Import the FormattedDate component
import FormattedDate from '../components/FormattedDate.astro';

// Import CSS styles
import '../styles/global.css';
import '../styles/post.css';

// Get the blog post data from props
type Props = CollectionEntry<'blog'>['data'];
const { title, description, pubDate, heroImage } = Astro.props;
---
<div class="post-page page-shell">
    <article class="post">
        <!-- Header with post data -->
        <header>
            <h1>{title}</h1>
            <p class="description">{description}</p>
            {heroImage && (
                <Image src={heroImage} format="webp" alt={title} class="hero" />
            )}
            <p class="date">
                <FormattedDate date={pubDate} />
            </p>
        </header>

        <!-- The post's content will be rendered in the slot tag -->
        <div class="body">
            <slot />
        </div>
    </article>
</div>
```

- `src/pages/posts/[...slug].astro`:

```astro
---
import { type CollectionEntry, getCollection, render } from 'astro:content';
import BlogPost from '../../layouts/BlogPost.astro';

// This is used to generate static paths for all blog posts
export async function getStaticPaths() {
    const posts = await getCollection('blog');
    return posts.map((post) => ({
        params: { slug: post.id },
        props: post,
    }));
}

// Get the blog post data from props
type Props = CollectionEntry<'blog'>;
const post = Astro.props;

// Render the markdown content to HTML
const { Content } = await render(post);
---

<BlogPost {...post.data}>
    <Content />
</BlogPost>
```

For `hello-world.md`, `post.id` is `hello-world`. `getStaticPaths()` asks Astro to build `/posts/hello-world` and passes that post into the page. `render(post)` turns the Markdown into a `Content` component, and the layout’s `<slot />` is where it appears.

Oh no! We're missing a `FormattedDate` component!

_Wait, what's a component?_ It's a reusable piece of code that can be used in many different places on your website.

Let's add the missing component in `src/components/FormattedDate.astro`:

```astro
---
interface Props {
    date: Date;
}

const { date } = Astro.props;
---

<time datetime={date.toISOString()}>
    {
        date.toLocaleDateString('en-us', {
            timeZone: 'UTC',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
    }
</time>
```

## 8) It exists?

You can now head over to `http://localhost:4321/posts/hello-world` (or whatever you named your markdown file) to see your blog post live!

_(if you see an error about missing content or incorrect types, stop the dev server and start it again with `npm run dev`)_

![blog post](https://cdn.hackclub.com/01a2b487-68d3-70b8-af19-51d545588cde/post.png)

You may have noticed that we're missing a page to list all blog posts, let's add that next!

## 9) Listing blog posts

The page that will be used to list all blog posts will be `/posts` and the file for that is `src/pages/posts/index.astro`.

It will fetch all blog posts from the content collection (folder of markdown files) and display them in a list.

```astro
---
import { getCollection } from 'astro:content';
import FormattedDate from '../../components/FormattedDate.astro';

// Import CSS styles
import '../../styles/global.css';

// Sort posts by publication date, most recent first
const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
);
---

<div class="posts-page page-shell">
    <!-- Text above list of posts -->
    <header class="page-header">
        <h1>My very cool blog</h1>
        <p class="tagline">Make this unique!</p>
    </header>

    {posts.length === 0 && <p class="empty">No posts yet :(</p>}

    <!-- Container with the list of blog posts -->
    <div class="posts">
        {posts.map((post) => (
            <article class="post-card">
                <a href={`/posts/${post.id}`} class="title-link">
                    {post.data.title}
                </a>
                <p class="description">{post.data.description}</p>
                <p class="meta">
                    Published on <FormattedDate date={post.data.pubDate} />
                </p>
            </article>
        ))}
    </div>
</div>
```

You can now head over to `http://localhost:4321/posts` to see all your blog posts!

![blog posts list](https://cdn.hackclub.com/01a2b487-742b-7ce4-bb20-eee9f2cc89da/posts.png)

## 10) Styling

### Make sure to customize the blog's styling to make it your own!

### Also make your own blog post. It doesn't need to be anything complex or huge, you can make a tiny and silly post :P

Need help with Astro? Check out the [Astro documentation](https://docs.astro.build)!

Want to implement more features into your blog? Check out [Astro's official blog guide](https://docs.astro.build/en/tutorial/0-introduction)!

## 11) Deploying to Cloudflare Pages

First stop the development server with Ctrl+C. Run `npm run build` and check that the output in `dist/` contains your homepage, post list and post. With `npm run preview`, open the address printed in the terminal and follow **See Posts** to your article. Stop the preview with Ctrl+C.

Create an **empty** repository called `my-blog` on GitHub. Leave its README, licence and gitignore options unchecked. From your project folder, check `git status`. Make sure the generated `.gitignore` excludes `node_modules/` and `dist/`, and leave out any secrets. Replace `YOUR-USERNAME` below.

```bash
git add .
git diff --cached --stat
git commit -m "Build my Markdown blog"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/my-blog.git
git push -u origin main
```

Refresh GitHub and check that `package.json` and `src` are at the top level. Now [connect the repository to Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/).

- Go to the [Cloudflare Pages](https://pages.cloudflare.com) website and log in to your Cloudflare account.

- Click on `Create Application`, then click the small text on the bottom saying `Looking to deploy Pages? Get started`.

![cloudflare pages create](https://cdn.hackclub.com/01a2b487-7ba3-7a0d-8e01-cf72ca6d8209/cf-pages.png)

- After that, select `Import an existing Git repository` and add your GitHub account.

- Find your project's repository, select it and hit `Begin setup`.

- Edit the following settings:
  - **Project name**: Your project name
  - **Framework preset**: `Astro`
  - **Production branch**: `main`
  - **Build command**: `npm run build`
  - **Build output directory**: `dist`

![cloudflare pages deployment](https://cdn.hackclub.com/01a2b487-8864-7851-981e-6de8c9edda23/create-deployment.png)

- Click `Save and Deploy`.

Once the build succeeds, open the Pages URL and follow the link to your first post. To add another post, save a new Markdown file with its own frontmatter, commit it and push to `main`. Pages will rebuild your site!

![cloudflare pages deployed](https://cdn.hackclub.com/01a2b487-8fa2-711c-bf8c-07499e3d3f14/success.png)
