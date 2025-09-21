import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice'
import { loadState, saveState } from '../utils/localStorage'

const persisted = loadState()

const store = configureStore({
    reducer: {
        tasks: tasksReducer
    },
    preloadedState: persisted
})

// Subscribe to store updates and persist state
store.subscribe(() => {
    saveState({
        tasks: store.getState().tasks
    })
})

export default store
