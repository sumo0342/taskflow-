import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar({ user }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Task<span>Flow</span></div>
      <div className={styles.right}>
        <span className={styles.username}>{user?.username}</span>
        <div className={styles.avatar}>{user?.username?.slice(0, 2).toUpperCase()}</div>
        <button className={styles.logoutBtn} onClick={handleLogout} title="Sign out">⏻</button>
      </div>
    </nav>
  );
}
