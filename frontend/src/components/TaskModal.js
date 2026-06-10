import React, { useState } from 'react';
import { useCreateTask, useUpdateTask } from '../hooks/useTasks';
import { getApiError } from '../utils/errors';
import styles from './TaskModal.module.css';

const EMPTY = { title: '', description: '', priority: 'medium', category: 'Engineering', status: 'todo', dueDate: '' };

const toPayload = (form) => ({
  title: form.title.trim(),
  description: form.description?.trim() || '',
  priority: form.priority,
  category: form.category,
  status: form.status,
  dueDate: form.dueDate || null,
});

export default function TaskModal({ task, onClose }) {
  const isEdit = !!task;
  const [form, setForm] = useState(
    isEdit
      ? { ...task, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' }
      : { ...EMPTY }
  );
  const [err, setErr] = useState('');

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const loading = createTask.isPending || updateTask.isPending;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setErr('Title is required.'); return; }
    setErr('');
    try {
      const payload = toPayload(form);
      if (isEdit) {
        await updateTask.mutateAsync({ id: task._id, ...payload });
      } else {
        await createTask.mutateAsync(payload);
      }
      onClose();
    } catch (error) {
      setErr(getApiError(error));
    }
  };

  return (
    <div className={styles.backdrop} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {err && <div className={styles.error}>{err}</div>}

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>Task Title *</label>
            <input autoFocus value={form.title} onChange={e => set('title', e.target.value)} placeholder="What needs to be done?" />
          </div>
          <div className={styles.field}>
            <label>Description</label>
            <textarea rows={3} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Add more context…" style={{ resize: 'vertical' }} />
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Priority</label>
              <select value={form.priority} onChange={e => set('priority', e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className={styles.field}>
              <label>Category</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}>
                <option>Design</option>
                <option>Engineering</option>
                <option>Marketing</option>
                <option>Research</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Status</label>
              <select value={form.status} onChange={e => set('status', e.target.value)}>
                <option value="todo">To Do</option>
                <option value="progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className={styles.field}>
              <label>Due Date</label>
              <input type="date" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} />
            </div>
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn} disabled={loading}>
              {loading ? 'Saving…' : isEdit ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
