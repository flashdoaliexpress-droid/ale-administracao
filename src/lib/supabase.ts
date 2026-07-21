import { createClient } from '@supabase/supabase-js';

// Cliente Supabase (browser). Usa a publishable key + RLS.
// Escritas nas tabelas privadas exigem sessão autenticada (Kauã loga uma vez).

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.warn(
    '[supabase] Falta VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY em .env.local — o painel roda em modo offline (localStorage).'
  );
}

export const supabase = createClient(url ?? 'http://localhost:0', anonKey ?? 'anon', {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: 'ale-admin-auth',
  },
});

export const supabaseConfigured = Boolean(url && anonKey);
