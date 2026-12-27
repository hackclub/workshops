'use client'
// "We'd love to see what you've made!" at the end of a workshop. It sends a link to Hack Club's Airtable (src/app/api/share).
import { useState, type SubmitEvent } from 'react'

export function ShareForm({ workshop }: { workshop: string }) {
  const [state, setState] = useState<'ready' | 'sending' | 'sent' | 'failed'>(
    'ready'
  )
  const submit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    const ok = await fetch('/api/share/', {
      method: 'POST',
      body: JSON.stringify({
        URL: new FormData(form).get('url'),
        Workshop: workshop
      }),
      headers: { 'Content-Type': 'application/json' }
    }).then(
      r => r.ok,
      () => false
    )
    if (ok) form.reset()
    setState(ok ? 'sent' : 'failed')
  }
  return (
    <form className="share" onSubmit={submit}>
      <label htmlFor="share-url">
        We'd love to see what you've made! Paste a link to your project.
      </label>
      <input
        id="share-url"
        name="url"
        type="url"
        required
        maxLength={2000}
        placeholder="https://github.com/you/your-project"
      />
      <button className="btn" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending' : 'Share'}
      </button>
      <p role="status">
        {state === 'sent' &&
          "Thank you for sharing, we can't wait to check it out!"}
        {state === 'failed' && "That didn't go through. Please try again."}
      </p>
    </form>
  )
}
