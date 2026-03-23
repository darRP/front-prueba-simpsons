import { useEffect, useState } from 'react';
import { api } from '../api/simpsonsApi';
import { CardItem } from '../components/CardItem';
import { Pagination } from '../components/Pagination';
import { usePageQuery } from '../hooks/usePageQuery';
import type { Location } from '../types/simpsons';

export function LocationsPage() {
  const { page, setPage } = usePageQuery();
  const [items, setItems] = useState<Location[]>([]);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.getLocations(page)
      .then((res) => {
        setItems(res.results);
        setPages(res.pages);
      })
      .catch(() => setError('No se pudo cargar locaciones'))
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <p>Cargando locaciones...</p>;
  if (error) return <p>{error}</p>;
  if (items.length === 0) return <p>No hay locaciones para mostrar.</p>;

  return (
    <section>
      <h2>Locaciones</h2>
      <div className="grid">
        {items.map((item) => (
          <CardItem key={item.id} to={`/locations/${item.id}`} title={item.name} subtitle={item.town || 'Sin ciudad'} image={item.image_path} />
        ))}
      </div>
      <Pagination page={page} pages={pages} onChange={setPage} />
    </section>
  );
}
