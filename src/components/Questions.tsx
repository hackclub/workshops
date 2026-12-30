// The questions at the end of the home page (src/lib/questions.ts), all open, so nothing has to be clicked to be read.
import Link from 'next/link'
import { getQuestions } from '../lib/questions'

export async function Questions() {
  return (
    <section className="questions not-content" aria-labelledby="questions">
      <h2 id="questions">Questions</h2>
      <dl>
        {(await getQuestions()).map(({ q, a, link }) => (
          <div key={q}>
            <dt>{q}</dt>
            <dd>
              {a}
              {link && (
                <>
                  {' '}
                  <Link href={link.href}>{link.label}</Link>.
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
