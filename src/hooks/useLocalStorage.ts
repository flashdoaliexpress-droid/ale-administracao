import { useCallback, useEffect, useState } from 'react';
import { load, save } from '../lib/storage';

export function useLocalStorage<T>(scope: string, initial: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(() => load<T>(scope, initial));

  useEffect(() => {
    save(scope, state);
  }, [scope, state]);

  const update = useCallback((v: T | ((prev: T) => T)) => {
    setState((prev) => (typeof v === 'function' ? (v as (p: T) => T)(prev) : v));
  }, []);

  return [state, update];
}
