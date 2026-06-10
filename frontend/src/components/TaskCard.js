import React from 'react';
import { format, isPast, parseISO } from 'date-fns';
import styles from './TaskCard.module.css';

export default function TaskCard({ task, onEdit, onDelete, onMove }) {
  const overdue = task.dueDate && isPast(parseISO(task.dueDate)) && task.status !== 'done';
  const NEXT_LABEL = { todo: '▶ Start', progress: '✓ Complete', done: '↺ Reset' };

  return (
    <div className={`${styles.card} ${task.status === 'done' ? styles.done : ''}`}>
      <div className={styles.actions}>
        <button className={styles.moveBtn} onClick={onMove} title={NEXT_LABEL[task.status]}>→</button>
        <button className={styles.editBtn} onClick={onEdit} title="Edit">✎</button>
        <button className={styles.delBtn} onClick={onDelete} title="Delete">✕</button>
      </div>

      <div className={`${styles.title} ${task.status === 'done' ? styles.struck : ''}`}>
        {task.title}
      </div>

      {task.description && (
        <div className={styles.desc}>{task.description}</div>
      )}

      <div className={styles.meta}>
        <span className={`${styles.badge} ${styles[task.priority]}`}>{task.priority}</span>
        <span className={`${styles.badge} ${styles.cat}`}>{task.category}</span>
        {task.dueDate && (
          <span className={`${styles.date} ${overdue ? styles.overdue : ''}`}>
            📅 {format(parseISO(task.dueDate), 'MMM d')}
          </span>
        )}
      </div>
    </div>
  );
}
