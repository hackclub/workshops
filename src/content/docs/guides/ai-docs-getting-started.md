---
title: "Get started with Hack Club AI"
description: "Make an API key, send requests and stay within the rules and rate limits."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://docs.ai.hackclub.com/guide/authentication"
topics: [AI]
languages: ["Python", "JavaScript"]
difficulty: beginner
time: "15 minutes"
finish: false
imported: true
---

## Authentication

All API requests require authentication using an API key.

### Using Your API Key

Include your API key in the `Authorization` header as a Bearer token:

```
Authorization: Bearer YOUR_API_KEY
```

### Managing API Keys

* Create and manage keys from your [dashboard](https://ai.hackclub.com/dashboard) - give each key a descriptive name for easy identification (e.g. `CraftAI`)
* You can have up to **50 active API keys.**
* Never share your API keys or commit them to version control. It's your job to look after them!
* Never use your API keys in client-side code - attackers can steal them and use them to make requests on your behalf.

### Example Request

```bash
curl https://ai.hackclub.com/proxy/v1/chat/completions \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen/qwen3-32b",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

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

Each request reserves its estimated cost up front and is charged what the provider actually reports when it finishes, so you aren't charged for requests that fail upstream. Requests that would take you over the limit get a `402 Payment Required` response. Need a higher limit? Email hey@mahadk.com.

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
