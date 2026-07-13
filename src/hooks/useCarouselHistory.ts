import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { CarouselJSON, PostTipo } from '../types/carousel';
import { HISTORY_SEED } from '../data/seed-history';

export interface HistoryEntry {
  id: string;
  tema: string;
  tipo: PostTipo;
  createdAt: string;
  data: CarouselJSON;
}

// Bump a versão sempre que HISTORY_SEED mudar — é o que força o recarregamento
// do seed em quem já tem histórico salvo no localStorage.
interface HistoryState {
  version: 3;
  entries: HistoryEntry[];
}

const initial: HistoryState = { version: 3, entries: HISTORY_SEED };
const uid = () => Math.random().toString(36).slice(2, 10);

export function useCarouselHistory() {
  const [state, setState] = useLocalStorage<HistoryState>('history', initial);

  // Migração leve: histórico de versão anterior (ou sem versão) → recarrega seed.
  if (state.version !== 3) {
    setState(initial);
  }

  const push = useCallback(
    (entry: Omit<HistoryEntry, 'id' | 'createdAt'>) => {
      setState((prev) => {
        const newEntry: HistoryEntry = {
          ...entry,
          id: uid(),
          createdAt: new Date().toISOString(),
        };
        // Limita a 30 pra localStorage não estourar
        const entries = [newEntry, ...prev.entries].slice(0, 30);
        return { ...prev, entries };
      });
    },
    [setState]
  );

  const remove = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, entries: prev.entries.filter((e) => e.id !== id) }));
    },
    [setState]
  );

  const clear = useCallback(
    () => setState({ version: 3, entries: [] }),
    [setState]
  );

  const restoreSeed = useCallback(() => setState(initial), [setState]);

  return {
    entries: state.entries,
    push,
    remove,
    clear,
    restoreSeed,
  };
}
