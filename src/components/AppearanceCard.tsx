import { Link } from 'react-router-dom';
import { cdnImageUrl } from '../utils/cdnImageUrl';
import type { MediaAppearance } from '../types/simpsons';

interface Props {
  title: string;
  appearance: MediaAppearance;
  variant: 'episode' | 'short';
}

export function AppearanceCard({ title, appearance, variant }: Props) {
  const {
    id,
    name,
    season,
    episode_number,
    airdate,
    synopsis,
    description,
    image_path,
  } = appearance;

  return (
    <article className="appearance-card">
      <h3 className="appearance-card__title">{title}</h3>
      <div className="appearance-card__layout">
        <img
          className="appearance-card__img"
          src={cdnImageUrl(image_path, 500)}
          alt={name}
          width={200}
          height={200}
          loading="lazy"
        />
        <div className="appearance-card__body">
          {variant === 'episode' ? (
            <h4 className="appearance-card__name">
              <Link to={`/episodes/${id}`}>{name}</Link>
            </h4>
          ) : (
            <h4 className="appearance-card__name">{name}</h4>
          )}
          <dl className="detail-dl appearance-card__dl">
            <div>
              <dt>Temporada</dt>
              <dd>{season}</dd>
            </div>
            <div>
              <dt>{variant === 'short' ? 'Corto n.º' : 'Episodio n.º'}</dt>
              <dd>{episode_number}</dd>
            </div>
            <div>
              <dt>Emisión</dt>
              <dd>{airdate}</dd>
            </div>
          </dl>
          {synopsis ? (
            <div className="appearance-card__section">
              <h5>Sinopsis</h5>
              <p>{synopsis}</p>
            </div>
          ) : null}
          {description ? (
            <div className="appearance-card__section">
              <h5>Descripción</h5>
              <p>{description}</p>
            </div>
          ) : null}
          {variant === 'episode' ? (
            <Link className="appearance-card__cta" to={`/episodes/${id}`}>
              Ver ficha del episodio →
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
