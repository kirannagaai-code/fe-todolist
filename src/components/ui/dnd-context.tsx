import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from 'react'
import { type Todo } from '../../types/domain'

interface DragDropContextValue {
  todos: Todo[]
  setTodos: Dispatch<SetStateAction<Todo[]>>
  activeId: string | null
  setActiveId: Dispatch<SetStateAction<string | null>>
  isDragging: boolean
  setIsDragging: Dispatch<SetStateAction<boolean>>
  onMove: (activeId: string, overId: string) => void
}

const DragDropContext = createContext<DragDropContextValue | null>(null)

export function DragDropProvider({
  children,
  initialTodos,
}: {
  children: ReactNode
  initialTodos: Todo[]
}) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const onMove = (activeId: string, overId: string) => {
    if (activeId === overId) return
    setTodos((items) => {
      const oldIndex = items.findIndex((item) => item.id === activeId)
      const newIndex = items.findIndex((item) => item.id === overId)
      if (oldIndex === -1 || newIndex === -1) return items

      const newItems = Array.from(items)
      const [removed] = newItems.splice(oldIndex, 1)
      newItems.splice(newIndex, 0, removed)
      return newItems
    })
  }

  return (
    <DragDropContext.Provider
      value={{
        todos,
        setTodos,
        activeId,
        setActiveId,
        isDragging,
        setIsDragging,
        onMove,
      }}
    >
      {children}
    </DragDropContext.Provider>
  )
}

export function useDragDrop() {
  const context = useContext(DragDropContext)
  if (!context) {
    throw new Error('useDragDrop must be used within a DragDropProvider')
  }
  return context
}
