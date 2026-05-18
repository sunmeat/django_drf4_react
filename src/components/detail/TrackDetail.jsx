import { useState, useEffect } from 'react';
import { apiFetch } from '../../api/client';
import {
    DetailHero, MetaChip, ActionRow, Btn, SubContent,
    SectionTitle, FieldsGrid, FieldBlock, Loader, ErrorMsg
} from '../Shared';
import styles from './Detail.module.css';

export default function TrackDetail({ id }) {
    const [track, setTrack] = useState(null);
    const [view, setView] = useState('info');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setError(null);
        setView('info');
        apiFetch(`/tracks/${id}/`)
            .then(t => { setTrack(t); setLoading(false); })
            .catch(e => { setError(e.message); setLoading(false); });
    }, [id]);

    if (loading && !track) return <Loader />;
    if (error) return <SubContent><ErrorMsg message={error} /></SubContent>;

    const artists = (track.artists || []).join(', ');

    return (
        <>
            <DetailHero
                cover="🎵"
                type={<>Трек{track.is_explicit && <span className={styles.explicit}>E</span>}</>}
                title={track.title}
                meta={<>
                    {artists && <MetaChip>{artists}</MetaChip>}
                    {track.duration && <MetaChip>{track.duration}</MetaChip>}
                    {track.album && <MetaChip>{track.album}</MetaChip>}
                </>}
            />

            <ActionRow>
                <Btn active={view === 'info'} onClick={() => setView('info')}>Інфо</Btn>
                {track.lyrics && (
                    <Btn active={view === 'lyrics'} onClick={() => setView('lyrics')}>Текст пісні</Btn>
                )}
            </ActionRow>

            <SubContent>
                {view === 'info' && (
                    <FieldsGrid>
                        <FieldBlock label="Виконавці" value={artists || '—'} />
                        <FieldBlock label="Альбом" value={track.album || '—'} />
                        <FieldBlock label="Тривалість" value={track.duration || '—'} mono />
                        <FieldBlock
                            label="Ненормативний"
                            value={track.is_explicit
                                ? <span style={{ color: 'var(--accent2)' }}>Так</span>
                                : 'Ні'}
                        />
                    </FieldsGrid>
                )}

                {view === 'lyrics' && (
                    <>
                        <SectionTitle>Текст пісні</SectionTitle>
                        {track.lyrics
                            ? <div className={styles.lyrics}>{track.lyrics}</div>
                            : <p className={styles.empty}>Текст відсутній</p>}
                    </>
                )}
            </SubContent>
        </>
    );
}