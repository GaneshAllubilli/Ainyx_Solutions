import { useQuery } from '@tanstack/react-query';
import { apiClient } from './api';

export const useAppsQuery = () => {
  return useQuery({
    queryKey: ['apps'],
    queryFn: () => apiClient.getApps(),
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    retry: 1, // Only retry once to speed up manual error testing
  });
};

export const useAppGraphQuery = (appId: string) => {
  return useQuery({
    queryKey: ['app-graph', appId],
    queryFn: () => apiClient.getAppGraph(appId),
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    enabled: !!appId,
    retry: 1,
  });
};
