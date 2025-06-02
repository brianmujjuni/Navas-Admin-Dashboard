import axios, { AxiosRequestConfig } from "axios";
// import AbortHandler from "./abortHandler";

const axiosInstance = axios.create({
<<<<<<< HEAD
  baseURL: "https://jsonplaceholder.typicode.com",
=======
  baseURL: "https://narvas.3dservices.co.ug",
>>>>>>> repo-b/mvpGeofence
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor (optional: add logs, custom headers, etc.)
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// const errorHandler = (error: any) => Promise.reject(error)
// Response interceptor (optional: handle errors globally)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    if (error.response) {
      console.error("Error Response Data:", error.response.data);
      console.error("Error Status:", error.response.status);
    }
    return Promise.reject(error);
  }
);

const customAxios = {
  get: async (url: string, params = {}) => {
    try {
      const response = await axiosInstance.get(url, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  post: async (url: string, data: any) => {
    try {
      const response = await axiosInstance.post(url, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  put: async (url: string, data: any) => {
    try {
      const response = await axiosInstance.put(url, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  delete: async (url: string) => {
    try {
      const response = await axiosInstance.delete(url);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  search: async (url: string, query: any, params = {}) => {
    try {
      const response = await axiosInstance.get(url, {
        params: { ...params, search: query },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default customAxios;
