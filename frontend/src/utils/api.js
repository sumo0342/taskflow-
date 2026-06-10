import axios from 'axios';

/** Pick API base URL: env for production, same host:5000 when opened via LAN IP */
export const resolveApiUrl = () => {
  const envUrl = process.env.REACT_APP_API_URL;
  const { protocol, hostname } = window.location;

  // Production / remote API (not localhost)
  if (envUrl && !envUrl.includes('localhost') && !envUrl.includes('127.0.0.1')) {
    return envUrl;
  }

  // LAN IP (e.g. 10.x.x.x) — backend on same machine, port 5000
  if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
    return `${protocol}//${hostname}:5000/api`;
  }

  return envUrl || 'http://localhost:5000/api';
};

const api = axios.create({
  baseURL: resolveApiUrl(),
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tf_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally (skip login/register so error messages can show)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      const url = err.config?.url || '';
      const isAuthRoute = url.includes('/auth/login') || url.includes('/auth/register');
      if (!isAuthRoute) {
        localStorage.removeItem('tf_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;
