import { BACKGROUNDS_MANIFEST, DEFAULT_TAGS } from '../data/backgrounds-manifest';

// Vite: enumera todos os arquivos em src/Imagens-carrosseis/ e resolve URLs no build.
const modules = import.meta.glob('/src/Imagens-carrosseis/*.{png,jpg,jpeg,jfif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export interface Background {
  /** URL resolvida (com hash de asset em prod) */
  url: string;
  /** Nome do arquivo sem extensão */
  name: string;
  /** Tags normalizadas */
  tags: string[];
  /** Peso na priorização */
  weight: number;
}

const stripAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const norm = (s: string) => stripAccents(s).toLowerCase().trim();

function baseName(path: string): string {
  const file = path.split('/').pop() ?? path;
  return file.replace(/\.[^.]+$/, '');
}

/** Lista todas as imagens disponíveis com metadados. */
export const BACKGROUNDS: Background[] = Object.entries(modules).map(([path, url]) => {
  const name = baseName(path);
  const meta = BACKGROUNDS_MANIFEST[name];
  return {
    url,
    name,
    tags: (meta?.tags ?? DEFAULT_TAGS).map(norm),
    weight: meta?.weight ?? 1,
  };
});

/** Score por interseção de keywords do tema com as tags do fundo. */
function scoreBackground(bg: Background, temaTokens: string[]): number {
  let s = 0;
  for (const token of temaTokens) {
    if (!token) continue;
    for (const tag of bg.tags) {
      if (tag === token) s += 3;
      else if (tag.includes(token) || token.includes(tag)) s += 1;
    }
  }
  return s * bg.weight;
}

/**
 * Escolhe um fundo pra um slide específico do carrossel.
 * - tema: texto do usuário
 * - slideIndex: distribui fundos diferentes entre slides
 * - avoid: URLs já usadas (não repete no mesmo carrossel se possível)
 * - hashSeed: rotaciona empates de forma estável
 *
 * Retorna null quando não faz sentido usar fundo (ex: nada disponível).
 */
export function pickBackground(
  tema: string,
  slideIndex: number,
  avoid: string[] = [],
  hashSeed = 0
): Background | null {
  if (BACKGROUNDS.length === 0) return null;

  const tokens = norm(tema).split(/[^a-z0-9]+/).filter((t) => t.length > 2);

  const scored = BACKGROUNDS.map((bg) => ({
    bg,
    score: scoreBackground(bg, tokens) + (avoid.includes(bg.url) ? -100 : 0),
  })).sort((a, b) => b.score - a.score);

  const topScore = scored[0]?.score ?? 0;
  const top = scored.filter((s) => s.score === topScore).map((s) => s.bg);

  if (top.length === 0) return null;
  const idx = (hashSeed + slideIndex) % top.length;
  return top[idx];
}

/** Só verifica se há fundo relevante o suficiente pra usar. */
export function hasStrongMatch(tema: string): boolean {
  const tokens = norm(tema).split(/[^a-z0-9]+/).filter((t) => t.length > 2);
  return BACKGROUNDS.some((bg) => scoreBackground(bg, tokens) >= 3);
}
