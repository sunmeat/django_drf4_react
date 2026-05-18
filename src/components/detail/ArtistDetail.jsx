import { useState, useEffect } from 'react';
import { apiFetch, MEDIA_HOST } from '../../api/client';
import {
    DetailHero, MetaChip, ActionRow, Btn, SubContent,
    SectionTitle, FieldsGrid, FieldBlock, TrackRow, Loader, ErrorMsg
} from '../Shared';
import styles from './Detail.module.css';

const VIEWS = ['info', 'albums', 'tracks'];

export default function ArtistDetail({ id }) {
    const [artist, setArtist] = useState(null);
    const [albums, setAlbums] = useState([]);
    const [tracks, setTracks] = useState([]);
    const [view, setView] = useState('info');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setError(null);
        setView('info');
        Promise.all([
            apiFetch(`/artists/${id}/`),
            apiFetch(`/artists/${id}/albums/`),
            apiFetch(`/artists/${id}/tracks/`),
        ])
            .then(([a, albs, trks]) => {
                setArtist(a);
                setAlbums(albs);
                setTracks(trks);
                setLoading(false);
            })
            .catch(e => { setError(e.message); setLoading(false); });
    }, [id]);

    if (loading && !artist) return <Loader />;
    if (error) return <SubContent><ErrorMsg message={error} /></SubContent>;

    const cover = artist.image
        ? <img src={`${MEDIA_HOST}${artist.image}`} alt={artist.name} />
        : '🎤';

    return (
        <>
            <DetailHero
                cover={cover}
                type="Виконавець"
                title={artist.name}
                meta={<>
                    {artist.country && <MetaChip>{artist.country}</MetaChip>}
                    <MetaChip>{artist.slug}</MetaChip>
                </>}
            />

            <ActionRow>
                {VIEWS.map((v, i) => (
                    <Btn key={v} active={view === v} onClick={() => setView(v)}>
                        {['Інфо', `Альбоми (${albums.length})`, `Треки (${tracks.length})`][i]}
                    </Btn>
                ))}
            </ActionRow>

            <SubContent>
                {view === 'info' && (
                    <>
                        {artist.bio ? (
                            <>
                                <SectionTitle>Біографія</SectionTitle>
                                <p className={styles.bio}>{artist.bio}</p>
                            </>
                        ) : null}
                        <FieldsGrid>
                            <FieldBlock label="Slug" value={artist.slug} mono />
                            {artist.created_at && (
                                <FieldBlock
                                    label="Додано"
                                    value={new Date(artist.created_at).toLocaleDateString('uk')}
                                />
                            )}
                        </FieldsGrid>
                    </>
                )}

                {view === 'albums' && (
                    <>
                        <SectionTitle>Альбоми ({albums.length})</SectionTitle>
                        {albums.length === 0
                            ? <p className={styles.empty}>Альбоми відсутні</p>
                            : albums.map((al, i) => (
                                <TrackRow key={al.id} num={i + 1} title={al.title} duration={al.release_date} />
                            ))}
                    </>
                )}

                {view === 'tracks' && (
                    <>
                        <SectionTitle>Треки ({tracks.length})</SectionTitle>
                        {tracks.length === 0
                            ? <p className={styles.empty}>Треки відсутні</p>
                            : tracks.map((t, i) => (
                                <TrackRow key={t.id} num={i + 1} title={t.title} duration={t.duration} />
                            ))}
                    </>
                )}
            </SubContent>
        </>
    );
}