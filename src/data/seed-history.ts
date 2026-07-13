import type { HistoryEntry } from '../hooks/useCarouselHistory';

// Os dois carrosséis já publicados, slide a slide.
// Fonte: ale-aguiar/marketing/conteudo/carrossel-*-2026-07-07/{carrossel.html,legenda.md}
// São a referência visual do gerador — não editar sem atualizar o post original.

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
yesterday.setHours(14, 20, 0, 0);

const yesterdayEarlier = new Date(yesterday);
yesterdayEarlier.setHours(10, 45, 0, 0);

const LEGENDA_PLANEJAMENTO = `Do papel à chave — um único ponto de contato.

Cliente que fecha comigo não precisa lidar com marceneiro, empreiteiro e fornecedor separados. Cada etapa passa por mim: briefing, projeto, gerenciamento, acompanhamento e entrega. Você acompanha o progresso. Eu conduzo o processo.

Arraste pro lado e vê o passo a passo.

—

Alessandra Aguiar Arquitetura
Projeto arquitetônico, gerenciamento e acompanhamento de obra em Macaé/RJ.
Sem terceirizar decisão. Sem multiplicar interlocutor.

📩 DM pra conversar.`;

const LEGENDA_PROBLEMA = `Você contratou alguém — e virou gerente de obra sem querer?

Cotação atrasada, fornecedor sumido, decisão no grupo do WhatsApp às 22h. A obra que era pra ser um sonho vira uma segunda jornada. E ninguém te avisou disso quando começou.

Arraste pro lado — te mostro como não repetir esse ciclo.

—

Alessandra Aguiar Arquitetura
Projeto, gerenciamento e acompanhamento de obra em Macaé/RJ.
Um único ponto de contato, do primeiro rascunho ao dia da mudança.

📩 DM pra conversar.`;

export const HISTORY_SEED: HistoryEntry[] = [
  {
    id: 'seed-planejamento-chave',
    tema: 'do planejamento à chave — um único ponto de contato',
    tipo: 'educativo',
    createdAt: yesterday.toISOString(),
    data: {
      titulo: 'Do planejamento à chave, um único ponto de contato',
      slides: [
        {
          layout: 'capa',
          theme: 'cream',
          eyebrow: 'Do início ao fim',
          headline: 'Planejamento, obra, entrega. Você acompanha. Eu conduzo.',
          body: 'Um único ponto de contato do papel à chave.',
        },
        {
          layout: 'numeral',
          theme: 'dark',
          numeral: '01',
          eyebrow: 'Escuta',
          headline: 'Briefing.',
          body: 'Entendo como você vive antes de desenhar como você vai morar.',
          photo: '/foto-ale.png',
          photoMode: 'coluna',
        },
        {
          layout: 'numeral',
          theme: 'cream',
          numeral: '02',
          eyebrow: 'Desenho',
          headline: 'Projeto arquitetônico.',
          body: 'Desenho técnico e curadoria estética no mesmo passo. Detalhe fino, decisão embasada.',
        },
        {
          layout: 'numeral',
          theme: 'dark',
          numeral: '03',
          eyebrow: 'Execução',
          headline: 'Gerenciamento de obra.',
          body: 'Fornecedores, cronograma, orçamento. A obra roda por dentro — você fica por fora dela.',
        },
        {
          layout: 'numeral',
          theme: 'cream',
          numeral: '04',
          eyebrow: 'Presença',
          headline: 'Acompanhamento.',
          body: 'Visita, revisão, ajuste — no ritmo da obra. Cada decisão registrada, cada mudança validada.',
        },
        {
          layout: 'numeral',
          theme: 'dark',
          numeral: '05',
          eyebrow: 'Entrega',
          headline: 'Chave na mão.',
          body: 'O espaço pronto pra receber sua vida. Sem lista pendente, sem loose end.',
        },
        {
          layout: 'cta',
          theme: 'accent',
          headline: 'Um único ponto de contato.',
          body: 'Do início ao fim. Sem terceirizar decisão, sem multiplicar interlocutor.',
        },
      ],
      legenda: LEGENDA_PLANEJAMENTO,
      hashtags: [
        'arquiteturamacae', 'arquiteturarj', 'arquiteturaresidencial', 'projetoarquitetonico',
        'gerenciamentodeobra', 'reformaaltopadrão', 'arquitetaresidencial', 'macae',
        'riodejaneiro', 'arquiteturadeinteriores', 'reformacompleta', 'projetoexecutivo',
        'arquitetura', 'arquiteturacontemporanea', 'obraentregue',
      ],
    },
  },
  {
    id: 'seed-problema-solucao',
    tema: 'você contratou alguém e virou gerente de obra',
    tipo: 'provocacao',
    createdAt: yesterdayEarlier.toISOString(),
    data: {
      titulo: 'A reforma que não vira dor de cabeça',
      slides: [
        {
          layout: 'capa',
          theme: 'dark',
          eyebrow: 'Arquitetura · Alto padrão',
          headline: 'A reforma que não vira dor de cabeça.',
          photo: '/foto-projeto.png',
        },
        {
          layout: 'conteudo',
          theme: 'dark',
          eyebrow: 'A dor',
          headline: 'Você contrata alguém — e vira gerente de obra sem querer.',
          body: 'Cotação atrasada, fornecedor que some, decisão de última hora no grupo do WhatsApp. A obra vira uma segunda jornada — e ninguém te avisou disso.',
        },
        {
          layout: 'numeral',
          theme: 'cream',
          numeral: '3',
          eyebrow: 'Estatística invisível',
          headline: 'meses viraram oito.',
          body: 'Prazo é o primeiro a escapar quando não há quem conduza a obra por dentro.',
        },
        {
          layout: 'conteudo',
          theme: 'dark',
          eyebrow: 'A virada',
          headline: 'Comigo, cada etapa tem responsável. E o responsável não é você.',
          body: 'Cronograma real, fornecedor de confiança, decisão informada. Você acompanha — não conduz.',
        },
        {
          layout: 'conteudo',
          theme: 'cream',
          eyebrow: 'O método',
          headline: 'Curadoria estética + condução técnica.',
          body: 'Um projeto coerente do primeiro rascunho ao dia da mudança. Sem improviso, sem retrabalho.',
          photo: '/foto-projeto-2.png',
          photoMode: 'bloco',
        },
        {
          layout: 'cta',
          theme: 'accent',
          headline: 'Arquitetura sem improviso.',
          body: 'Se faz sentido pra sua próxima obra, o direct tá aberto.',
        },
      ],
      legenda: LEGENDA_PROBLEMA,
      hashtags: [
        'arquiteturamacae', 'arquiteturarj', 'arquiteturadealtopadraomacae', 'reformaresidencial',
        'gerenciamentodeobra', 'arquitetaresidencial', 'arquiteturadeinteriores', 'reformaaltopadrão',
        'macae', 'riodejaneiro', 'arquiteturaparaquemquer', 'arquitetacom',
        'arquitetadobrasil', 'obranainhora', 'projetoscompletos',
      ],
    },
  },
];
