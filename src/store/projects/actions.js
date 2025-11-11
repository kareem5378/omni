import { projectsActions } from "./reducers";
import { get, post, put, del } from "../apiService";
import { showToast } from "../snackbar/snackbarSlice";

/**
 * GET All Projects
 */
export const getAllProjects = () => async (dispatch) => {
  dispatch(projectsActions.getAllProjects());
  try {
    const data = await get(`/api/CProjects/GetAllProjects`);
    dispatch(projectsActions.success(data));
  } catch (error) {
    dispatch(projectsActions.failure(error.message));
    dispatch(
      showToast({ message: "Failed to fetch projects!", type: "error" })
    );
  }
};

/**
 * CREATE a Project
 */
export const createProject = (projectData) => async (dispatch) => {
  dispatch(projectsActions.createProjectRequest());
  try {
    const data = await post(`/api/CProjects/CreateProject`, projectData);
    dispatch(projectsActions.createProjectSuccess(data));
    dispatch(
      showToast({
        message: "Project created successfully! 🎉",
        type: "success",
      })
    );
  } catch (error) {
    dispatch(projectsActions.createProjectFailure(error.message));
    dispatch(
      showToast({ message: "Failed to create project! ❌", type: "error" })
    );
  }
};

/**
 * UPDATE a Project
 */
export const updateProject = (projectId, updatedData) => async (dispatch) => {
  dispatch(projectsActions.updateProjectRequest());
  try {
    const data = await put(
      `/api/CProjects/UpdateProject/${projectId}`,
      updatedData
    );
    dispatch(projectsActions.updateProjectSuccess(data));
    dispatch(
      showToast({
        message: "Project updated successfully! ✅",
        type: "success",
      })
    );
  } catch (error) {
    dispatch(projectsActions.updateProjectFailure(error.message));
    dispatch(
      showToast({ message: "Failed to update project! ❌", type: "error" })
    );
  }
};

/**
 * DELETE a Project
 */
export const deleteProject = (projectId) => async (dispatch) => {
  dispatch(projectsActions.deleteProjectRequest());
  try {
    await del(`/api/CProjects/DeleteProject/${projectId}`);
    dispatch(projectsActions.deleteProjectSuccess(projectId));
    dispatch(
      showToast({
        message: "Project deleted successfully! 🗑️",
        type: "success",
      })
    );
  } catch (error) {
    dispatch(projectsActions.deleteProjectFailure(error.message));
    dispatch(
      showToast({ message: "Failed to delete project! ❌", type: "error" })
    );
  }
};
