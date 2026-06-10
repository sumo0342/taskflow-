import { resolveApiUrl } from './api';

export const getApiError = (err, fallback = 'Something went wrong.') => {
  if (!err?.response) {
    const api = resolveApiUrl();
    return `Cannot reach the server at ${api}. Start the backend with "npm run dev" in the backend folder.`;
  }
  const data = err.response.data;
  if (!data) return fallback;
  if (data.message) return data.message;
  if (Array.isArray(data.errors) && data.errors.length) {
    return data.errors.map((e) => e.msg).join(', ');
  }
  return fallback;
};
