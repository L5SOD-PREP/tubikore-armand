/**
 * Axios API Client
 * Configured for PMS backend communication with session support
 * Works with Vite's proxy (dev) or direct backend URL (production)
 */

import axios from 'axios';

// Vite proxy forwards /api requests to the backend in development.
// For production, set VITE_API_URL or it defaults to '/api'.
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true // Required for session-based auth
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Redirect to login if unauthorized
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
