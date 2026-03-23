import { useEffect, useState } from 'react';
import { api } from '../api/simpsonsApi';
import { CardItem } from '../components/CardItem';
import { Pagination } from '../components/Pagination';
import { usePageQuery } from '../hooks/usePageQuery';
import type { Episode } from '../types/simpsons';

export function EpisodesPage() {
  const { page, setPage } = usePageQuery();
  const [items, setItems] = useState<Episode[]>([]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.getEpisodes(page)
      .then((res) => {
        setItems(res.results);
        setPages(res.pages);
      })
      .catch(() => setError('No se pudo cargar episodios'))
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <p>Cargando episodios...</p>;
  if (error) return <p>{error}</p>;
  if (items.length === 0) return <p>No hay episodios para mostrar.</p>;

  return (
    <section>
      <h2>Episodios</h2>
      <div className="grid">
        {items.map((item) => (
          <CardItem key={item.id} to={`/episodes/${item.id}`} title={item.name} subtitle={`Temporada ${item.season}`} image={item.image_path} />
        ))}
      </div>
      <Pagination page={page} pages={pages} onChange={setPage} />
    </section>
  );
}
