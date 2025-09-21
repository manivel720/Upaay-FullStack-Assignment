import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Column from './Column'
import { DragDropContext } from 'react-beautiful-dnd'
import { reorderWithinColumn, moveTask } from '../features/tasksSlice'

export default function Board({ openAddModal }) {
    const { columns, columnOrder } = useSelector(s => s.tasks)
    const dispatch = useDispatch()

    const onDragEnd = (result) => {
        const { destination, source, draggableId } = result
        if (!destination) return
        // same column reordering
        if (destination.droppableId === source.droppableId && destination.index === source.index) return
        if (source.droppableId === destination.droppableId) {
            dispatch(reorderWithinColumn({ columnId: source.droppableId, startIndex: source.index, endIndex: destination.index }))
        } else {
            // move across columns
            dispatch(moveTask({
                sourceColumnId: source.droppableId,
                destColumnId: destination.droppableId,
                taskId: draggableId,
                destIndex: destination.index
            }))
        }
    }

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {columnOrder.map(colId => (
                    <Column key={colId} column={columns[colId]} openAddModal={() => openAddModal(colId)} />
                ))}
            </div>
        </DragDropContext>
    )
}
