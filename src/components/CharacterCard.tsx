import { Link } from 'react-router-dom';
import { cdnImageUrl } from '../utils/cdnImageUrl';
import type { Character } from '../types/simpsons';

interface Props {
  character: Character;
}

function statusBadgeClass(status: string): string {
  const s = status.toLowerCase();
  if (s.includes('alive')) return 'character-card__badge--alive';
  if (s.includes('deceased') || s.includes('dead')) return 'character-card__badge--deceased';
  return 'character-card__badge--neutral';
}

export function CharacterCard({ character }: Props) {
  const {
    id,
    name,
    occupation,
    age,
    status,
    portrait_path,
    phrases,
  } = character;

  const catchphrase = phrases?.[0];

  return (
    <Link className="character-card" to={`/characters/${id}`}>
      <div className="character-card__image-wrap">
        <img
          className="character-card__img"
          src={cdnImageUrl(portrait_path, 500)}
          alt={name}
          width={160}
          height={160}
          loading="lazy"
          decoding="async"
        />
      </div>
      <h3 className="character-card__name">{name}</h3>
      <p className="character-card__occupation" title={occupation}>
        {occupation || 'Sin ocupación'}
      </p>
      <div className="character-card__meta">
        <span className="character-card__age">
          Age: <strong>{age ?? '?'}</strong>
        </span>
        <span className={`character-card__badge ${statusBadgeClass(status)}`}>
          {status}
        </span>
      </div>
      {catchphrase ? (
        <p className="character-card__phrase">&ldquo;{catchphrase}&rdquo;</p>
      ) : null}
    </Link>
  );
}
