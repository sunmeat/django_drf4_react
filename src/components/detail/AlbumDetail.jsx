import { useState, useEffect } from 'react';
import { apiFetch, MEDIA_HOST } from '../../api/client';
import {
    DetailHero, MetaChip, ActionRow, Btn, SubContent,
    SectionTitle, FieldsGrid, FieldBlock, TrackRow, Loader, ErrorMsg
} from '../Shared';
import styles from './Detail.module.css';

export default function AlbumDetail({ id }) {
    const [album, setAlbum] = useState(null);
    const [tracks, setTracks] = useState([]);
    const [view, setView] = useState('info');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setError(null);
        setView('info');
        Promise.all([
            apiFetch(`/albums/${id}/`),
            apiFetch(`/albums/${id}/tracks/`),
        ])
            .then(([a, trks]) => {
                setAlbum(a);
                setTracks(trks);
                setLoading(false);
            })
            .catch(e => { setError(e.message); setLoading(false); });
    }, [id]);

    if (loading && !album) return <Loader />;
    if (error) return <SubContent><ErrorMsg message={error} /></SubContent>;

    const cover = album.cover
        ? <img src={`${MEDIA_HOST}${album.cover}`} alt={album.title} />
        : '💿';

    return (
        <>
            <DetailHero
                cover={cover}
                type="Альбом"
                title={album.title}
                meta={<>
                    <MetaChip>{album.artist}</MetaChip>
                    {album.release_date && <MetaChip>{album.release_date}</MetaChip>}
                </>}
            />

            <ActionRow>
                <Btn active={view === 'info'} onClick={() => setView('info')}>Інфо</Btn>
                <Btn active={view === 'tracks'} onClick={() => setView('tracks')}>
                    Треки ({tracks.length})
                </Btn>
            </ActionRow>

            <SubContent>
                {view === 'info' && (
                    <FieldsGrid>
                        <FieldBlock label="Виконавець" value={album.artist} />
                        <FieldBlock label="Треків" value={tracks.length} />
                    </FieldsGrid>
                )}

                {view === 'tracks' && (
                    <>
                        <SectionTitle>Треки ({tracks.length})</SectionTitle>
                        {tracks.length === 0
                            ? <p className={styles.empty}>Треки відсутні</p>
                            : tracks.map(t => (
                                <TrackRow key={t.id} num={t.track_number || '—'} title={t.title} duration={t.duration} />
                            ))}
                    </>
                )}
            </SubContent>
        </>
    );
}