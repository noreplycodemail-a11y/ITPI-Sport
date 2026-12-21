import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverMessage = error.response?.data?.message;
    const message =
      typeof serverMessage === 'string' && serverMessage.trim()
        ? serverMessage
        : error.message || 'Request failed. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export default api;
