import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

const initialState = {
    columns: {
        todo: { id: 'todo', title: 'To Do', taskIds: [] },
        inprogress: { id: 'inprogress', title: 'In Progress', taskIds: [] },
        done: { id: 'done', title: 'Done', taskIds: [] },
    },
    columnOrder: ['todo', 'inprogress', 'done'],
    tasks: {
        // example
        // 'task-1': { id: 'task-1', title: 'Sample', description: 'desc', priority: 'Low', category: 'Feature', dueDate: '2025-09-30'}
    },
    filters: {
        category: 'All',
        priority: 'All'
    }
}

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask: {
            reducer(state, action) {
                const { id, title, description, columnId, priority, category, dueDate } = action.payload
                state.tasks[id] = { id, title, description, priority, category, dueDate }
                state.columns[columnId].taskIds.unshift(id)
            },
            prepare({ title, description, columnId, priority='Low', category='General', dueDate=null }) {
                return {
                    payload: {
                        id: uuidv4(),
                        title,
                        description,
                        columnId,
                        priority,
                        category,
                        dueDate,
                    }
                }
            }
        },
        moveTask(state, action) {
            // payload: { sourceColumnId, destColumnId, taskId, destIndex }
            const { sourceColumnId, destColumnId, taskId, destIndex } = action.payload
            // remove from source
            state.columns[sourceColumnId].taskIds = state.columns[sourceColumnId].taskIds.filter(id => id !== taskId)
            // insert into dest
            state.columns[destColumnId].taskIds.splice(destIndex, 0, taskId)
        },
        reorderWithinColumn(state, action) {
            // payload: { columnId, startIndex, endIndex }
            const { columnId, startIndex, endIndex } = action.payload
            const arr = state.columns[columnId].taskIds
            const [removed] = arr.splice(startIndex, 1)
            arr.splice(endIndex, 0, removed)
        },
        deleteTask(state, action) {
            const { taskId } = action.payload
            delete state.tasks[taskId]
            for (const col of Object.values(state.columns)) {
                col.taskIds = col.taskIds.filter(id => id !== taskId)
            }
        },
        setFilter(state, action) {
            state.filters = { ...state.filters, ...action.payload }
        },
        importState(state, action) {
            return action.payload
        }
    }
})

export const { addTask, moveTask, reorderWithinColumn, deleteTask, setFilter, importState } = tasksSlice.actions
export default tasksSlice.reducer