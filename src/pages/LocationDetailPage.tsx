import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/simpsonsApi';
import { cdnImageUrl } from '../utils/cdnImageUrl';
import type { Location } from '../types/simpsons';

export function LocationDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');

    api
      .getLocation(Number(id))
      .then(setItem)
      .catch(() => setError('No se pudo cargar la locación'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <p className="page-state page-state--loading" role="status">
        Cargando locación…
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
    return <p className="page-state">No se encontró la locación.</p>;
  }

  return (
    <section className="detail-page">
      <Link to="/locations?page=1" className="detail-back">
        ← Volver a locaciones
      </Link>

      <header className="detail-hero detail-hero--wide">
        <img
          className="detail-hero__img detail-hero__img--location"
          src={cdnImageUrl(item.image_path, 1280)}
          alt={item.name}
          width={480}
          height={270}
          loading="eager"
          decoding="async"
        />
        <div className="detail-hero__content">
          <h2 className="detail-hero__title">{item.name}</h2>
          <dl className="detail-dl detail-dl--grid">
            <div>
              <dt>Ciudad / pueblo</dt>
              <dd>{item.town || '—'}</dd>
            </div>
            <div>
              <dt>Uso</dt>
              <dd>{item.use || '—'}</dd>
            </div>
            <div>
              <dt>ID</dt>
              <dd>{item.id}</dd>
            </div>
          </dl>
        </div>
      </header>
    </section>
  );
}
