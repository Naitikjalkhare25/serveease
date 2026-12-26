import { useEffect, useState, useCallback } from 'react';

export function useFetch(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [tick, setTick] = useState(0);
  const getter = useCallback(fn, deps);
  useEffect(() => {
    let mounted = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    Promise.resolve().then(getter)
      .then((data) => { if (mounted) setState({ data, loading: false, error: null }); })
      .catch((e) => { if (mounted) setState({ data: null, loading: false, error: e?.response?.data?.message || e?.message || 'Something went wrong' }); });
    return () => { mounted = false; };
  }, [getter, tick]);
  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload };
}
