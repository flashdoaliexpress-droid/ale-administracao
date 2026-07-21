import { useCallback, useEffect, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { supabase, supabaseConfigured } from '../lib/supabase';
import type { PostDoc } from '../types/editor';
import type { CarouselJSON } from '../types/carousel';

interface PostRow {
  id: string;
  tema: string;
  titulo: string;
  tipo: string | null;
  slides_json: CarouselJSON['slides'];
  legenda: string | null;
  hashtags: string[] | null;
  cover_url: string | null;
  created_at: string;
  updated_at: string;
}

function rowToPost(r: PostRow): PostDoc {
  return {
    id: r.id,
    tema: r.tema,
    tipo: r.tipo ?? undefined,
    data: {
      titulo: r.titulo,
      slides: r.slides_json ?? [],
      legenda: r.legenda ?? '',
      hashtags: r.hashtags ?? [],
    },
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}
function postToRow(p: PostDoc) {
  return {
    id: p.id,
    tema: p.tema,
    titulo: p.data.titulo,
    tipo: p.tipo ?? null,
    slides_json: p.data.slides,
    legenda: p.data.legenda ?? null,
    hashtags: p.data.hashtags ?? [],
    cover_url: null,
  };
}

interface LibraryState {
  version: 2;
  posts: PostDoc[];
}
const initial: LibraryState = { version: 2, posts: [] };

export function usePostLibrary() {
  const [local, setLocal] = useLocalStorage<LibraryState>('post-library', initial);
  const [remote, setRemote] = useState<PostDoc[]>([]);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let mounted = true;
    (async () => {
      const { data, error } = await supabase
        .from('post_library')
        .select('*')
        .order('updated_at', { ascending: false });
      if (!mounted) return;
      if (error) console.error('[library] fetch', error);
      setRemote((data ?? []).map((r: any) => rowToPost(r as PostRow)));
    })();
    const channel = supabase
      .channel('post-library')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'post_library' }, async () => {
        const { data } = await supabase
          .from('post_library')
          .select('*')
          .order('updated_at', { ascending: false });
        setRemote((data ?? []).map((r: any) => rowToPost(r as PostRow)));
      })
      .subscribe();
    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const posts = supabaseConfigured ? remote : local.posts;

  const save = useCallback(
    async (post: PostDoc): Promise<PostDoc> => {
      const updated: PostDoc = { ...post, updatedAt: new Date().toISOString() };
      if (supabaseConfigured) {
        setRemote((prev) => {
          const idx = prev.findIndex((p) => p.id === updated.id);
          if (idx >= 0) { const next = [...prev]; next[idx] = updated; return next; }
          return [updated, ...prev];
        });
        const { error } = await supabase.from('post_library').upsert(postToRow(updated));
        if (error) console.error('[library] save', error);
      } else {
        setLocal((prev) => {
          const idx = prev.posts.findIndex((p) => p.id === updated.id);
          const posts = [...prev.posts];
          if (idx >= 0) posts[idx] = updated;
          else posts.unshift(updated);
          return { ...prev, posts: posts.slice(0, 60) };
        });
      }
      return updated;
    },
    [setLocal]
  );

  const remove = useCallback(
    async (id: string) => {
      if (supabaseConfigured) {
        setRemote((prev) => prev.filter((p) => p.id !== id));
        const { error } = await supabase.from('post_library').delete().eq('id', id);
        if (error) console.error('[library] remove', error);
      } else {
        setLocal((prev) => ({ ...prev, posts: prev.posts.filter((p) => p.id !== id) }));
      }
    },
    [setLocal]
  );

  const get = useCallback((id: string) => posts.find((p) => p.id === id), [posts]);

  return { posts, save, remove, get };
}
