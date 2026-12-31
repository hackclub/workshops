---
title: "Get started with Hack Club AI"
description: "Make an API key, send requests and stay within the rules and rate limits."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://docs.ai.hackclub.com/guide/authentication.html"
topics: [AI]
languages: ["Bash"]
difficulty: beginner
time: "15 minutes"
finish: false
imported: true
changed: improved
---

## Get a key

Hack Club AI is for teens 18 and under. Read the [current rules and limits](https://docs.ai.hackclub.com/guide/rules.html) first. We'll send a short message from your terminal and find the answer in the JSON response.

1. Open [Hack Club AI](https://ai.hackclub.com/) and choose **Sign in with Hack Club**. Follow the prompts to sign in or set up your account and complete any requested identity verification.
2. Open the [dashboard](https://ai.hackclub.com/dashboard). In the API keys section, create a key and give it a name you'll recognize, like `first-chat`.
3. Copy the new key into a password manager. In a Bash terminal (Git Bash on Windows works too, and on a Mac run `bash` first), run the line below. Paste the key at the prompt and press Enter. It's normal for nothing to appear while you paste.

```bash
read -rs -p "Hack Club AI key: " HC_AI_KEY; echo
```

The shell now holds the key in `HC_AI_KEY` for this session. The curl command below sends it in the `Authorization` header as a Bearer token.

### Managing API Keys

* Create and manage keys from your [dashboard](https://ai.hackclub.com/dashboard) - give each key a descriptive name for easy identification (e.g. `CraftAI`)
* You can have up to **50 active API keys.**
* Never share your API keys or commit them to version control. It's your job to look after them!
* Never use your API keys in client-side code - attackers can steal them and use them to make requests on your behalf.

### Example Request

```bash
curl https://ai.hackclub.com/proxy/v1/chat/completions \
  -H "Authorization: Bearer $HC_AI_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen/qwen3-32b",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

Look for `choices` in the JSON, then read the first entry's `message.content`. That's the model's reply! Change `Hello!` to a question and run the curl command again. If you see an error instead, check the status table below.

When you're done, run `unset HC_AI_KEY`. Check your usage on the dashboard and revoke the test key if you no longer need it. For more examples, see the [API reference](/guides/ai-docs-api-reference/).

### Use it with the Vercel AI SDK

Building something in JavaScript or TypeScript? The [Vercel AI SDK](https://ai-sdk.dev/docs/ai-sdk-core/overview) works with Hack Club AI too. Install it with the OpenRouter provider:

```bash
npm install ai @openrouter/ai-sdk-provider
```

Set your key as `HACK_CLUB_AI_API_KEY` on your server, then point the provider at Hack Club AI:

```ts
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { generateText } from 'ai';

const hackclub = createOpenRouter({
  apiKey: process.env.HACK_CLUB_AI_API_KEY,
  baseURL: 'https://ai.hackclub.com/proxy/v1',
});

const { text } = await generateText({
  model: hackclub('qwen/qwen3-32b'),
  system: 'You are a helpful assistant.',
  prompt: 'What is the capital of Peru?',
});

console.log(text);
```

This code belongs on a server, never in the browser, because everyone could read your key there.

## Rules & Rate Limiting

### Rules

1. **For teens.** This service is for teens 18 and under only. Hack Club is a charity — please do not abuse this service.

2. **No coding agents.** You are not allowed to use this service with coding agents like Cursor.

3. **No proxies.** You are not allowed to use this service to create proxies or other tools that allow others to access the API without them also abiding by these rules.

4. **No resale.** You are not allowed to resell this service or use it to create a service that resells AI to others.

5. Don't use this service with OpenClaw or similar tools like Hermes Agent or NanoClaw. They waste tokens and provide little benefit.

6. **Follow the Code of Conduct.** You are not allowed to use this service to create tools that intentionally violate the [Code of Conduct](https://hackclub.com/conduct). Don't try to generate explicit imagery or text, malware, or other harmful content.

### Daily Spending Limit

Every account can spend **$3 per day** across all endpoints. The day resets at 00:00 UTC.

Each request reserves its estimated cost up front and is charged what the provider actually reports when it finishes, so you aren't charged for requests that fail upstream. Requests that would take you over the limit get a `402 Payment Required` response.

Your spend for today is shown at the top of your [dashboard](https://ai.hackclub.com/dashboard).

### Rate Limiting

Every user can make **7,500 requests per 30 minutes**, shared across all endpoints.

When you exceed the rate limit, the API returns `429 Too Many Requests` with a `Retry-After` header saying how many seconds to wait.

### Errors

Errors are returned as JSON with an `error` message:

```json
{ "error": "Rate limit exceeded. Retry in 42s." }
```

| Status | Meaning |
|--------|---------|
| `400` | The request body is invalid (not JSON, or missing a required field). |
| `401` | The API key is missing or invalid. |
| `402` | You've reached your daily spending limit. |
| `403` | Your account is banned, needs identity verification, or the request was blocked by the rules above. |
| `429` | You've hit the rate limit. Wait for the time in `Retry-After`. |

Errors from the upstream model provider (for example, an unknown model ID) are passed through with the provider's status code and body.
