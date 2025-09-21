import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../features/tasksSlice'

export default function AddTaskModal({ defaultColumn = 'todo', onClose }) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priority, setPriority] = useState('Low')
    const [category, setCategory] = useState('Feature')
    const [column, setColumn] = useState(defaultColumn)
    const dispatch = useDispatch()

    const submit = (e) => {
        e.preventDefault()
        if (!title.trim()) return
        dispatch(addTask({ title, description, columnId: column, priority, category }))
        onClose()
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <form onSubmit={submit} className="bg-white w-full max-w-md p-6 rounded shadow">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Add Task</h3>
                    <button type="button" onClick={onClose} className="text-gray-600">Close</button>
                </div>

                <input
                    className="w-full mb-2 p-2 border rounded"
                    placeholder="Title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <textarea
                    className="w-full mb-2 p-2 border rounded"
                    placeholder="Description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />

                <div className="flex gap-2 mb-3">
                    <select
                        className="p-2 border rounded"
                        value={priority}
                        onChange={e => setPriority(e.target.value)}
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>

                    <select
                        className="p-2 border rounded"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        <option>Feature</option>
                        <option>Bug</option>
                        <option>Chore</option>
                    </select>

                    <select
                        className="p-2 border rounded"
                        value={column}
                        onChange={e => setColumn(e.target.value)}
                    >
                        <option value="todo">To Do</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>

                <div className="flex justify-end gap-2">
                    <button type="button" onClick={onClose} className="px-3 py-1 rounded border">Cancel</button>
                    <button type="submit" className="px-3 py-1 rounded bg-indigo-600 text-white">Add</button>
                </div>
            </form>
        </div>
    )
}
