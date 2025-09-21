import React from 'react'
import { Draggable } from 'react-beautiful-dnd'
import { useSelector, useDispatch } from 'react-redux'
import { deleteTask } from '../features/tasksSlice'

export default function TaskCard({ taskId, index }) {
    const task = useSelector(s => s.tasks.tasks[taskId])
    const dispatch = useDispatch()

    if (!task) return null

    return (
        <Draggable draggableId={taskId} index={index}>
            {(provided) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="mb-3 p-3 bg-gray-50 rounded border"
                >
                    <div className="flex justify-between items-start gap-2">
                        <div>
                            <h4 className="font-medium">{task.title}</h4>
                            <p className="text-sm text-gray-600">{task.description}</p>
                            <div className="mt-2 text-xs text-gray-500">
                                {task.category} • {task.priority} {task.dueDate ? `• due ${task.dueDate}` : ''}
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <button
                                onClick={() => dispatch(deleteTask({ taskId }))}
                                className="text-red-500 text-sm"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Draggable>
    )
}
