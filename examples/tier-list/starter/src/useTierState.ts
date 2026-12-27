import { useState } from 'react'

export interface Item {
  id: string
  imageUrl: string
}

export interface TierData {
  name: string // must be unique
  className: string // only applied to the box with the tier name
  data: Item[] // every item id must be unique
}

const initialTiers: TierData[] = [
  { name: 'S', className: 'bg-red-400', data: [] },
  { name: 'A', className: 'bg-orange-400', data: [] },
  { name: 'B', className: 'bg-yellow-400 text-black', data: [] },
  { name: 'C', className: 'bg-lime-400 text-black', data: [] },
  { name: 'D', className: 'bg-sky-400', data: [] },
  {
    name: 'Unranked',
    className: 'bg-zinc-700',
    data: [
      { id: '1', imageUrl: 'items/circle.svg' },
      { id: '2', imageUrl: 'items/square.svg' },
      { id: '3', imageUrl: 'items/triangle.svg' },
      { id: '4', imageUrl: 'items/star.svg' },
      { id: '5', imageUrl: 'items/heart.svg' },
      { id: '6', imageUrl: 'items/diamond.svg' },
      { id: '7', imageUrl: 'items/hexagon.svg' },
      { id: '8', imageUrl: 'items/moon.svg' },
    ],
  },
]

export function useTierState() {
  return useState<TierData[]>(initialTiers)
}
