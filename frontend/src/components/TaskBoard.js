import React from 'react';
import TaskCard from './TaskCard';
import styles from './TaskBoard.module.css';

const COLUMNS = [
  { key: 'todo',     label: 'To Do',       dot: styles.dotTodo },
  { key: 'progress', label: 'In Progress',  dot: styles.dotProgress },
  { key: 'done',     label: 'Done',         dot: styles.dotDone },
];

const NEXT_STATUS = { todo: 'progress', progress: 'done', done: 'todo' };

export default function TaskBoard({ tasks, onEdit, onDelete, onStatusChange }) {
  const byStatus = (status) => tasks.filter(t => t.status === status);

  return (
    <div className={styles.board}>
      {COLUMNS.map(col => {
        const colTasks = byStatus(col.key);
        return (
          <div key={col.key} className={styles.column}>
            <div className={styles.colHeader}>
              <div className={styles.colTitle}>
                <span className={`${styles.dot} ${col.dot}`} />
                {col.label}
              </div>
              <span className={styles.count}>{colTasks.length}</span>
            </div>
            <div className={styles.colBody}>
              {colTasks.length === 0
                ? <div className={styles.empty}>No tasks here</div>
                : colTasks.map(task => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={() => onEdit(task)}
                      onDelete={() => onDelete(task._id)}
                      onMove={() => onStatusChange(task._id, NEXT_STATUS[task.status])}
                    />
                  ))
              }
            </div>
          </div>
        );
      })}
    </div>
  );
}
