import { api } from './api.js';

export async function createApplication(payload) {
  const { data } = await api.post('/applications', payload);
  return data.data;
}

export async function updateApplication(id, payload) {
  const { data } = await api.put(`/applications/${id}`, payload);
  return data.data;
}

export async function updateApplicationStatus(id, status) {
  const { data } = await api.patch(`/applications/${id}/status`, { status });
  return data.data;
}

export async function deleteApplication(id) {
  await api.delete(`/applications/${id}`);
}
