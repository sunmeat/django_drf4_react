import ArtistDetail from './detail/ArtistDetail';
import AlbumDetail from './detail/AlbumDetail';
import TrackDetail from './detail/TrackDetail';
import styles from './DetailPane.module.css';

export default function DetailPane({ tab, selectedId }) {
  if (!selectedId) {
    return (
      <div className={styles.pane}>
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>◈</div>
          <div className={styles.emptyText}>Оберіть елемент для перегляду</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pane}>
      {tab === 'artists' && <ArtistDetail id={selectedId} />}
      {tab === 'albums' && <AlbumDetail id={selectedId} />}
      {tab === 'tracks' && <TrackDetail id={selectedId} />}
    </div>
  );
}