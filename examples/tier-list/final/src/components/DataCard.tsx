import { Draggable } from '@hello-pangea/dnd'

interface DataCardProps {
  id: string // a unique identifier, so we know what's getting dragged
  index: number // the item's position within the tier
  imageUrl: string // the image
}

export default function DataCard({ id, index, imageUrl }: DataCardProps) {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided) => (
        <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
          <img className="w-16" src={imageUrl} alt="" />
        </div>
      )}
    </Draggable>
  )
}
