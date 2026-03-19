import axios from "axios";

let api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 1000
})

// request interceptores
api.interceptors.request.use(
    (config) => {
        let token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        Promise.reject(error);
    }
)

// responcews interceptores

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 403) {
            console.error("Unauthorized - redirect to login");
        }
        return Promise.reject(error)
    }
)
export default api;