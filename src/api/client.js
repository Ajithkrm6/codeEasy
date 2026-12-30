import axios from 'axios';
import { QueryClient } from '@tanstack/react-query';
import { useAuth } from '../stores/auth.js';

const baseURL = import.meta.env.VITE_API_URL;
export const hasApi = Boolean(baseURL);

export const api = axios.create({ baseURL, timeout: 15_000, withCredentials: true });

api.interceptors.request.use(config => {
  if (!hasApi) return Promise.reject(new Error('No server is connected yet. Set VITE_API_URL to switch this on.'));
  const { token } = useAuth.getState();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(r => r.data, error => {
  if (error.response?.status === 401) useAuth.getState().signOut();
  const message = error.response?.data?.message ?? (error.request ? 'Could not reach the server. Check your connection and try again.' : error.message);
  return Promise.reject(new Error(message, { cause: error }));
});

export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false } },
});
