// The questions at the end of the home page. The same text goes into the page's structured data (src/lib/head.ts) and into
// /llms.txt, so a person, a search engine and an assistant all read the same answers.
import { getGuides, getPrograms } from './guides'
import { NAME, OLD_NAME } from './site'

export type Question = {
  q: string
  a: string
  link?: { label: string; href: string }
}

export async function getQuestions(): Promise<Question[]> {
  const [guides, programs] = [
    (await getGuides()).length,
    (await getPrograms()).length
  ]
  return [
    {
      q: `What is ${NAME}?`,
      a: `${NAME} is a free library of ${guides} step-by-step guides for building real things: websites, games, bots, PCBs, CAD models and more. Hack Clubbers write them, for a club meeting or for building on your own.`
    },
    {
      q: `Where did ${OLD_NAME} go?`,
      a: `You're in the right place. ${OLD_NAME} is now called ${NAME}. It has the guides from workshops.hackclub.com, jams.hackclub.com and guides.hackclub.com, plus the ones YSWS programs wrote.`
    },
    {
      q: 'Are the guides free?',
      a: "Yes. Every guide is free to read, and you don't need an account. A hardware project can still need parts."
    },
    {
      q: 'Which Hack Club guide should a beginner start with?',
      a: "Pick one marked Beginner that takes an hour or less, about something you'd like to have made.",
      link: {
        label: 'See the beginner guides',
        href: '/?level=beginner#guides'
      }
    },
    {
      q: 'What is a YSWS guide?',
      a: `YSWS means "You Ship, We Ship": you build and share a project, and Hack Club sends you something for it. A YSWS guide helps you make a project for one of those programs. This site lists ${programs} programs, each with its own page.`
    },
    {
      q: 'Can I write a guide?',
      a: 'Yes. A guide is one Markdown file that you send as a pull request on GitHub.',
      link: { label: 'How to write a guide', href: '/docs/write/' }
    }
  ]
}
