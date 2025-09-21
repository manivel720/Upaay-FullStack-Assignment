import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '../features/tasksSlice'

export default function FilterBar() {
    const dispatch = useDispatch()
    const filters = useSelector(s => s.tasks.filters)

    return (
        <div className="mb-4 flex items-center justify-between">
            <div className="flex gap-2">
                <select
                    value={filters.category}
                    onChange={e => dispatch(setFilter({ category: e.target.value }))}
                    className="p-2 rounded border"
                >
                    <option value="All">All</option>
                    <option value="Feature">Feature</option>
                    <option value="Bug">Bug</option>
                    <option value="Chore">Chore</option>
                </select>

                <select
                    value={filters.priority}
                    onChange={e => dispatch(setFilter({ priority: e.target.value }))}
                    className="p-2 rounded border"
                >
                    <option value="All">All</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

            <div className="text-sm text-gray-600">
                Filters applied: {filters.category}, {filters.priority}
            </div>
        </div>
    )
}
