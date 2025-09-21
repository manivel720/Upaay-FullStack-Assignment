import React, { useState } from 'react'
import Board from './Board'
import FilterBar from './FilterBar'
import AddTaskModal from './AddTaskModal'

export default function App() {
    const [showAdd, setShowAdd] = useState(false)
    const [defaultColumn, setDefaultColumn] = useState('todo')

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <header className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold">Creative Upaay — Dashboard</h1>
                <div className="flex gap-4">
                    <button
                        className="px-4 py-2 bg-indigo-600 text-white rounded"
                        onClick={() => {
                            setDefaultColumn('todo')
                            setShowAdd(true)
                        }}
                    >
                        + Add Task
                    </button>
                </div>
            </header>

            <main>
                <FilterBar onAdd={() => {
                    setDefaultColumn('todo')
                    setShowAdd(true)
                }} />
                <Board openAddModal={(colId) => {
                    setDefaultColumn(colId)
                    setShowAdd(true)
                }} />
            </main>

            {showAdd && (
                <AddTaskModal
                    defaultColumn={defaultColumn}
                    onClose={() => setShowAdd(false)}
                />
            )}
        </div>
    )
}