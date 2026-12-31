'use client'
// Whether the site shows its phone layout. On the server, and for the first moment in the browser, the answer is no.
import { useSyncExternalStore } from 'react'
import { PHONE } from '../../lib/sheet'

const subscribe = (changed: () => void) => {
  const mq = matchMedia(PHONE)
  mq.addEventListener('change', changed)
  return () => mq.removeEventListener('change', changed)
}

export const usePhone = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(PHONE).matches,
    () => false
  )
