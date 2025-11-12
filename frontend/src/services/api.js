// src/services/api.js
import axios from "axios";

const rawBase = import.meta.env.VITE_API_URL || "";
// ensure no trailing slash, and default to include /api
const base = rawBase.replace(/\/$/, "") || "http://localhost:5000/api";

// Create axios instance
const API = axios.create({
  baseURL: base,
});

// Attach token from either localStorage.token OR localStorage.user.token
API.interceptors.request.use((config) => {
  try {
    const directToken = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const token = directToken || user?.token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch (e) {
    // ignore parsing errors
  }
  return config;
});

export default API;
