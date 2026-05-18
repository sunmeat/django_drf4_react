import styles from './Nav.module.css';

const LABELS = { artists: 'Виконавці', albums: 'Альбоми', tracks: 'Треки' };

export default function Nav({ tab, tabs, onChange }) {
  return (
    <nav className={styles.nav}>
      {tabs.map(t => (
        <button
          key={t}
          className={`${styles.tab} ${tab === t ? styles.active : ''}`}
          onClick={() => onChange(t)}
        >
          {LABELS[t]}
        </button>
      ))}
    </nav>
  );
}