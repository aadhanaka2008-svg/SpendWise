
import axios from "axios";

const api = axios.create({
    baseURL: "baseURL: https://spendwise-backend-cdpm.onrender.com/api/",
    headers: {
        "Content-Type": "application/json"
    }
});

// Automatically attach login token to every API request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
