import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks, useDeleteTask, useUpdateStatus } from '../hooks/useTasks';
import Navbar from '../components/Navbar';
import StatsRow from '../components/StatsRow';
import TaskBoard from '../components/TaskBoard';
import TaskModal from '../components/TaskModal';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const { user } = useAuth();
  const [filters, setFilters] = useState({ search: '', priority: '', category: '' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const { data, isLoading, error } = useTasks(filters);
  const deleteTask = useDeleteTask();
  const updateStatus = useUpdateStatus();

  const tasks = data?.tasks || [];
  const stats = data?.stats || {};

  const openCreate = () => { setEditingTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingTask(null); };

  return (
    <div className={styles.page}>
      <Navbar user={user} />
      <div className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.greeting}>Good day, {user?.username} 👋</h1>
            <p className={styles.sub}>Here's what's on your plate today.</p>
          </div>
          <button className={styles.btnNew} onClick={openCreate}>+ New Task</button>
        </div>

        <StatsRow stats={stats} />

        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <span className={styles.searchIcon}>⌕</span>
            <input
              type="text"
              placeholder="Search tasks…"
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            />
          </div>
          <select value={filters.priority} onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))}>
            <option value="">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}>
            <option value="">All Categories</option>
            <option value="Design">Design</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Research">Research</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {isLoading && <p className={styles.loading}>Loading tasks…</p>}
        {error && <p className={styles.errMsg}>Failed to load tasks.</p>}

        {!isLoading && (
          <TaskBoard
            tasks={tasks}
            onEdit={openEdit}
            onDelete={(id) => deleteTask.mutate(id)}
            onStatusChange={(id, status) => updateStatus.mutate({ id, status })}
          />
        )}
      </div>

      {modalOpen && (
        <TaskModal task={editingTask} onClose={closeModal} />
      )}
    </div>
  );
}
