import useSWR, { useSWRConfig } from 'swr';
import { useCallback } from 'react';
import { fetcher } from '../services/api.js';

function buildQuery(params) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '' || value === 'All') continue;
    qs.set(key, String(value));
  }
  return qs.toString();
}

export function useApplications(params = {}) {
  const query = buildQuery(params);
  const { data, error, isLoading, isValidating } = useSWR(`/applications?${query}`, fetcher, {
    keepPreviousData: true,
  });
  return {
    applications: data?.data ?? [],
    pagination: data?.pagination ?? { page: 1, pages: 1, total: 0 },
    error,
    isLoading,
    isValidating,
  };
}

export function useApplication(id) {
  const { data, error, isLoading } = useSWR(id ? `/applications/${id}` : null, fetcher);
  return { application: data?.data, error, isLoading };
}

export function useDashboardStats() {
  const { data, error, isLoading } = useSWR('/dashboard/stats', fetcher);
  return { stats: data?.data, error, isLoading };
}

export function useRevalidateApplications() {
  const { mutate } = useSWRConfig();
  return useCallback(
    () =>
      mutate(
        (key) => typeof key === 'string' && (key.startsWith('/applications') || key.startsWith('/dashboard')),
        undefined,
        { revalidate: true }
      ),
    [mutate]
  );
}
