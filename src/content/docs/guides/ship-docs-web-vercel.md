---
title: "Deploying a Web App with Vercel"
description: "Put a web app on the internet with Vercel, including environment variables."
type: guide
authors:
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/web/vercel.mdx"
topics: [Web]
languages: []
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
---

Vercel is a cloud platform that makes it easy to deploy full-stack web applications. The free tier is generous and perfect for demo projects!

## What You'll Need

- A [Vercel account](https://vercel.com/signup) (free)
- A GitHub account with your project pushed to a repository

---

## Deploying Your Project

### Select the Hobby plan

Go to [vercel.com/signup](https://vercel.com/signup). First, you'll be asked to pick a plan type. Select **"I'm working on personal projects" (Hobby)**.

![Select the Hobby plan](https://cdn.hackclub.com/01a2b4ab-b4ce-795c-8d59-9ce8e0a09e3e/vercel-signup.png)

:::caution[Don't pick Pro!]
The Pro plan is for commercial projects and will cost money after free trial! The **Hobby** plan is free and works perfectly for personal projects.
:::

### Enter your name

Enter your name and click **Continue**.

![Enter your name and continue](https://cdn.hackclub.com/01a2b4ab-be30-77be-a2a6-a9063ef6488c/vercel-signup-2.png)

### Connect with GitHub

You'll be asked how to create your account. Select **Continue with GitHub**.

![Continue with GitHub to create your account](https://cdn.hackclub.com/01a2b4ab-c6a5-7707-9d05-64bc951cca05/vercel-signup-3.png)

:::note[Why GitHub?]
Signing up with GitHub directly connects your repos to Vercel, so it can automatically detect and deploy your projects. If you sign up with another method, you'll need to manually connect your GitHub account in settings later anyway.
:::

### Create a new project

From your Vercel dashboard, click **Add New -> Project**.

![Add new project button on Vercel dashboard](https://cdn.hackclub.com/01a2b4ab-ccde-78e1-9c51-7e82d17e0dba/vercel-new-project.png)

### Import your repository

You'll see a list of your GitHub repos. Find your project and click **Import**.

![Import Git repository screen](https://cdn.hackclub.com/01a2b4ab-d460-7e86-8b4a-afa8f023a97d/vercel-import-repo.png)

### Configure build settings

:::note
For most frameworks, you won't need to change anything - Vercel handles it automatically.
:::

![Configure project build settings](https://cdn.hackclub.com/01a2b4ab-dabf-7bd5-a85d-08ae247b49f5/vercel-build-settings.png)

### Add environment variables (if needed)

If your app uses environment variables (API keys, database URLs, etc.), expand the **Environment Variables** section and add them here.

:::caution[Don't hardcode secrets!]
Never put API keys or database credentials directly in your code. Use environment variables in Vercel and access them via `process.env.YOUR_VARIABLE`.
:::

![Environment variables configuration](https://cdn.hackclub.com/01a2b4ab-e13c-7e56-94de-df5530cd8695/vercel-env-vars.png)

### Deploy

Click **Deploy** and watch Vercel build your project. Once complete, you'll get a live URL like:

```
https://project-name.vercel.app
```

![Successful deployment screen with URL](https://raw.githubusercontent.com/hackclub/ship/main/public/docs/web/images/vercel-deploy-success.png)

Done. Your site is now live.

---

## Troubleshooting

:::caution[Build failing?]
Check the build logs in the Vercel dashboard under **Deployments -> [commit] -> Build Logs**.
:::

:::caution[Environment variables not working?]
Make sure the variable is added for the correct environment (Production, Preview, Development).
:::

:::danger[API routes returning 404?]
Check that your API files are in the correct directory for your framework (`app/api/` for Next.js App Router, `pages/api/` for Pages Router, or `api/` for Vercel serverless functions).
:::

---

## What's Next?

Your URL (e.g., `project-name.vercel.app`) is your public link. Make sure it works and that any login/auth features allow account creation!
