import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../utils/api';
import toast from 'react-hot-toast';

const TASKS_KEY = 'tasks';

export const useTasks = (filters = {}) => {
  return useQuery({
    queryKey: [TASKS_KEY, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v); });
      const { data } = await api.get(`/tasks?${params}`);
      return data;
    },
    staleTime: 30_000,
  });
};

export const useCreateTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (task) => api.post('/tasks', task).then(r => r.data.task),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [TASKS_KEY] }); toast.success('Task created!'); },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to create task'),
  });
};

export const useUpdateTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.put(`/tasks/${id}`, data).then(r => r.data.task),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [TASKS_KEY] }); toast.success('Task updated!'); },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to update task'),
  });
};

export const useDeleteTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.delete(`/tasks/${id}`),
    onSuccess: () => { qc.invalidateQueries({ queryKey: [TASKS_KEY] }); toast.success('Task deleted'); },
    onError: () => toast.error('Failed to delete task'),
  });
};

export const useUpdateStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => api.patch(`/tasks/${id}/status`, { status }).then(r => r.data.task),
    onSuccess: (task) => {
      qc.invalidateQueries({ queryKey: [TASKS_KEY] });
      toast.success(task.status === 'done' ? '✅ Completed!' : 'Status updated');
    },
    onError: () => toast.error('Failed to update status'),
  });
};
