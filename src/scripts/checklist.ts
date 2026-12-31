// A task list in a guide ("- [ ] step") renders with greyed-out boxes. This makes them tickable, and
// remembers the ticks in this browser, per page, so a reader can come back to a checklist later.
const KEY = 'guides:checklist:'

export function setUpChecklist() {
  const items = document.querySelectorAll<HTMLLIElement>(
    '.sl-markdown-content li.task-list-item'
  )
  if (!items.length) return
  const store = KEY + location.pathname
  let saved: Record<string, boolean> = {}
  try {
    saved = JSON.parse(localStorage.getItem(store) ?? '{}')
  } catch {
    /* private mode or bad data: start fresh */
  }
  const save = () => {
    const state: Record<string, boolean> = {}
    items.forEach((li, i) => {
      if (
        li.querySelector<HTMLInputElement>(':scope > input[type=checkbox]')
          ?.checked
      )
        state[i] = true
    })
    try {
      Object.keys(state).length
        ? localStorage.setItem(store, JSON.stringify(state))
        : localStorage.removeItem(store)
    } catch {
      /* storage full or blocked */
    }
  }
  items.forEach((li, i) => {
    const box = li.querySelector<HTMLInputElement>(
      ':scope > input[type=checkbox]'
    )
    if (!box) return
    box.disabled = false
    box.checked = !!saved[i]
    li.classList.toggle('done', box.checked)
    box.addEventListener('change', () => {
      li.classList.toggle('done', box.checked)
      save()
    })
    // A click on the words ticks the box too, but a click on a link or code in them does not.
    li.addEventListener('click', e => {
      if ((e.target as HTMLElement).closest('a, input, button')) return
      if (window.getSelection()?.toString()) return
      box.click()
    })
  })
}
