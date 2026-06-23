import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});
const plainAxios = axios.create({ baseURL: BASE_URL, withCredentials: true });
let isRefreshing = false;
let failedQueue = [];
const processQueue = (error, token = null) => {
  failedQueue.forEach(({ config, resolve, reject }) => {
    if (error) reject(error);
    else {
      if (token) config.headers.Authorization = "Bearer " + token;
      resolve(axiosInstance(config));
    }
  });
  failedQueue = [];
};
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) config.headers.Authorization = "Bearer " + token;
    return config;
  },
  (error) => Promise.reject(error)
);
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    if (error.response?.status === 401 && !config._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => { failedQueue.push({ config, resolve, reject }); });
      }
      config._retry = true;
      isRefreshing = true;
      try {
        const refreshToken = localStorage.getItem("refreshToken");
        const headers = refreshToken ? { Authorization: "Bearer " + refreshToken } : {};
        const response = await plainAxios.post("/user/refresh-token", {}, { headers });
        if (response.data.success) {
          const newToken = response.data.accessToken;
          localStorage.setItem("accessToken", newToken);
          processQueue(null, newToken);
          config.headers.Authorization = "Bearer " + newToken;
          return axiosInstance(config);
        } else {
          processQueue(new Error("Refresh failed"), null);
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          return Promise.reject(new Error("Refresh failed"));
        }
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);
export default axiosInstance;
