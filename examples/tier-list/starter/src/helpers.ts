// These helpers never change the arrays you pass in. They return new arrays,
// which is what React needs to notice that something changed.

// Move one item inside an array, from position `from` to position `to`.
export function arrayMove<T>(array: T[], from: number, to: number): T[] {
  const copy = [...array]
  const [item] = copy.splice(from, 1)
  copy.splice(to, 0, item)
  return copy
}

// Take the item at `from` out of `source` and put it into `destination` at `to`.
// Returns the new source and the new destination.
export function arrayTransfer<T>(source: T[], destination: T[], from: number, to: number): [T[], T[]] {
  const newSource = [...source]
  const [item] = newSource.splice(from, 1)
  const newDestination = [...destination]
  newDestination.splice(to, 0, item)
  return [newSource, newDestination]
}
