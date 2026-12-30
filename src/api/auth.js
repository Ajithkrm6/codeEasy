import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../stores/auth.js';
import { api, queryClient } from './client.js';

// Expected answer from login and register: { user: { id, name, email }, token }
const session = { onSuccess: data => { useAuth.getState().signIn(data); queryClient.invalidateQueries(); } };

export const useLogin = () => useMutation({ mutationFn: body => api.post('/auth/login', body), ...session });
export const useRegister = () => useMutation({ mutationFn: body => api.post('/auth/register', body), ...session });
export const useForgotPassword = () => useMutation({ mutationFn: body => api.post('/auth/forgot-password', body) });
