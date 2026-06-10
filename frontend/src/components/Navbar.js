import React from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar({ user }) {
  const { logout } = useAuth();
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Task<span>Flow</span></div>
      <div className={styles.right}>
        <span className={styles.username}>{user?.username}</span>
        <div className={styles.avatar}>{user?.username?.slice(0, 2).toUpperCase()}</div>
        <button className={styles.logoutBtn} onClick={logout} title="Sign out">⏻</button>
      </div>
    </nav>
  );
}
