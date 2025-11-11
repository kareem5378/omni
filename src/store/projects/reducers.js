import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: [],
  isLoading: false,
  error: null,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    fetchProjectsRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchProjectsSuccess: (state, action) => {
      state.isLoading = false;
      state.projects = action.payload;
    },
    fetchProjectsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    createProjectRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    createProjectSuccess: (state, action) => {
      state.isLoading = false;
      state.projects.push(action.payload);
    },
    createProjectFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    updateProjectRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    updateProjectSuccess: (state, action) => {
      state.isLoading = false;
      state.projects = state.projects.map((project) =>
        project.id === action.payload.id ? action.payload : project
      );
    },
    updateProjectFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    deleteProjectRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    deleteProjectSuccess: (state, action) => {
      state.isLoading = false;
      state.projects = state.projects.filter(
        (project) => project.id !== action.payload
      );
    },
    deleteProjectFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const projectsActions = projectsSlice.actions;
export default projectsSlice.reducer;
