import { createSlice } from '@reduxjs/toolkit';
import { mockTasks } from '../../data/mockTasks';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: mockTasks,
    selectedFilter: 'Tasks',
  },
  reducers: {
    addTask: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateTask: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.items.findIndex((t) => t.id === id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...updates };
      }
    },
    deleteTask: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((t) => t.id !== id);
    },
    toggleTask: (state, action) => {
      const id = action.payload;
      const index = state.items.findIndex((t) => t.id === id);
      if (index !== -1) {
        state.items[index].completed = !state.items[index].completed;
      }
    },
    setFilter: (state, action) => {
      state.selectedFilter = action.payload;
    }
  },
});

export const { addTask, updateTask, deleteTask, toggleTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
