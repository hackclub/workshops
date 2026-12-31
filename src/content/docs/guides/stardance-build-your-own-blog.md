---
title: "Build Your Own Blog"
description: "Build, customize, and publish your own fullstack blog site with Next.js, MongoDB and Better Auth."
type: guide
authors:
  - { name: "Tony", github: "tonymac129" }
source: "https://stardance.hackclub.com/missions/blog/guide"
license: none
ysws: stardance
topics: ["Web"]
category: "Websites and CSS"
languages: ["TypeScript"]
difficulty: advanced
time: "4 hours"
finish: false
imported: true
changed: improved
---

## Getting Started

Hello fellow astronaut, glad to see you on board with this mission! By the end of this (hopefully easy to follow and not too long) guide, you’ll learn how to work with Next.js, TypeScript, MongoDB, Better Auth, and other important web dev technologies, to make a functional, deployed, fullstack, and completely customized blog site for yourself!

This could be a bit difficult, especially for web dev beginners and even those at an intermediate level, so feel free to DM me ([@Tony](https://hackclub.enterprise.slack.com/team/U09CY2QAZMJ)) on Slack or do your own research if you encounter any issues along the way.

You can also use this [minimal example repo](https://github.com/tonymac129/next-blog) as a reference. Add your own input and customize it as much as you can! Check out the suggestions at the end to make the blog yours.

> **Note:** this guide assumes you have a basic understanding of React, and obviously JavaScript and HTML. You don’t necessarily need to be proficient at CSS or Tailwind, since styling isn’t a focus here.

### Creating the project

Next.js is a powerful modern web framework that makes developing an interactive frontend and an optimized backend super easy, so we’ll be using it for the blog.

1.  Create a TypeScript project with the App Router. Choose the default `@/*` alias and keep the `app` directory at the project root (no `src` folder).
    
    ```shell
    npx create-next-app@latest
    ```
    
2.  In your terminal, change into the new project directory, then install the dependencies you’ll need later:
    
    ```shell
    npm i mongoose@9 mongodb@7 better-auth @better-auth/mongo-adapter
    ```
    
3.  Start the dev server:
    
    ```shell
    npm run dev
    ```
    

You should now see the landing page live at `localhost:3000`!

## Basic Setup

### Adding a nav bar

Our blog needs a nav bar, so put this in `/components/Nav.tsx` — feel free to customize it with icons, styling, whatever, go crazy:

```tsx
import Link from "next/link";

function Nav() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/blogs">Blogs</Link>
      <Link href="/post">Post</Link>
      <Link href="/about">About</Link>
      <Link href="/signin">Sign in</Link>
    </nav>
  );
}

export default Nav;
```

Since Next.js is based on React for its frontend, you should recognize this as a React functional component. It imports `Link`, which is basically the `<a>` tag but for Next.js routing, and adds five links to the nav bar.

### Displaying it on every page

Now that we have the nav bar, we need to actually display it. Go to `layout.tsx`, import the `Nav` component, and put it between the `<body>` tags like so:

```tsx
import Nav from "@/components/Nav";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
```

Think of the root `layout.tsx` as the base template HTML for every single page on the site, so we put globally shared components (like nav bars, footers, and sidebars) here to ensure they are on every page. The `children` prop is passed by Next.js internally to render each page’s different content as a `React.ReactNode`.

### Creating the pages

Now we need to actually create those pages. The root `page.tsx` handles the homepage, so that’s already done. To create the Blogs, Post, and About pages, create three folders in the `app` directory — `blogs`, `post`, and `about` — each with a `page.tsx` file.

In Next.js’s app router, every folder that’s not wrapped in parentheses becomes a path. So the `blogs` folder creates the path `/blogs`, and if you were to create another folder called `subpath` inside `blogs`, it would create the path `/blogs/subpath`. The folder structure determines all the paths, which makes routing super easy and manageable.

Put this placeholder template in your `page.tsx` files for now:

```tsx
function Page() {
  return <div>Page</div>;
}

export default Page;
```

### Adding a loading screen

Some of our pages will have to wait for the database. Create `loading.tsx` in the `app` directory, next to `layout.tsx`:

```tsx
function Loading() {
  return <p>Loading...</p>;
}

export default Loading;
```

Next.js shows this [loading screen](https://nextjs.org/docs/app/api-reference/file-conventions/loading) on any page that isn’t ready yet. Don’t skip it: without it, `npm run build` stops with an error on the pages that wait for a request.

### Creating the dynamic blog route

We have all the major tabs created, but we still need to create each individual blog page. You could certainly create one folder containing a `page.tsx` for each blog post you have, but that would be extremely tedious, repetitive, and hard to manage. What if you have 100 posts — are you going to create 100 structurally identical files? Of course not.

Instead, we’ll create one dynamic page which serves as the base for all blog posts. It takes a post ID from a URL param, uses that ID to fetch blog content from the database, and renders the content on the base page.

To create a dynamic route, create the folder `[id]` (yes, with the brackets) in the `blogs` folder, and put the same placeholder in a `page.tsx` file inside it, so the folder structure looks like `/app/blogs/[id]/page.tsx`.

The `id` param here can be used by the page: when you visit `/blogs/5`, Next.js takes `5` as the id of the post, and when you visit `/blogs/some-page`, `some-page` becomes the id param.

## Adding the Database

We created all the frontend routes we’ll need for the project, but we still need to set up a database, connect to it, and handle blog management operations (create, edit, delete) with our backend.

### Creating a MongoDB Atlas database

1.  Go to [mongodb.com](https://mongodb.com), create an account, make a new project, and create a cluster.
2.  Go with the free plan and choose a cloud provider closest to your location.
3.  Follow the setup prompts to create a new user, choose **connect with driver**, and copy the connection string.
4.  Paste it into the `.env` file at the root of your project (if you don’t have one, make it).

Your `.env` file should look something like this:

```ini
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER_HOST/blog?retryWrites=true&w=majority
```

Use your cluster's actual hostname and database user. URL-encode special characters in the password. The `/blog` part selects the database. Keep `.env` out of Git.

In Atlas, open **Database & Network Access > IP Access List** and add your current IP address. Only allow the systems that need to reach this database. See [Atlas's IP access list guide](https://www.mongodb.com/docs/atlas/security/add-ip-address-to-list/) if your address changes.

### Connecting to the database

Now we actually need to connect to this database, and this is where the Mongoose library you installed earlier comes in. Create the file `/lib/mongoose.ts` and paste this code:

```typescript
import mongoose, { Mongoose } from "mongoose";

declare global {
  var mongoose:
    | {
        conn: Mongoose | null;
        promise: Promise<Mongoose> | null;
      }
    | undefined;
}

const MONGO_URI = process.env.MONGO_URI as string;

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached!.conn) return cached!.conn;

  if (!cached!.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached!.promise = mongoose.connect(MONGO_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached!.conn = await cached!.promise;
  } catch (e) {
    cached!.promise = null;
    throw e;
  }

  return cached!.conn;
}

export default dbConnect;
```

I know this code looks pretty scary with some TypeScript and Node.js nuances, and you don’t need to fully understand it. Just know that every time your backend tries to connect to the database using the `dbConnect` function, it uses a cached connection first and only creates a new connection if there is no cache. This keeps the server connected to the database with only one connection, and prevents it from opening a new connection every time you reload.

### Defining the Post schema

Mongoose serves as the “middleman” between TypeScript (your app) and MongoDB (the database). It simplifies a lot of database operations into simple methods, and provides something called **schemas**. A schema is basically a model or a blueprint that defines what a database object should look like.

Create the file `PostModel.ts` in the `lib` folder and code it like so:

```typescript
import { Schema, model, models } from "mongoose";

const PostSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    content: {
      type: [String],
      required: true,
    },
  },
  { timestamps: true },
);

const Post = models.Post || model("Post", PostSchema);

export default Post;
```

Here, using Mongoose’s `Schema`, `model`, and `models`, we define the fields and their types of a Post object (`id`, `date`, `title`, `content`), and set them all as required. The `timestamps` field tells Mongoose to also keep track of the exact times the Post object is created and updated. Finally, we add the schema model to Mongoose and export it for our backend.

## Setting up Auth

We’ve finally set up the backend database connection, but we still need an authentication system for you and only you (and anyone else who might be posting on the blog) to post blog posts.

Implementing a secure and functional auth system is an integral part of any app, but it is also arguably one of the most challenging aspects of web dev — so feel free to check out the [Better Auth docs](https://better-auth.com/docs/installation) and the [example repo](https://github.com/tonymac129/next-blog) as you follow along this long section.

### Adding the environment variables

Remember the `better-auth` npm package we installed earlier? We’ll be using Better Auth as the auth library because it’s very easy to use and is fully compatible with TypeScript and Mongoose.

First, add these three environment variables to the `.env` file (you can generate the random secret [here](https://better-auth.com/docs/installation)):

```ini
BETTER_AUTH_URL="http://localhost:3000"
BETTER_AUTH_SECRET="<YOUR_RANDOM_SECRET>"
ALLOW_SIGNUP="true"
```

`ALLOW_SIGNUP` is only for creating your own account. You will remove it in a moment.

### Creating the auth instance

We’ll be using email and password as the sign-in method for simplicity, but feel free to add additional methods from OAuth providers like Google, GitHub, etc. to the Better Auth instance configuration.

Create the file `lib/auth.ts` and paste the new instance with the MongoDB adapter, so Better Auth knows how to save user, account, and session data to the database:

```typescript
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import dbConnect from "./mongoose";

export async function initAuth() {
  const mongooseInstance = await dbConnect();
  const client = mongooseInstance.connection.getClient();
  const instance = betterAuth({
    database: mongodbAdapter(client.db(), { client }),
    emailAndPassword: {
      enabled: true,
      // Sign-up stays closed unless ALLOW_SIGNUP is set, so strangers cannot register
      disableSignUp: process.env.ALLOW_SIGNUP !== "true",
    },
  });

  return instance;
}
```

### Creating the API endpoint

Now create the file `app/api/auth/[...all]/route.ts` and paste the following code to create an API endpoint for the frontend to send the user’s login requests and exchange cookies with the auth backend:

```typescript
import { initAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(async (request: Request) => {
  const auth = await initAuth();
  return auth.handler(request);
});
```

The `[...all]` folder acts like a catch-all route, so anything that hits the endpoint `/api/auth/*` can access the Better Auth `GET` and `POST` handlers located in `route.ts`.

### Creating the client instance

We made the backend endpoint, but we still need something on the frontend to talk to it for auth requests and handshakes to work. Create the client instance at `lib/auth-client.ts`:

```typescript
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({});
```

### Building the sign-in page

Now all that’s left for auth is to make a login page for you to sign in with your email and password! Create the page file `app/signin/page.tsx` and paste this code:

```tsx
"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface UserType {
  email: string;
  name: string;
  password: string;
  signUp: boolean;
}

function Page() {
  const [user, setUser] = useState<UserType>({
    email: "",
    name: "",
    password: "",
    signUp: false,
  });
  const router = useRouter();

  async function handleSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (user.signUp) {
      await authClient.signUp.email(
        { ...user },
        { onSuccess: () => router.push("/") },
      );
    } else {
      await authClient.signIn.email(
        { ...user },
        { onSuccess: () => router.push("/") },
      );
    }
  }

  return (
    <form onSubmit={handleSignIn}>
      <h1>Sign In</h1>
      <input
        placeholder="Email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />
      {user.signUp && (
        <input
          placeholder="Name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
      )}
      <input
        type="password"
        placeholder="Password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
      />
      <label>
        <input
          type="checkbox"
          checked={user.signUp}
          onChange={(e) => setUser({ ...user, signUp: e.target.checked })}
        />
        Sign up
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}

export default Page;
```

This is just a simple form with a user object state that keeps track of the login information. Depending on whether the user is signing up or signing in, it calls the Better Auth client’s sign-up or sign-in method respectively to actually sign the user in once submitted. If the operation is successful, the page then redirects the user to the homepage with the `onSuccess` callback using Next.js’s `useRouter` hook.

Try signing up for an account and you should be able to see a new User entry in the `user` collection in MongoDB Atlas! Better Auth should have also created the `session` and `account` collections to keep track of other data — you usually don’t have to worry about those.

### Closing sign-up

Now that your account exists, delete the `ALLOW_SIGNUP` line from `.env` and restart the dev server. From then on the server rejects new sign-ups, including requests sent straight to the API.

This matters because your blog decides who may post by checking the email address, and nothing verifies that a new account really owns the address it signed up with. With sign-up open, anyone who registered your email before you did could post as you. Create your account first, and never add `ALLOW_SIGNUP` to your live site. If you want other authors later, add [email verification](https://better-auth.com/docs/concepts/email) before opening sign-up again.

> **Heads up:** I sort of lied about the form being the last auth thing we have to do — but I actually didn’t lie. Adding the form was the last thing for implementing *authentication* (checking if someone’s credentials are correct and signing them in), but we still need to add *authorization*: actually checking whether the currently signed-in user has permission to post blog posts. We’ll be adding this when we get to the post creation page.

## Creating the Backend

Now we’re finally ready to start posting some blogs with Next.js’s **server actions**! Server actions are basically hidden API endpoints disguised as async functions that come with many Next.js optimization, fetching, and caching features that feel like magic.

Since we’ll be posting blogs with the `/post` route, add the file `actions.ts` in the `post` directory:

```typescript
"use server";

import Post from "@/lib/PostModel";
import dbConnect from "@/lib/mongoose";
import { initAuth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

export interface PostType {
  id: string;
  date: Date;
  title: string;
  content: string[];
}

export async function postBlog(post: PostType) {
  const requestHeaders = await headers();
  const auth = await initAuth();
  const session = await auth.api.getSession({ headers: requestHeaders });

  if (!session || session.user.email !== "YOUR_EMAIL_ADDRESS") {
    throw new Error("You are not allowed to publish posts.");
  }

  await dbConnect();
  const newPost = await Post.create(post);
  revalidatePath("/blogs");
  console.log(newPost);
}
```

Remember to put the `"use server"` directive at the top, as it tells Next.js to treat the `postBlog` function as an endpoint. A server action can be called directly, so it checks the Better Auth session and the same owner email used by the page before connecting to MongoDB. Replace `YOUR_EMAIL_ADDRESS` with the same address in the page guard. It then creates a Post object following the schema defined earlier and prints the new post.

Congrats, you just finished everything you need to do for the backend! Well — not really. You’ll still need to add the edit and delete methods in this file, but I’ll leave it to you to figure that out, good luck ;)

## Posting Your First Blog

Your frontend is now finally ready to talk to the backend and post some blog posts!

### The post page

Open the `page.tsx` file in the `post` folder and put in this code:

```tsx
import { postBlog } from "./actions";
import { initAuth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import PostForm from "@/components/PostForm";

async function Page() {
  await connection();
  const requestHeaders = await headers();
  const auth = await initAuth();
  const session = await auth.api.getSession({ headers: requestHeaders });
  // Replace this with your own email address!
  if (!session || session.user.email !== "YOUR_EMAIL_ADDRESS") redirect("/");

  return (
    <div>
      <h1>Create Blog</h1>
      <PostForm postBlog={postBlog} />
    </div>
  );
}

export default Page;
```

Remember the user authorization thing I mentioned before? `await connection()` makes the page [wait for a request](https://nextjs.org/docs/app/api-reference/functions/connection) before connecting to MongoDB. Better Auth uses the cookie in those headers to look up the user (`session.user`). It redirects the user back to the homepage if they’re not signed in, or if their email doesn’t match yours. The server action repeats this check because a page guard alone does not protect an action called directly.

For a multi-author blog, replace the owner email check in both the page and the server action with the same explicit allowlist. Do not remove the action-level authorization check.

### The post form

The page also imports the `postBlog` server action we just created, and passes it to the form component we’re about to create. Make the file `PostForm.tsx` in the `components` folder and paste this template:

```tsx
"use client";

import type { PostType } from "@/app/post/actions";
import { useState } from "react";
import { useRouter } from "next/navigation";

function PostForm({
  postBlog,
}: {
  postBlog: (post: PostType) => Promise<void>;
}) {
  const router = useRouter();
  const [newPost, setNewPost] = useState<PostType>({
    id: crypto.randomUUID(),
    date: new Date(),
    title: "",
    content: [""],
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await postBlog(newPost);
    router.push("/blogs/" + newPost.id);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={newPost.title}
        onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
      />
      {newPost.content.map((paragraph, i) => (
        <textarea
          key={i}
          placeholder="Content"
          value={paragraph}
          onChange={(e) => {
            const content = [...newPost.content];
            content[i] = e.target.value;
            setNewPost({ ...newPost, content: content });
          }}
        ></textarea>
      ))}
      <button
        type="button"
        onClick={() =>
          setNewPost({ ...newPost, content: [...newPost.content, ""] })
        }
      >
        Add paragraph
      </button>
      <button type="submit">Post</button>
    </form>
  );
}

export default PostForm;
```

This component takes in the `postBlog` server action as a prop (notice its type), calls it when the user submits the form, and redirects to the path of the new blog post. Other than the `"use client"` directive at the top — which marks this as a client component that handles React hooks and user interactions — everything else should look familiar, so I won’t explain further.

If you’ve followed the guide and set everything up correctly, when you create a new post on the `/post` page you should see a new Post object in the `posts` collection of the `blog` database when you click **Browse collections** in MongoDB Atlas! Amazing job so far, we only have a little more to go before your site is fully up and running!

## Making the Blog Page

### The individual blog page

You may have already noticed that after you create a blog, you get redirected to an empty page. This is because we haven’t added anything to the blog page yet, so go to `/app/blogs/[id]/page.tsx` and paste this in:

```tsx
import type { PostType } from "@/app/post/actions";
import { redirect } from "next/navigation";
import Post from "@/lib/PostModel";
import dbConnect from "@/lib/mongoose";
import { connection } from "next/server";

async function Page({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  await dbConnect();
  const post = (await Post.findOne({ id: id })) as PostType;
  if (!post) redirect("/");

  return (
    <div>
      <h1>{post.title}</h1>
      <div>{post.date.toLocaleDateString()}</div>
      <div>
        {post.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export default Page;
```

This is a server page component (since it doesn’t have the `"use client"` directive at the top), which is why it can be `async` to await the dynamic `[id]` param we’re passing as a prop to this page (notice its type). We then call `dbConnect` to reestablish the database connection and use the Mongoose model’s `findOne` method to get the post with the id we passed as the param, and cast it to the `PostType` type. If there isn’t a post with that id in the database, we redirect the user back to the homepage.

### The blogs list page

Now we just need to display all the blogs on the Blogs page! Go to `/app/blogs/page.tsx` and put this in:

```tsx
import type { PostType } from "../post/actions";
import Post from "@/lib/PostModel";
import dbConnect from "@/lib/mongoose";
import Link from "next/link";
import { connection } from "next/server";

async function Page() {
  await connection();
  await dbConnect();
  const allPosts = (await Post.find().sort({ date: -1 })) as PostType[];

  return (
    <div>
      {allPosts.length > 0 ? (
        allPosts.map((post) => (
          <Link href={`/blogs/${post.id}`} key={post.id}>
            <h2>{post.title}</h2>
            <div>{post.date.toLocaleDateString()}</div>
          </Link>
        ))
      ) : (
        <Link href="/post">No blogs yet, create one here!</Link>
      )}
    </div>
  );
}

export default Page;
```

Here `await connection()` makes sure the query runs again for each request. That keeps the list fresh after deployment. The `revalidatePath("/blogs")` call in the server action also invalidates the list after a new post.

Similar to the blog page, we’re connecting to the database and fetching all the items in the Post Mongoose model by using the `find` method with no argument, sorted by created date. A `Link` to the post page will be displayed instead if there are no posts.

Congrats, you’ve just finished basically everything for the blog site! If you’ve followed the guide and understood everything, you now have a complete fullstack system for you to post and view blogs!

Before moving on to the last section, deployment, there are still a few more things you need to do. First of all, the homepage is still empty — adding sections for recent and popular posts and navigation would be a good idea. Adding a sidebar to the individual blog page, or sorting/filtering/searching to the blogs page, could also let your users browse through all your posts more easily. These are just a few ideas; of course you are free to add whatever else you want to make your blog more complete!

## Launching your Blog

Good job building your own spaceship from those blueprints I gave you, astronaut. Now it’s finally time to launch this rocket and let other people see it!

To deploy your live Next.js blog site to the internet, you don’t actually have to buy a server or even a domain. In fact, most of the process has already been done for you!

### Deploying to Vercel

We will be using Vercel, the company that built Next.js itself, as the hosting service. Because Next.js is literally their product, all you need to do is:

1.  Upload your code to a GitHub repo (`git init` has already been done!).
2.  Add a new project in Vercel.
3.  Allow it to access and connect to your repo.

### Adding your environment variables

Before deploying, add `MONGO_URI`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` under **Environment Variables**. Use the full production address, including `https://`, for `BETTER_AUTH_URL`. Leave `ALLOW_SIGNUP` unset.

Now your live site has to reach the database. On the free plan, Vercel uses a different address all the time, so your own IP address in Atlas isn't enough anymore. In Atlas, open **Database & Network Access > IP Access List**, click **Add IP Address** and choose **Allow Access from Anywhere** (`0.0.0.0/0`). MongoDB's own [Vercel connection](https://www.mongodb.com/docs/atlas/reference/partner-integrations/vercel/) does the same, and it's free too. You can use it instead if you'd like a new database that Vercel sets up for you. It saves the address as `MONGODB_URI`, so change that name in `lib/mongoose.ts`.

From then on, only the password protects your database. Give the database user a long, random password, never put it in your code, and use this database only for your blog.

Click **Deploy**. If the final address differs, update `BETTER_AUTH_URL` and redeploy. Open `/blogs`, sign in at `/signin` and publish a new post. Now open `/blogs` in a private window. Your new post should appear without another deployment, and visiting `/post` while signed out should take you home.

## Closing Thoughts

Thank you so much for choosing this mission and staying with me for this entire duration. I’m sure this journey was quite long and you certainly encountered a few frustrating moments, but I’m also sure you learned a lot more about Next.js and backend in general, and had fun customizing and making the blog site truly your own. Making your own fullstack site from scratch is no easy feat, and you should be proud of yourself.

That’s all from me — show your blog to a friend when you’re done personalizing it and adding custom assets.

### Ideas to take it further

If you want to put your newly acquired web dev skills to good use, here are some potential suggestions and ideas for further improving your blog site, in no particular order:

1.  Implement a global search bar for blog posts that searches by title, content, tags, and other stuff.
2.  Add post engagement features like liking, commenting, and sharing.
3.  Right now the user can still click the nav bar sign-in link and go to the sign-in page (and either sign in or sign up) even when they’re already logged in — fix this.
4.  If a user tries to sign in without an account, inputs the wrong credentials, or if there’s a backend issue, nothing happens. Add an error warning to the login form.
5.  Add a way for users to log out.
6.  Add responsive design so the site looks and works well on all screen sizes.
7.  Add Markdown/MDX support for creating blog posts, to make the content more interesting and not just plain text.
8.  Add dark/light modes and a button to switch between them.
9.  Add a favicon to the blog site.
10.  Modify the auth system so certain accounts can also log in and post their own or collaborate on blog posts.
11.  Add tags to help people sort and filter blog posts more easily.
12.  Add image uploads so you can create thumbnails and insert photos in your posts.
13.  Add dynamically generated SEO for individual blog post pages, and static metadata to other pages, so search engines recognize your blog site.
14.  Make blog post URL paths more readable by using a “slug” instead of the UUID as the param.
15.  Make the 404 page more interesting by adding and customizing the `app/not-found.tsx` file.
16.  Instead of using Mongoose and MongoDB, use an ORM (e.g. Prisma or Drizzle) with a SQL database (e.g. PostgreSQL or MySQL) for relations, advanced operations, and native type safety.
