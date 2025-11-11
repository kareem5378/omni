import axios from "axios";
import store from "../store";

// Create an Axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL,
});

// Automatically Attach Token to Requests
api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const userData = state?.login?.user?.data;

    if (userData && userData.token) {
      config.headers.Authorization = `Bearer ${userData.token}`;
    }

    config.headers["ngrok-skip-browser-warning"] = `true`;
    config.headers["Content-Type"] = `application/json`;

    return config;
  },
  (error) => Promise.reject(error)
);

// Centralized GET Request
export const get = async (url, params = {}) => {
  try {
    const response = await api.get(url, { params });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Centralized POST Request
export const post = async (url, data) => {
  try {
    const response = await api.post(url, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Centralized PUT Request
export const put = async (url, data) => {
  try {
    const response = await api.put(url, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Centralized DELETE Request
export const del = async (url) => {
  try {
    const response = await api.delete(url);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Error Handling Function
const handleApiError = (error) => {
  if (error.response) {
    console.error(
      "API Error:",
      error.response.data.message || "An error occurred"
    );
  } else {
    console.error("Network Error:", error.message);
  }
  throw error;
};

export default api;
