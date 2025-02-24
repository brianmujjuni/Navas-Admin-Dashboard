import axios from "axios";
// import AbortHandler from "./";

const customAxios = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// Request interceptor (optional: add logs, custom headers, etc.)
customAxios.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

const errorHandler = (error: any) => Promise.reject(error)
// Response interceptor (optional: handle errors globally)
customAxios.interceptors.response.use(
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


export default customAxios;
