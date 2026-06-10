import React from 'react';
import styles from './StatsRow.module.css';

const cards = [
  { label: 'Total Tasks', key: 'total', color: 'blue' },
  { label: 'In Progress', key: 'progress', color: 'amber' },
  { label: 'Completed',   key: 'done',     color: 'green' },
  { label: 'High Priority', key: 'high',   color: 'red' },
];

export default function StatsRow({ stats }) {
  return (
    <div className={styles.row}>
      {cards.map(c => (
        <div key={c.key} className={styles.card}>
          <div className={styles.label}>{c.label}</div>
          <div className={`${styles.val} ${styles[c.color]}`}>{stats[c.key] ?? 0}</div>
        </div>
      ))}
    </div>
  );
}
