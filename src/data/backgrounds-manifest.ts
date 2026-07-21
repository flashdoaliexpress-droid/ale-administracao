// Manifest de tags por imagem de fundo em src/Imagens-carrosseis/.
// Chave = nome do arquivo (sem extensão). Kauã ajusta livremente:
// pode adicionar novos arquivos e mapear tags aqui, ou renomear arquivos
// (o gerador cai no default se não encontrar entrada explícita).
//
// Tags são keywords normalizadas (minúsculas, sem acento). Um match forte
// no tema ganha o slot; sem match, o gerador rotaciona por hash pra evitar
// repetição visual.

export interface BackgroundMeta {
  tags: string[];
  /** Peso relativo (1=default, 2=priorizar em empate) */
  weight?: number;
  /** Descrição curta pra debug/UI */
  hint?: string;
}

export const BACKGROUNDS_MANIFEST: Record<string, BackgroundMeta> = {
  'Material - Gerador de carrossel e posts': {
    tags: ['comercial', 'predio', 'fachada', 'edificio', 'corporativo', 'alto padrao', 'vertical', 'arquitetura'],
    hint: 'Prédio comercial contemporâneo — vidro e madeira, imponente',
  },
  'Material - Gerador de carrossel e posts (2)': {
    tags: ['loja', 'varejo', 'comercial', 'fachada', 'noturno', 'vitrine', 'boutique', 'iluminacao'],
    hint: 'Fachada de loja iluminada — noturno, vitrine em destaque',
  },
  'Material - Gerador de carrossel e posts (3)': {
    tags: ['restaurante', 'interior', 'ambiente', 'gastronomia', 'cafe', 'aconchegante', 'comercial'],
    hint: 'Interior de restaurante/café — mesas, pendentes, tons quentes',
  },
  'Material - Gerador de carrossel e posts (4)': {
    tags: ['comercial', 'ambiente', 'interior', 'arquitetura', 'sofisticado'],
  },
  'Material - Gerador de carrossel e posts (5)': {
    tags: ['comercial', 'ambiente', 'interior', 'arquitetura', 'sofisticado'],
  },
  'Material - Gerador de carrossel e posts (6)': {
    tags: ['comercial', 'ambiente', 'interior', 'arquitetura', 'sofisticado'],
  },
};

/** Tags default quando o arquivo não estiver no manifest. */
export const DEFAULT_TAGS = ['arquitetura', 'comercial', 'alto padrao'];
