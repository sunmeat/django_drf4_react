import { API_BASE } from '../api/client';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>Alex<span>Flow</span></div>
      <div className={styles.apiBase}>БАЗА: {API_BASE}</div>
    </header>
  );
}