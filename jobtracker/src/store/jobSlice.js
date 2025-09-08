// src/store/jobSlice.js
import { createSlice } from '@reduxjs/toolkit';

const jobSlice = createSlice({
  name: 'jobs',
  initialState: {
    list: [],
    loading: false,
    error: null,
    filter: 'all', // 'all', 'applied', 'interview', 'hired', 'rejected'
  },
  reducers: {
    setJobs: (state, action) => {
      state.list = action.payload;
    },
    addJob: (state, action) => {
      state.list.unshift(action.payload); // add to top
    },
    updateJob: (state, action) => {
      const index = state.list.findIndex(job => job.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteJob: (state, action) => {
      state.list = state.list.filter(job => job.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setJobs, addJob, updateJob, deleteJob, setFilter, setLoading, setError } = jobSlice.actions;

export default jobSlice.reducer;