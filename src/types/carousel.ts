export type SlideLayout =
  | 'capa'
  | 'conteudo'
  | 'numeral'
  | 'stat'
  | 'tabela'
  | 'placar'
  | 'citacao'
  | 'lista'
  | 'dividido'
  | 'timeline'
  | 'cta';

export type SlideTheme = 'dark' | 'cream' | 'accent';

/** Foto ocupa a lateral direita do slide. `bloco` = 480×640 no canto; `coluna` = faixa full-height. */
export type PhotoMode = 'fundo' | 'bloco' | 'coluna';

export interface TableRow {
  label: string;
  a: string;
  b: string;
}

/** Linha do placar: mesma métrica, dois cenários. `melhor` marca qual lado ganha destaque. */
export interface ScoreRow {
  label: string;
  a: string;
  b: string;
  melhor?: 'a' | 'b';
}

export interface DividedColumn {
  eyebrow: string;
  headline: string;
  body?: string;
}

export interface TimelineStep {
  marco: string;
  headline: string;
  body?: string;
}

export interface Slide {
  layout: SlideLayout;
  theme: SlideTheme;
  eyebrow?: string;
  numeral?: string;
  headline: string;
  body?: string;
  /** Arquivo em /public. Sem isso, os campos de foto são ignorados. */
  photo?: string;
  photoMode?: PhotoMode;
  // stat: número gigante + label
  stat?: { value: string; label: string };
  // citacao: pull quote com autoria
  quote?: string;
  attribution?: string;
  // tabela: comparativo 2 colunas
  columnA?: string;
  columnB?: string;
  rows?: TableRow[];
  // placar: comparativo com lado vencedor
  scores?: ScoreRow[];
  // dividido: 2 blocos lado a lado
  columns?: DividedColumn[];
  // lista: bullets numerados
  items?: string[];
  // timeline: etapas com marco temporal
  steps?: TimelineStep[];
}

export interface CarouselJSON {
  titulo: string;
  slides: Slide[];
  legenda: string;
  hashtags: string[];
}

export type PostTipo = 'educativo' | 'provocacao' | 'portfolio';

export const TIPO_LABEL: Record<PostTipo, string> = {
  educativo: 'Educativo',
  provocacao: 'Provocação',
  portfolio: 'Portfólio',
};
