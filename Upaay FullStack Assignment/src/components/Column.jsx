import React from 'react'
import { Droppable } from 'react-beautiful-dnd'
import TaskCard from './TaskCard'
import { useSelector } from 'react-redux'

export default function Column({ column, openAddModal }) {
    const tasks = useSelector(s => s.tasks.tasks)
    const filters = useSelector(s => s.tasks.filters)

    const filteredTaskIds = column.taskIds.filter(id => {
        const t = tasks[id]
        if (!t) return false
        if (filters.category !== 'All' && t.category !== filters.category) return false
        if (filters.priority !== 'All' && t.priority !== filters.priority) return false
        return true
    })

    return (
        <div className="bg-white rounded shadow p-4 flex flex-col">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold">{column.title}</h3>
                <button className="text-sm px-2 py-1 bg-indigo-50 rounded" onClick={openAddModal}>+ Add</button>
            </div>

            <Droppable droppableId={column.id}>
                {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} className="flex-1 min-h-[120px]">
                        {filteredTaskIds.map((taskId, index) => (
                            <TaskCard key={taskId} taskId={taskId} index={index} />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    )
}
