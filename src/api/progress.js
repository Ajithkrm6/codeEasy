// Ready for the day progress moves to your server. No screen uses these hooks yet.
import { useMutation, useQuery } from '@tanstack/react-query';
import { merge } from '../lib/progress.js';
import { useAuth } from '../stores/auth.js';
import { fresh, snapshot, useProgress } from '../stores/progress.js';
import { api, hasApi } from './client.js';

/** Loads saved progress after sign-in and merges it with what this browser has. */
export const useRemoteProgress = () => {
  const user = useAuth(s => s.user);
  return useQuery({
    queryKey: ['progress', user?.id],
    enabled: hasApi && Boolean(user),
    queryFn: async () => {
      const merged = merge(snapshot(useProgress.getState()), { ...fresh(), ...(await api.get('/progress')) });
      useProgress.setState(merged);
      return merged;
    },
  });
};
export const useSaveProgress = () => useMutation({ mutationFn: () => api.put('/progress', snapshot(useProgress.getState())) });
