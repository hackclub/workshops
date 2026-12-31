const wordpos = new WordPOS({
  dictPath: 'https://cdn.jsdelivr.net/npm/wordpos-web@1.0.2/dict'
})
const box = document.querySelector('#sentence')

async function updateBackground() {
  const sentence = box.value
  if (!sentence.trim()) {
    document.body.style.backgroundColor = 'red'
    return
  }

  const types = await wordpos.getPOS(sentence)
  if (box.value !== sentence) return

  const color = (
    90 * types.verbs.length +
    30 * types.adverbs.length +
    45 * types.nouns.length +
    60 * types.adjectives.length +
    15 * types.rest.length
  ) % 360

  document.body.style.backgroundColor = `hsl(${color}, 100%, 50%)`
}

updateBackground()
box.addEventListener('input', updateBackground)
