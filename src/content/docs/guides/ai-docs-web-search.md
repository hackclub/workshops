---
title: "Web Search for AI"
description: "Add real-time web search to an AI app using the Hack Club AI API."
topics: [AI]
category: "Use AI in your apps"
difficulty: intermediate
time: "30 minutes"
source: https://github.com/hackclub/ai-docs/blob/main/guide/web-search.md
license: none
changed: improved
---
Ground your AI responses with real-time web data from [Exa](https://docs.ai.hackclub.com/api/exa.html), which Hack Club AI gives you access to. This guide shows how to combine an AI model with web search for more accurate, up-to-date responses.

## Why Add Web Search?

LLMs have knowledge cutoffs and can hallucinate facts. By incorporating live search results into your prompts, you can:

- Provide current information (news, prices, events).
- Ground responses in verifiable sources and increase trustworthiness.
- Reduce hallucinations with real data.

## Getting Started

You need one key for both the AI model and the search: a **Hack Club AI** key ([get one here](/guides/ai-docs-getting-started/#get-a-key)). Save it in an environment variable called `HACK_CLUB_AI_API_KEY`, and keep it on your server, never in code that runs in the browser.

## Basic Pattern

The pattern is simple: search first, then include results in your prompt. The TypeScript example needs two packages: `npm install ai @openrouter/ai-sdk-provider`.

```ts
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { generateText } from 'ai';

const hackclub = createOpenRouter({
  apiKey: process.env.HACK_CLUB_AI_API_KEY,
  baseURL: 'https://ai.hackclub.com/proxy/v1',
});

async function searchWeb(query: string) {
  const res = await fetch('https://ai.hackclub.com/proxy/v1/exa/search', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.HACK_CLUB_AI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      numResults: 5,
      contents: { highlights: true },
    }),
  });
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  return res.json();
}

async function askWithSearch(question: string) {
  // 1. Search the web
  const searchResults = await searchWeb(question);
  
  // 2. Format results for the prompt
  const context = searchResults.results
    .map((r: any) => `[${r.title}](${r.url})\n${(r.highlights ?? []).join('\n')}`)
    .join('\n\n');

  // 3. Ask the AI with search context
  const { text } = await generateText({
    model: hackclub('qwen/qwen3-32b'),
    system: `You are a helpful assistant. Use the following web search results to answer questions accurately. Cite sources using markdown links.

Web search results:
${context}`,
    prompt: question,
  });

  return text;
}

// Example usage
const answer = await askWithSearch("What's happening at Hack Club right now?");
console.log(answer);
```

`highlights` asks Exa for the parts of each page that match your query. Without it, you only get titles and links.

## Narrow the Search

Change the JSON body to change what you get back.

### Recent pages
Only return pages published after a date.

```json
{
  "query": "Hack Club hackathon",
  "numResults": 5,
  "startPublishedDate": "2026-12-01T00:00:00.000Z",
  "contents": { "highlights": true }
}
```

### One website
Only search the sites you list.

```json
{
  "query": "how to start a club",
  "numResults": 5,
  "includeDomains": ["hackclub.com"],
  "contents": { "highlights": true }
}
```

## Python Example

```python
import requests
import os

def search_web(query: str) -> dict:
    response = requests.post(
        'https://ai.hackclub.com/proxy/v1/exa/search',
        headers={'Authorization': f'Bearer {os.environ["HACK_CLUB_AI_API_KEY"]}'},
        json={
            'query': query,
            'numResults': 5,
            'contents': {'highlights': True}
        }
    )
    response.raise_for_status()
    return response.json()

def ask_with_search(question: str) -> str:
    # Search the web
    results = search_web(question)
    
    # Format context
    context = "\n\n".join([
        f"[{r['title']}]({r['url']})\n" + "\n".join(r.get('highlights') or [])
        for r in results['results']
    ])
    
    # Call Hack Club AI
    response = requests.post(
        'https://ai.hackclub.com/proxy/v1/chat/completions',
        headers={'Authorization': f'Bearer {os.environ["HACK_CLUB_AI_API_KEY"]}'},
        json={
            'model': 'qwen/qwen3-32b',
            'messages': [
                {
                    'role': 'system',
                    'content': f'Use these web results to answer accurately. Cite sources.\n\n{context}'
                },
                {'role': 'user', 'content': question}
            ]
        }
    )
    
    return response.json()['choices'][0]['message']['content']

print(ask_with_search("What's happening at Hack Club right now?"))
```

## Tips

- **Be specific with queries** - More specific search queries yield better results.
- **Limit results** - 3-5 results is usually enough context without overwhelming the model. If you request too many, it can pollute the context and make it harder for the model to understand the question.
- **Use dates** - For time-sensitive topics, set `startPublishedDate` to a recent day.
- **Cite sources** - Instruct the model to cite sources so users can verify information.
- **Handle errors** - A search can fail, for example when you reach your spending limit. Check the status before you use the results, as the examples do.

## Limits

Searches count toward your normal Hack Club AI daily spending limit, the same one your AI requests use.

## Next Steps

- [Exa on Hack Club AI](https://docs.ai.hackclub.com/api/exa.html) - The search, similar pages, contents and answer endpoints
- [Exa API documentation](https://docs.exa.ai/) - Every request and response field
