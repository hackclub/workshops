import { DragDropContext, DropResult } from '@hello-pangea/dnd'
import Tier from './components/Tier'
import { useTierState } from './useTierState'
import { arrayMove, arrayTransfer } from './helpers'

export default function App() {
  const [tiers, setTiers] = useTierState()

  function onDragEnd(result: DropResult) {
    if (!result.destination) return // dropped outside every tier

    const oldIndex = result.source.index
    const newIndex = result.destination.index
    const oldTierName = result.source.droppableId
    const newTierName = result.destination.droppableId

    if (oldTierName === newTierName) {
      // moved within the same tier
      setTiers((prevTiers) =>
        prevTiers.map((tier) =>
          tier.name === oldTierName ? { ...tier, data: arrayMove(tier.data, oldIndex, newIndex) } : tier
        )
      )
    } else {
      // moved to another tier
      setTiers((prevTiers) => {
        const oldTier = prevTiers.find((tier) => tier.name === oldTierName)!
        const newTier = prevTiers.find((tier) => tier.name === newTierName)!
        const [oldData, newData] = arrayTransfer(oldTier.data, newTier.data, oldIndex, newIndex)
        return prevTiers.map((tier) => {
          if (tier.name === oldTierName) return { ...tier, data: oldData }
          if (tier.name === newTierName) return { ...tier, data: newData }
          return tier
        })
      })
    }
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div>
        {tiers.map((tier) => (
          <Tier key={tier.name} className={tier.className} name={tier.name} data={tier.data} />
        ))}
      </div>
    </DragDropContext>
  )
}
