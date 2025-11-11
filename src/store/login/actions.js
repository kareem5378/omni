import {
  loginRequest,
  loginSuccess,
  loginFailure,
  logoutFailure,
  logoutRequest,
  logoutSuccess,
} from "./reducers";
import { supabase } from "../../supabaseClient";
import { showToast } from "../snackbar/snackbarSlice";

export const login = (userData, callback) => async (dispatch) => {
  try {
    dispatch(loginRequest());
    const { data, error } = await supabase.auth.signInWithPassword({
      email: userData.email,
      password: userData.password,
    });

    if (error) throw new Error(error.message);

    dispatch(loginSuccess(data));
    dispatch(showToast({ message: "Welcome back! 🎉", type: "success" }));
    callback();
  } catch (error) {
    dispatch(loginFailure(error.message));
    dispatch(
      showToast({ message: error.message || "Login failed! ❌", type: "error" })
    );
  }
};

export const userLogout = (navigate) => async (dispatch) => {
  try {
    dispatch(logoutRequest());
    await supabase.auth.signOut();
    dispatch(logoutSuccess());
    localStorage.clear();
    dispatch(
      showToast({
        message: "Logged out successfully! 🎉",
        type: "success",
      })
    );
    navigate();
  } catch (error) {
    dispatch(logoutFailure());
    dispatch(showToast({ message: "Logout failed! ❌", type: "error" }));
  }
};
