import {
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
} from "./constants";
import { post } from "../apiService";
import { showToast } from "../snackbar/snackbarSlice";

export const register = (userData, callback) => async (dispatch) => {
  try {
    dispatch({ type: REGISTER_REQUEST });
    await post("auth/signup", userData);
    dispatch({ type: REGISTER_SUCCESS, payload: userData });
    dispatch(
      showToast({
        message: "Confirm your account from your email.",
        type: "success",
      })
    );
    callback();
  } catch (error) {
    dispatch({ type: REGISTER_FAILURE, payload: error.message });
  }
};
