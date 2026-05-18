import { useState, useEffect, useRef } from 'react';
import { apiFetch } from '../api/client';
import styles from './Sidebar.module.css';

const LABELS = { artists: 'Виконавці', albums: 'Альбоми', tracks: 'Треки' };
const EMOJI = { artists: '🎤', albums: '💿', tracks: '🎵' };

function getItemName(tab, item) {
  return item.name || item.title || '?';
}

function getItemSub(tab, item) {
  if (tab === 'artists') return item.country || '';
  if (tab === 'albums') return item.artist || '';
  if (tab === 'tracks') return (item.artists || []).join(', ');
  return '';
}

export default function Sidebar({ tab, selectedId, onSelect }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const listRef = useRef(null);
  const scrollKey = `sidebar_scroll_${tab}`;

  useEffect(() => {
    setLoading(true);
    setError(null);
    setQuery('');
    apiFetch(`/${tab}/`)
      .then(data => { setItems(data); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [tab]);

  useEffect(() => {
    if (!listRef.current) return;
    const saved = sessionStorage.getItem(scrollKey);
    if (saved) listRef.current.scrollTop = parseInt(saved);
  }, [tab, items]);

  function handleScroll(e) {
    sessionStorage.setItem(scrollKey, e.target.scrollTop);
  }

  const filtered = items.filter(item =>
    getItemName(tab, item).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span>{LABELS[tab]}</span>
        <span className={styles.badge}>{items.length}</span>
      </div>
      <input
        className={styles.search}
        type="text"
        placeholder="Пошук..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <div className={styles.list} ref={listRef} onScroll={handleScroll}>
        {loading && <div className={styles.loader}>Завантаження</div>}
        {error && <div className={styles.error}>{error}</div>}
        {!loading && !error && filtered.length === 0 && (
          <div className={styles.loader}>Нічого не знайдено</div>
        )}
        {!loading && !error && filtered.map(item => (
          <div
            key={item.id}
            className={`${styles.item} ${selectedId === item.id ? styles.selected : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <div className={styles.avatar}>{EMOJI[tab]}</div>
            <div className={styles.info}>
              <div className={styles.name}>{getItemName(tab, item)}</div>
              {getItemSub(tab, item) && (
                <div className={styles.sub}>{getItemSub(tab, item)}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}