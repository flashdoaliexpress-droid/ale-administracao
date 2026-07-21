import { useEffect, useState, useCallback } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabase';
import type { RealtimeChannel } from '@supabase/supabase-js';

interface QueryOpts {
  /** Filtro simples: `col=value` */
  filter?: Record<string, string | number | boolean>;
  order?: { column: string; ascending?: boolean };
  /** Se true, escuta changes na tabela via realtime */
  realtime?: boolean;
}

/**
 * Hook simples pra select + realtime.
 * Retorna dados, loading, error, refetch.
 * Se Supabase não estiver configurado, retorna array vazio (modo offline).
 */
export function useSupabaseQuery<T = any>(
  table: string,
  opts: QueryOpts = {}
): {
  data: T[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
} {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const optsKey = JSON.stringify(opts);

  const fetchIt = useCallback(async () => {
    if (!supabaseConfigured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    let q = supabase.from(table).select('*');
    if (opts.filter) {
      for (const [k, v] of Object.entries(opts.filter)) q = q.eq(k, v);
    }
    if (opts.order) q = q.order(opts.order.column, { ascending: opts.order.ascending ?? true });
    const { data: rows, error } = await q;
    if (error) {
      setError(error.message);
      setData([]);
    } else {
      setError(null);
      setData((rows ?? []) as T[]);
    }
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, optsKey]);

  useEffect(() => {
    fetchIt();
  }, [fetchIt]);

  useEffect(() => {
    if (!opts.realtime || !supabaseConfigured) return;
    const channel: RealtimeChannel = supabase
      .channel(`realtime:${table}`)
      .on('postgres_changes', { event: '*', schema: 'public', table }, () => {
        fetchIt();
      })
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, opts.realtime, fetchIt]);

  return { data, loading, error, refetch: fetchIt };
}
