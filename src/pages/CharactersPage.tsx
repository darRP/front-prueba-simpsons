import { useEffect, useState } from 'react';
import { api } from '../api/simpsonsApi';
import { CharacterCard } from '../components/CharacterCard';
import { Pagination } from '../components/Pagination';
import { usePageQuery } from '../hooks/usePageQuery';
import type { Character } from '../types/simpsons';

export function CharactersPage() {
  const { page, setPage } = usePageQuery();
  const [items, setItems] = useState<Character[]>([]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    api.getCharacters(page)
      .then((res) => {
        setItems(res.results);
        setPages(res.pages);
      })
      .catch(() => setError('No se pudo cargar personajes'))
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <p>Cargando personajes...</p>;
  if (error) return <p>{error}</p>;
  if (items.length === 0) return <p>No hay personajes para mostrar.</p>;

  return (
    <section>
      <h2>Personajes</h2>
      <div className="character-grid">
        {items.map((item) => (
          <CharacterCard key={item.id} character={item} />
        ))}
      </div>
      <Pagination page={page} pages={pages} onChange={setPage} />
    </section>
  );
}
