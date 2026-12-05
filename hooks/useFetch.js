import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../services/api';

// Runs an async loader and exposes { data, loading, error, reload }.
export default function useFetch(loader) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await loader());
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [loader]);

  useEffect(() => { reload(); }, [reload]);

  return { data, loading, error, reload };
}
