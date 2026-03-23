import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export function usePageQuery() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const page = useMemo(() => {
    const raw = Number(searchParams.get('page') || '1');
    if (Number.isNaN(raw) || raw < 1) return 1;
    return raw;
  }, [searchParams]);

  function setPage(nextPage: number) {
    const safePage = Math.max(1, nextPage);
    const next = new URLSearchParams(searchParams);
    next.set('page', String(safePage));
    navigate({ search: next.toString() });
  }

  return { page, setPage };
}
