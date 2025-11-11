import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  open: false,
  message: "",
  type: "info",
};

const snackbarSlice = createSlice({
  name: "snackbar",
  initialState,
  reducers: {
    showToast: (state, action) => {
      state.open = true;
      state.message = action.payload.message;
      state.type = action.payload.type || "info";
    },
    hideToast: (state) => {
      state.open = false;
      state.message = "";
      state.type = "info";
    },
  },
});

export const { showToast, hideToast } = snackbarSlice.actions;
export default snackbarSlice.reducer;
