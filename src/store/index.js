import { configureStore } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import loginReducer from "./login/reducers";
import registrationReducer from "./registration/reducers";
import snackbarReducer from "./snackbar/snackbarSlice";
import projectsReducer from "./projects/reducers";

const persistConfig = {
  key: "root",
  storage,
};

const persistedLoginReducer = persistReducer(persistConfig, loginReducer);

const store = configureStore({
  reducer: {
    login: persistedLoginReducer,
    registration: registrationReducer,
    snackbar: snackbarReducer,
    projects: projectsReducer,
  },
});

const persistor = persistStore(store);

export const selectIsLoading = createSelector(
  (state) => state.login.isLoading,
  (state) => state.registration.isLoading,
  (state) => state.projects.isLoading,
  (loginLoading, registrationLoading, projectsLoading) => {
    return loginLoading || registrationLoading || projectsLoading;
  }
);

export const useAppDispatch = () => store.dispatch;

export { store, persistor };
export default store;
