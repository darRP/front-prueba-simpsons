import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/simpsonsApi';
import { AppearanceCard } from '../components/AppearanceCard';
import { cdnImageUrl } from '../utils/cdnImageUrl';
import type { CharacterDetail } from '../types/simpsons';

export function CharacterDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState<CharacterDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');

    api
      .getCharacter(Number(id))
      .then(setItem)
      .catch(() => setError('No se pudo cargar el personaje'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <p className="page-state page-state--loading" role="status">
        Cargando personaje…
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
    return <p className="page-state">No se encontró el personaje.</p>;
  }

  return (
    <section className="detail-page">
      <Link to="/characters?page=1" className="detail-back">
        ← Volver a personajes
      </Link>

      <header className="detail-hero">
        <img
          className="detail-hero__img"
          src={cdnImageUrl(item.portrait_path, 500)}
          alt={item.name}
          width={280}
          height={280}
          loading="eager"
          decoding="async"
        />
        <div className="detail-hero__content">
          <h2 className="detail-hero__title">{item.name}</h2>
          <dl className="detail-dl detail-dl--grid">
            <div>
              <dt>Ocupación</dt>
              <dd>{item.occupation || '—'}</dd>
            </div>
            <div>
              <dt>Estado</dt>
              <dd>{item.status}</dd>
            </div>
            <div>
              <dt>Edad</dt>
              <dd>{item.age ?? '—'}</dd>
            </div>
            {item.gender ? (
              <div>
                <dt>Género</dt>
                <dd>{item.gender}</dd>
              </div>
            ) : null}
            {item.birthdate ? (
              <div>
                <dt>Nacimiento</dt>
                <dd>{item.birthdate}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </header>

      {item.description ? (
        <article className="detail-block">
          <h3 className="detail-block__title">Biografía</h3>
          <p className="detail-prose">{item.description}</p>
        </article>
      ) : null}

      {item.phrases && item.phrases.length > 0 ? (
        <article className="detail-block">
          <h3 className="detail-block__title">Frases memorables</h3>
          <ul className="detail-phrases">
            {item.phrases.map((phrase, i) => (
              <li key={`${i}-${phrase.slice(0, 24)}`}>&ldquo;{phrase}&rdquo;</li>
            ))}
          </ul>
        </article>
      ) : null}

      {item.first_appearance_ep ? (
        <AppearanceCard
          title="Primera aparición (episodio de TV)"
          appearance={item.first_appearance_ep}
          variant="episode"
        />
      ) : null}

      {item.first_appearance_sh ? (
        <AppearanceCard
          title="Primera aparición (corto de Tracey Ullman)"
          appearance={item.first_appearance_sh}
          variant="short"
        />
      ) : null}
    </section>
  );
}
