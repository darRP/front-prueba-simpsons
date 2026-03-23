import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/simpsonsApi';
import { cdnImageUrl } from '../utils/cdnImageUrl';
import type { Episode } from '../types/simpsons';

export function EpisodeDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState<Episode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');

    api
      .getEpisode(Number(id))
      .then(setItem)
      .catch(() => setError('No se pudo cargar el episodio'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <p className="page-state page-state--loading" role="status">
        Cargando episodio…
      </p>
    );
  }
  if (error) {
    return (
      <p className="page-state page-state--error" role="alert">
        {error}
      </p>
    );
  }
  if (!item) {
    return <p className="page-state">No se encontró el episodio.</p>;
  }

  return (
    <section className="detail-page">
      <Link to="/episodes?page=1" className="detail-back">
        ← Volver a episodios
      </Link>

      <header className="detail-hero detail-hero--wide">
        <img
          className="detail-hero__img detail-hero__img--episode"
          src={cdnImageUrl(item.image_path, 500)}
          alt={item.name}
          width={320}
          height={180}
          loading="eager"
          decoding="async"
        />
        <div className="detail-hero__content">
          <p className="detail-hero__eyebrow">
            Temporada {item.season} · Episodio {item.episode_number}
          </p>
          <h2 className="detail-hero__title">{item.name}</h2>
          <dl className="detail-dl detail-dl--inline">
            <div>
              <dt>Fecha de emisión</dt>
              <dd>{item.airdate}</dd>
            </div>
            <div>
              <dt>ID</dt>
              <dd>{item.id}</dd>
            </div>
          </dl>
        </div>
      </header>

      <article className="detail-block">
        <h3 className="detail-block__title">Sinopsis</h3>
        <p className="detail-prose detail-prose--lead">{item.synopsis}</p>
      </article>
    </section>
  );
}
