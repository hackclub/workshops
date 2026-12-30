---
title: "Get your own domain"
description: "Connect your deployed site to a dino.icu subdomain with a pull request to hackclub/dns."
type: guide
authors:
  - { name: "Macondo" }
ysws: macondo
topics: [Web]
difficulty: beginner
time: "30 minutes plus the review"
source: "https://macondo.hackclub.com/docs/pull-request-guide"
changed: rewritten
---

Want a custom domain like `yourname.dino.icu` for your project? [Hack Club's DNS repo](https://github.com/hackclub/dns) accepts requests for free `dino.icu` subdomains. All you need is a [GitHub account](https://github.com) and a site you've already deployed.

Never opened a pull request before? That's completely fine. Everything here happens in your browser.

## Pick a name and tell your host

Search [dino.icu.yaml](https://github.com/hackclub/dns/blob/main/dino.icu.yaml) for your name followed by a colon. If someone already uses it, pick another. Read the guidelines at the top of the file.

Open your project's custom domain settings at your host and add the full name, for example `yourname.dino.icu`. [On Vercel](https://vercel.com/docs/domains/working-with-domains/add-a-domain), go to **Settings → Domains → Add Existing**. Keep the DNS instructions open. Your host needs to know which project to serve when that name is requested.

## Step 1: Fork the Repo

Go to [github.com/hackclub/dns](https://github.com/hackclub/dns).

Click the **Fork** button in the top right corner. This creates your own copy of the repo under your GitHub account.

## Step 2: Edit the File

After forking, you'll be on your copy of the repo. You can edit files directly in your browser.

Open the `dino.icu.yaml` file and click the pencil icon to edit it.

Find the right spot **alphabetically** based on your subdomain name and add your entry:

```yaml
yourname: # your-email@example.com U012AB345CD
  - type: CNAME
    value: target.example.com.
```

- Replace `yourname` with the subdomain you want (e.g., `hello` gives you `hello.dino.icu`)
- Replace `target.example.com.` with the CNAME target shown by your host. Leave out `https://` and any path. End the hostname with exactly one dot.
- If your host gives you an IPv4 address, use `type: A` and that address without a trailing dot.
- Include a Slack member ID or email address in the comment. This file is public.

### If your host asks for verification

Vercel may also ask for a TXT record. Use the **exact** record name and value it shows. Drop the final `.dino.icu` from the name for this file. For example, `_vercel.yourname.dino.icu` becomes `_vercel.yourname`. If the key doesn't exist, add it in alphabetical order.

```yaml
_vercel.yourname:
  type: TXT
  values:
    - "vc-domain-verify=yourname.dino.icu,replace-with-your-token"
```

If the host requests `_vercel.dino.icu`, search for `_vercel:` first. If it already has a `values:` list, add **only** the indented list item. Preserve every existing record. If it has a single `value:`, ask a maintainer how to extend it in your pull request. Never add a duplicate key.

## Step 3: Commit your changes

Click **Commit changes**. Write a short message like “Add yourname.dino.icu”, create a new branch in your fork and confirm the commit.

## Step 4: Open the Pull Request

Choose **Compare & pull request** on your fork. If the banner is missing, go to **Pull requests → New pull request → compare across forks**. Set the base to `hackclub/dns` and the head to your branch in your fork. Check that only your entries changed.

- Add a title (e.g., "Add yourname.dino.icu")
- Optionally add a description
- Click **Create pull request**

Check the automated tests on your pull request. An alphabetical ordering error often means you need to move your new entry.

If a reviewer asks for changes, commit to your fork instead of closing the PR and opening a new one. Your existing PR automatically picks up new commits on the same branch.

## Check your site

Once the change is merged and deployed, return to your host and retry verification. DNS changes and HTTPS certificate setup can take time. When your host shows the domain as ready, open `https://yourname.dino.icu` with your own name in a private window. You should see the same project as at your original deployment URL.

If you see “site not found”, check that the full domain is attached to the right project. If verification stays pending, compare the record name, type and value with the host's instructions.
