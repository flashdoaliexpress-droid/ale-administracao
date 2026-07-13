import type { CarouselJSON, PostTipo } from '../types/carousel';

// Cada template é um carrossel completo já pensado — capa editorial, slides variados,
// legenda e hashtags coerentes com o tom Ale Aguiar. O tema digitado apenas SELECIONA
// o template certo (via fuzzy match de keywords) e é referenciado só na primeira linha
// da legenda. NUNCA cola literalmente no headline da capa.
//
// Regra de composição: nenhum carrossel repete o mesmo layout em dois slides seguidos,
// e todo miolo tem pelo menos um slide "duro" (tabela, placar, timeline ou dividido) —
// é o que separa um carrossel de um mural de frases.

export interface CarouselTemplate {
  id: string;
  tipo: PostTipo;
  label: string;
  keywords: string[];
  carousel: CarouselJSON;
}

const closingLegenda = (linhaInicial: string, corpo: string, sub?: string) =>
  `${linhaInicial}\n\n${corpo}\n\n—\n\nAlessandra Aguiar Arquitetura\n${sub ?? 'Projeto, gerenciamento e acompanhamento de obra em Macaé/RJ.'}\n\n📩 DM pra conversar.`;

const HASH_BASE = [
  'arquiteturamacae', 'arquiteturarj', 'arquiteturaresidencial', 'macae', 'riodejaneiro',
  'arquitetaresidencial', 'arquiteturadeinteriores', 'projetoarquitetonico', 'reformaresidencial',
];

// ============================================================
// EDUCATIVO
// ============================================================

const educJornada: CarouselTemplate = {
  id: 'educ-jornada',
  tipo: 'educativo',
  label: 'Jornada · 5 etapas',
  keywords: ['jornada', 'etapas', 'processo', 'como funciona', 'passo a passo', 'do inicio', 'como conduz', 'metodo', 'método'],
  carousel: {
    titulo: 'Do planejamento à chave, um único ponto de contato',
    slides: [
      { layout: 'capa', theme: 'cream', eyebrow: 'Do início ao fim', headline: 'Planejamento, obra, entrega. Você acompanha. Eu conduzo.', body: 'Um único ponto de contato do papel à chave.' },
      { layout: 'numeral', theme: 'dark', numeral: '01', eyebrow: 'Escuta', headline: 'Briefing.', body: 'Entendo como você vive antes de desenhar como você vai morar.', photo: '/foto-ale.png', photoMode: 'coluna' },
      { layout: 'numeral', theme: 'cream', numeral: '02', eyebrow: 'Desenho', headline: 'Projeto arquitetônico.', body: 'Desenho técnico e curadoria estética no mesmo passo. Detalhe fino, decisão embasada.' },
      { layout: 'numeral', theme: 'dark', numeral: '03', eyebrow: 'Execução', headline: 'Gerenciamento de obra.', body: 'Fornecedores, cronograma, orçamento. A obra roda por dentro — você fica por fora dela.' },
      { layout: 'numeral', theme: 'cream', numeral: '04', eyebrow: 'Presença', headline: 'Acompanhamento.', body: 'Visita, revisão, ajuste — no ritmo da obra. Cada decisão registrada, cada mudança validada.' },
      { layout: 'numeral', theme: 'dark', numeral: '05', eyebrow: 'Entrega', headline: 'Chave na mão.', body: 'O espaço pronto pra receber sua vida. Sem lista pendente, sem loose end.' },
      { layout: 'cta', theme: 'accent', headline: 'Um único ponto de contato.', body: 'Do início ao fim. Sem terceirizar decisão, sem multiplicar interlocutor.' },
    ],
    legenda: closingLegenda(
      'Do papel à chave — um único ponto de contato.',
      'Cliente que fecha comigo não precisa lidar com marceneiro, empreiteiro e fornecedor separados. Cada etapa passa por mim: briefing, projeto, gerenciamento, acompanhamento e entrega. Você acompanha o progresso. Eu conduzo o processo.\n\nArraste pro lado e vê o passo a passo.',
      'Projeto arquitetônico, gerenciamento e acompanhamento de obra em Macaé/RJ.\nSem terceirizar decisão. Sem multiplicar interlocutor.'
    ),
    hashtags: [...HASH_BASE, 'gerenciamentodeobra', 'reformaaltopadrão', 'projetoexecutivo', 'obraentregue', 'arquiteturacontemporanea', 'reformacompleta'],
  },
};

const educComparacao: CarouselTemplate = {
  id: 'educ-comparacao',
  tipo: 'educativo',
  label: 'Comparativo · tabela',
  keywords: ['diferenca', 'diferença', 'entre', 'versus', 'vs', ' ou ', 'compara', 'projeto x', 'interiores'],
  carousel: {
    titulo: 'Arquitetura e design de interiores, onde termina um e começa o outro',
    slides: [
      { layout: 'capa', theme: 'dark', eyebrow: 'Arquitetura · Guia', headline: 'Duas palavras, dois escopos.', body: 'Confundir custa tempo, dinheiro e coerência estética.' },
      { layout: 'conteudo', theme: 'cream', eyebrow: 'Contexto', headline: 'No dia a dia, elas se cruzam.', body: 'Mas cada uma resolve uma pergunta diferente. Quem contrata sem saber a fronteira acaba pagando duas vezes pela mesma decisão.' },
      {
        layout: 'tabela',
        theme: 'dark',
        eyebrow: 'Comparativo',
        headline: 'O que cada uma resolve.',
        columnA: 'Projeto',
        columnB: 'Interiores',
        rows: [
          { label: 'Escopo', a: 'Estrutura e volume', b: 'Atmosfera e detalhe' },
          { label: 'Decisão', a: 'Layout, circulação', b: 'Materiais, mobília' },
          { label: 'Momento', a: 'Antes da obra', b: 'Durante e depois' },
          { label: 'Entrega', a: 'Espaço funcional', b: 'Espaço com identidade' },
        ],
      },
      {
        layout: 'dividido',
        theme: 'cream',
        eyebrow: 'A fronteira',
        headline: 'Um sem o outro não conclui a obra.',
        columns: [
          { eyebrow: 'Só projeto', headline: 'Fica cru.', body: 'Planta impecável, ambiente sem alma. A casa funciona, mas não recebe ninguém.' },
          { eyebrow: 'Só interiores', headline: 'Vira remendo.', body: 'Curadoria linda amarrada num layout que não sustenta. O bonito acaba refém do que sobrou.' },
        ],
      },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'Onde atuo', headline: 'Os dois passam pelo mesmo olhar.', body: 'A curadoria de material começa no briefing. A engenharia da planta já pensa no acabamento. Nada é decidido em ilha.' },
      { layout: 'cta', theme: 'accent', headline: 'Um só olhar, do traço à decoração.', body: 'Projeto e interiores sob a mesma condução.' },
    ],
    legenda: closingLegenda(
      'Arquitetura e design de interiores caminham juntos — mas resolvem coisas diferentes.',
      'A confusão é comum: cliente contrata "arquiteto" achando que já vem com mobília; contrata "designer" achando que resolve planta. Um ecossistema bem coordenado tem os dois passando pelo mesmo profissional — não em contratos separados que precisam ser costurados depois.\n\nArraste pro lado. É uma tabela pequena, mas resolve muita dúvida.',
      'Projeto arquitetônico e design de interiores em Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'designdeinteriores', 'interioresdealtopadrao', 'projetoexecutivo', 'arquiteturacontemporanea', 'reformacompleta', 'reformaaltopadrão'],
  },
};

const educSinais: CarouselTemplate = {
  id: 'educ-sinais',
  tipo: 'educativo',
  label: 'Sinais · numeral',
  keywords: ['sinal', 'sinais', 'quando', 'preciso', 'como saber', 'preciso de', 'hora de'],
  carousel: {
    titulo: '3 sinais de que sua reforma precisa de um arquiteto',
    slides: [
      { layout: 'capa', theme: 'dark', eyebrow: 'Arquitetura · Guia', headline: '3 sinais de que sua obra pede um arquiteto.', photo: '/foto-projeto.png' },
      { layout: 'numeral', theme: 'cream', numeral: '01', eyebrow: 'Sinal', headline: 'A planta não conversa com sua rotina.', body: 'Circulação apertada, ambiente subutilizado, mobília improvisada. A arquitetura resolve antes de virar dor.' },
      { layout: 'numeral', theme: 'dark', numeral: '02', eyebrow: 'Sinal', headline: 'Cada decisão vira aposta.', body: 'Sem projeto executivo, marceneiro decide medida, eletricista escolhe ponto, pedreiro define pé-direito. O gosto vira colcha de retalhos.' },
      { layout: 'numeral', theme: 'cream', numeral: '03', eyebrow: 'Sinal', headline: 'O orçamento infla no meio do caminho.', body: 'Retrabalho é o vilão silencioso. Um projeto detalhado antecipa custo e evita surpresa na obra.' },
      {
        layout: 'placar',
        theme: 'dark',
        eyebrow: 'O que muda',
        headline: 'A mesma obra, dois caminhos.',
        columnA: 'Sem projeto',
        columnB: 'Com projeto',
        scores: [
          { label: 'Decisão', a: 'Tomada no canteiro, no susto', b: 'Tomada no papel, com tempo', melhor: 'b' },
          { label: 'Custo', a: 'Descoberto na fatura', b: 'Previsto no orçamento', melhor: 'b' },
          { label: 'Prazo', a: 'Escorrega a cada imprevisto', b: 'Cronograma com folga real', melhor: 'b' },
        ],
      },
      { layout: 'cta', theme: 'accent', headline: 'Arquitetura sem improviso.', body: 'Decisão embasada, do primeiro traço à chave.' },
    ],
    legenda: closingLegenda(
      'Três sinais que costumo ouvir de quem descobriu tarde que precisava de arquiteto.',
      'Nenhum deles é grave sozinho. Mas quando dois aparecem juntos, é quase certo que a obra caminha pra virar mais uma daquelas histórias de "eu queria ter chamado alguém antes".\n\nArraste pro lado e reconheça se algum deles está no seu radar.',
      'Projeto e consultoria em arquitetura · Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'reformaaltopadrão', 'projetoexecutivo', 'obranainhora', 'arquiteturacontemporanea', 'reformacompleta', 'arquiteturaparaquemquer'],
  },
};

const educChecklist: CarouselTemplate = {
  id: 'educ-checklist',
  tipo: 'educativo',
  label: 'Checklist · lista + timeline',
  keywords: ['checklist', 'antes de', 'lista', 'preparar', 'começar', 'iniciar', 'contratar'],
  carousel: {
    titulo: 'Antes de começar uma reforma, resolva estas 5 coisas',
    slides: [
      { layout: 'capa', theme: 'cream', eyebrow: 'Antes da obra', headline: 'O que resolver antes do primeiro traço.', body: 'Cinco decisões que, tomadas fora de hora, custam meses.' },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'Por quê', headline: 'A pressa de começar é o custo de refazer.', body: 'Todo mês que a gente "ganha" começando cedo, a obra devolve dobrado em retrabalho e ajuste emergencial.' },
      {
        layout: 'lista',
        theme: 'cream',
        eyebrow: 'Checklist',
        headline: 'Cinco decisões antes da obra.',
        items: [
          'Definir escopo real: reforma leve, ampla ou construção do zero.',
          'Estimar teto de orçamento com margem de 20% pra imprevisto.',
          'Alinhar prazo ao calendário de vida — mudança, escola, viagem.',
          'Reunir toda referência estética num moodboard único.',
          'Escolher quem conduz. Uma só pessoa, do briefing à chave.',
        ],
      },
      {
        layout: 'timeline',
        theme: 'dark',
        eyebrow: 'A ordem importa',
        headline: 'Quando cada uma precisa estar fechada.',
        steps: [
          { marco: '8 semanas antes', headline: 'Escopo e orçamento.', body: 'Sem teto definido, nenhuma outra decisão tem âncora.' },
          { marco: '4 semanas antes', headline: 'Projeto executivo.', body: 'É o documento que tira a decisão do canteiro.' },
          { marco: '2 semanas antes', headline: 'Curadoria e fornecedor.', body: 'Material com prazo de entrega já contratado.' },
          { marco: 'Dia zero', headline: 'Obra começa.', body: 'Sem pendência aberta. Toda escolha já foi feita.' },
        ],
      },
      { layout: 'cta', theme: 'accent', headline: 'Comece pelo papel. Termine com a chave.', body: 'Planejar não atrasa a obra. Planejar é a obra.' },
    ],
    legenda: closingLegenda(
      'Cinco coisas que quase sempre são resolvidas depois — e deveriam ser antes.',
      'Boa parte dos ajustes caros de obra não vem de erro técnico. Vem de decisão empurrada. Cada item dessa lista, resolvido antes, tira meses de estresse do meio do caminho.\n\nArraste pro lado. Se quiser, salva pra revisar antes da próxima obra.',
      'Consultoria pré-obra e projeto executivo · Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'reformaaltopadrão', 'projetoexecutivo', 'obranainhora', 'reformacompleta', 'arquiteturacontemporanea', 'consultoriaarquitetonica'],
  },
};

// ============================================================
// PROVOCAÇÃO
// ============================================================

const provDorVirada: CarouselTemplate = {
  id: 'prov-dor-virada',
  tipo: 'provocacao',
  label: 'Dor + virada',
  keywords: ['gerente', 'obra', 'dor', 'problema', 'sozinho', 'stress', 'estresse', 'cansado', 'exaustao', 'exaustão'],
  carousel: {
    titulo: 'A reforma que não vira dor de cabeça',
    slides: [
      { layout: 'capa', theme: 'dark', eyebrow: 'Arquitetura · Alto padrão', headline: 'A reforma que não vira dor de cabeça.', photo: '/foto-projeto.png' },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'A dor', headline: 'Você contrata alguém — e vira gerente de obra sem querer.', body: 'Cotação atrasada, fornecedor que some, decisão de última hora no grupo do WhatsApp. A obra vira uma segunda jornada — e ninguém te avisou disso.' },
      { layout: 'numeral', theme: 'cream', numeral: '3', eyebrow: 'Estatística invisível', headline: 'meses viraram oito.', body: 'Prazo é o primeiro a escapar quando não há quem conduza a obra por dentro.' },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'A virada', headline: 'Comigo, cada etapa tem responsável. E o responsável não é você.', body: 'Cronograma real, fornecedor de confiança, decisão informada. Você acompanha — não conduz.' },
      { layout: 'conteudo', theme: 'cream', eyebrow: 'O método', headline: 'Curadoria estética + condução técnica.', body: 'Um projeto coerente do primeiro rascunho ao dia da mudança. Sem improviso, sem retrabalho.', photo: '/foto-projeto-2.png', photoMode: 'bloco' },
      { layout: 'cta', theme: 'accent', headline: 'Arquitetura sem improviso.', body: 'Se faz sentido pra sua próxima obra, o direct tá aberto.' },
    ],
    legenda: closingLegenda(
      'Você contratou alguém — e virou gerente de obra sem querer?',
      'Cotação atrasada, fornecedor sumido, decisão no grupo do WhatsApp às 22h. A obra que era pra ser um sonho vira uma segunda jornada. E ninguém te avisou disso quando começou.\n\nArraste pro lado — te mostro como não repetir esse ciclo.',
      'Projeto, gerenciamento e acompanhamento de obra em Macaé/RJ.\nUm único ponto de contato, do primeiro rascunho ao dia da mudança.'
    ),
    hashtags: [...HASH_BASE, 'gerenciamentodeobra', 'reformaaltopadrão', 'arquiteturadealtopadrao', 'projetosarquitetonicos', 'obranohorario', 'arquitetacom'],
  },
};

const provEstatistica: CarouselTemplate = {
  id: 'prov-estatistica',
  tipo: 'provocacao',
  label: 'Custo invisível · stat + tabela',
  keywords: ['orçamento', 'orcamento', 'custo', 'preço', 'preco', 'prazo', 'tempo', 'atraso', 'retrabalho', 'estoura'],
  carousel: {
    titulo: 'O custo invisível de uma obra sem projeto',
    slides: [
      { layout: 'capa', theme: 'dark', eyebrow: 'A conta que não aparece', headline: 'O que a obra sem projeto realmente custa.', body: 'Não está no orçamento. Mas chega, sempre.' },
      {
        layout: 'stat',
        theme: 'cream',
        eyebrow: 'Retrabalho médio',
        stat: { value: '32%', label: 'do orçamento inicial' },
        headline: 'A conta que nunca entra no primeiro orçamento.',
        body: 'Vem em pequenos "só mais isso": rebaixar teto, mudar ponto de tomada, refazer marcenaria. Um a um, viram um mês inteiro de obra.',
      },
      {
        layout: 'tabela',
        theme: 'dark',
        eyebrow: 'Onde o dinheiro vaza',
        headline: 'O mesmo item, dois momentos.',
        columnA: 'No papel',
        columnB: 'Na obra',
        rows: [
          { label: 'Ponto elétrico', a: 'Redesenhar a planta', b: 'Quebrar parede pronta' },
          { label: 'Marcenaria', a: 'Ajustar a medida', b: 'Refazer o módulo' },
          { label: 'Layout', a: 'Mover no desenho', b: 'Mover a alvenaria' },
          { label: 'Acabamento', a: 'Trocar a especificação', b: 'Comprar duas vezes' },
        ],
      },
      { layout: 'conteudo', theme: 'cream', eyebrow: 'A lógica', headline: 'Toda decisão sem projeto vira aposta.', body: 'E aposta cobra retorno. Cada escolha feita no canteiro, sem plano executivo, tem chance real de virar refação.' },
      {
        layout: 'citacao',
        theme: 'dark',
        eyebrow: 'A leitura',
        quote: 'Projeto não é custo. É seguro de decisão.',
        headline: 'Projeto não é custo. É seguro de decisão.',
        attribution: 'Ale Aguiar',
      },
      { layout: 'cta', theme: 'accent', headline: 'Decisão embasada. Obra sem susto.', body: 'Você paga o desenho uma vez — e não paga a escolha três.' },
    ],
    legenda: closingLegenda(
      'O custo que ninguém mostra no primeiro orçamento.',
      'Retrabalho é o vilão mais caro de uma obra — e o mais silencioso. Nunca entra no orçamento inicial, mas volta na forma de "só mais isso" até virar o segundo terço do que você planejou gastar.\n\nArraste pro lado. É desconfortável ver os números, mas é o que separa uma obra bem planejada de uma obra feita duas vezes.',
      'Projeto executivo e gerenciamento de obra em Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'orcamentodeobra', 'gerenciamentodeobra', 'projetoexecutivo', 'reformaaltopadrão', 'obrasemsusto', 'arquiteturadealtopadrao'],
  },
};

const provEngano: CarouselTemplate = {
  id: 'prov-engano',
  tipo: 'provocacao',
  label: 'Engano · citação + ordem',
  keywords: ['errado', 'engano', 'mito', 'pensa', 'acha', 'muita gente', 'quase todo', 'confunde', 'confusao'],
  carousel: {
    titulo: 'O engano que quase todo mundo comete numa reforma',
    slides: [
      { layout: 'capa', theme: 'dark', eyebrow: 'O que quase todo mundo pula', headline: 'A ordem errada custa mais que o material errado.' },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'O engano', headline: 'Escolher acabamento antes de resolver o espaço.', body: 'Você viu um piso lindo, um azulejo apaixonante, uma cor no Pinterest. Já decidiu. Só que ninguém desenhou o ambiente ainda.' },
      {
        layout: 'citacao',
        theme: 'cream',
        eyebrow: 'A regra',
        quote: 'Colar amostra antes da planta é escolher moldura antes da pintura.',
        headline: 'Colar amostra antes da planta é escolher moldura antes da pintura.',
        attribution: 'Ale Aguiar',
      },
      {
        layout: 'placar',
        theme: 'dark',
        eyebrow: 'O custo escondido',
        headline: 'Material fora de ordem sempre volta como restrição.',
        columnA: 'Fora de ordem',
        columnB: 'Na ordem certa',
        scores: [
          { label: 'Metragem', a: 'Não bate — sobra emenda', b: 'Modulação fecha limpa', melhor: 'b' },
          { label: 'Iluminação', a: 'Tom conflita com a luz', b: 'Luz definida antes do tom', melhor: 'b' },
          { label: 'Orçamento', a: 'O preferido é o 1º corte', b: 'O preferido cabe no plano', melhor: 'b' },
        ],
      },
      {
        layout: 'timeline',
        theme: 'cream',
        eyebrow: 'A ordem certa',
        headline: 'Quatro decisões em sequência.',
        steps: [
          { marco: 'Primeiro', headline: 'Programa.', body: 'Como você usa cada ambiente, de verdade.' },
          { marco: 'Depois', headline: 'Volumes.', body: 'Circulação, altura, respiro.' },
          { marco: 'Então', headline: 'Iluminação.', body: 'Natural primeiro. Artificial depois.' },
          { marco: 'Por último', headline: 'Acabamento.', body: 'Agora sim — e cabendo em tudo acima.' },
        ],
      },
      { layout: 'cta', theme: 'accent', headline: 'Espaço primeiro. Amostra depois.', body: 'A ordem é o que faz o material perfeito sobreviver à obra.' },
    ],
    legenda: closingLegenda(
      'O engano mais caro de uma reforma raramente é uma escolha ruim de material.',
      'É a ordem em que a decisão é tomada. Quando o acabamento entra antes da planta, a estética acaba refém do que sobrou de espaço — e o material perfeito vira o primeiro corte de orçamento.\n\nArraste pro lado. É uma leitura curta, mas muda o jeito de começar qualquer obra.',
      'Curadoria estética e projeto arquitetônico em Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'designdeinteriores', 'curadoriademateriais', 'reformaaltopadrão', 'arquiteturadealtopadrao', 'arquiteturacontemporanea', 'reformacompleta'],
  },
};

// ============================================================
// PORTFÓLIO
// ============================================================

const portAntesDepois: CarouselTemplate = {
  id: 'port-antes-depois',
  tipo: 'portfolio',
  label: 'Antes × depois · dividido',
  keywords: ['antes', 'depois', 'transformação', 'transformacao', 'sala', 'cozinha', 'quarto', 'banheiro', 'projeto entregue', 'ambiente'],
  carousel: {
    titulo: 'Um ambiente entregue em Macaé',
    slides: [
      { layout: 'capa', theme: 'cream', eyebrow: 'Projeto entregue · Macaé', headline: 'Do improviso à coerência.', body: 'Alguns projetos não pedem transformação. Pedem alinhamento.' },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'O ponto de partida', headline: 'Um ambiente subutilizado — e sem coerência estética.', body: 'Pé-direito alto, muita luz natural, mas mobília que não conversava com o volume. O espaço parecia maior do que se sentia ao entrar.' },
      {
        layout: 'dividido',
        theme: 'cream',
        eyebrow: 'Antes × depois',
        headline: 'A mesma sala, dois olhares.',
        columns: [
          { eyebrow: 'Antes', headline: 'Layout improvisado.', body: 'Sofá centralizado, TV mal posicionada, luz natural desperdiçada nos cantos.' },
          { eyebrow: 'Depois', headline: 'Layout planejado.', body: 'Duas frentes de convívio, luz natural como protagonista, mobília em curadoria única.' },
        ],
      },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'A decisão central', headline: 'Assumir a horizontal antes de tocar na vertical.', body: 'Realinhar layout, simplificar circulação, tirar tudo que competia com a luz da janela. Só depois entrou paleta e materialidade.', photo: '/foto-projeto-2.png', photoMode: 'bloco' },
      {
        layout: 'lista',
        theme: 'cream',
        eyebrow: 'A curadoria',
        headline: 'Três materiais. Nenhum decorativo.',
        items: [
          'Madeira clara nos armários — leveza e continuidade visual.',
          'Linho natural nos estofados — textura sem peso.',
          'Um único ponto metálico na iluminação — pausa e contraste.',
        ],
      },
      { layout: 'cta', theme: 'accent', headline: 'Arquitetura que traduz a história do lugar.', body: 'O melhor projeto é o que ninguém percebe ter existido.' },
    ],
    legenda: closingLegenda(
      'Alguns projetos não pedem transformação. Pedem alinhamento.',
      'Este ambiente já tinha luz, altura, generosidade — faltava um layout que respeitasse tudo isso. A intervenção foi silenciosa, e por isso funcionou. O melhor projeto é o que ninguém percebe ter existido — só sente o resultado.\n\nArraste pro lado. É um projeto que fala por si.',
      'Projeto e curadoria em Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'projetoentregue', 'antesedepois', 'reformaaltopadrão', 'arquiteturadealtopadrao', 'interioresdealtopadrao', 'arquiteturacontemporanea'],
  },
};

const portCuradoria: CarouselTemplate = {
  id: 'port-curadoria',
  tipo: 'portfolio',
  label: 'Curadoria · critérios',
  keywords: ['curadoria', 'material', 'materiais', 'marmore', 'mármore', 'madeira', 'metal', 'linho', 'escolha', 'detalhe'],
  carousel: {
    titulo: 'Curadoria de material · por que esse, e não o outro',
    slides: [
      { layout: 'capa', theme: 'cream', eyebrow: 'Curadoria · Detalhe', headline: 'Toda escolha de material é decisão em três eixos.' },
      { layout: 'conteudo', theme: 'dark', eyebrow: 'A pergunta', headline: 'Por que esse, e não o outro?', body: 'Curadoria de acabamento é decisão de estética, técnica e permanência ao mesmo tempo. Aqui, três critérios pesaram.', photo: '/foto-projeto-2.png', photoMode: 'bloco' },
      {
        layout: 'lista',
        theme: 'cream',
        eyebrow: 'Critérios',
        headline: 'Três perguntas antes de decidir.',
        items: [
          'Como envelhece? Escolho pela cara que terá em cinco anos, não no primeiro dia.',
          'O que exige da casa? Manutenção, umidade, luz — coerência com a rotina do cliente.',
          'Como conversa com o resto? Nenhum material funciona sozinho. Escolha em conjunto, sempre.',
        ],
      },
      {
        layout: 'placar',
        theme: 'dark',
        eyebrow: 'O teste dos cinco anos',
        headline: 'O que impressiona nem sempre permanece.',
        columnA: 'Escolha de vitrine',
        columnB: 'Escolha de projeto',
        scores: [
          { label: 'Primeiro dia', a: 'Impressiona', b: 'Discreta', melhor: 'a' },
          { label: 'Ano 5', a: 'Datada e marcada', b: 'Ganhou caráter', melhor: 'b' },
          { label: 'Manutenção', a: 'Refém do produto certo', b: 'Pano úmido resolve', melhor: 'b' },
        ],
      },
      {
        layout: 'stat',
        theme: 'cream',
        eyebrow: 'Paleta final',
        stat: { value: '3', label: 'materiais principais' },
        headline: 'Menos peças, mais decisão em cada uma.',
        body: 'Restringir a paleta obriga cada escolha a resolver mais. É o que separa curadoria de coleção.',
      },
      { layout: 'cta', theme: 'accent', headline: 'Cada detalhe é uma decisão.', body: 'Curadoria é desenhar o hoje pensando no espaço daqui a cinco anos.' },
    ],
    legenda: closingLegenda(
      'A melhor decisão de material é a que dura décadas — não a que impressiona no primeiro dia.',
      'Curadoria de acabamentos é, na verdade, um exercício de projeção: você imagina como o espaço estará em cinco anos, e desenha o hoje pra chegar lá. Os três critérios que uso pra decidir, aqui abertos.\n\nArraste pro lado.',
      'Curadoria estética e projeto executivo em Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'curadoriademateriais', 'designdeinteriores', 'interioresdealtopadrao', 'materiaisnaturais', 'projetoexecutivo', 'arquiteturacontemporanea'],
  },
};

const portBastidor: CarouselTemplate = {
  id: 'port-bastidor',
  tipo: 'portfolio',
  label: 'Bastidor · timeline',
  keywords: ['bastidor', 'processo', 'como nasce', 'canteiro', 'execução', 'execucao', 'planta', 'rascunho', 'projeto nasce'],
  carousel: {
    titulo: 'Bastidor · o que existe antes do render final',
    slides: [
      { layout: 'capa', theme: 'dark', eyebrow: 'Bastidor · Projeto', headline: 'O que existe antes do render final.', photo: '/foto-projeto.png' },
      { layout: 'conteudo', theme: 'cream', eyebrow: 'A conversa inicial', headline: 'Antes de qualquer traço, uma escuta.', body: 'Como você usa o espaço hoje? O que não funciona? Onde o dia começa e onde ele termina? A obra depende dessas respostas.' },
      {
        layout: 'timeline',
        theme: 'dark',
        eyebrow: 'As 4 camadas',
        headline: 'O que ninguém vê no ambiente pronto.',
        steps: [
          { marco: 'Camada 01', headline: 'O rascunho à mão.', body: 'Onde programa vira volume.' },
          { marco: 'Camada 02', headline: 'A modelagem 3D.', body: 'Validação antes de virar arquivo executivo.' },
          { marco: 'Camada 03', headline: 'A visita técnica.', body: 'Semanal. Cada decisão importante passa por mim.' },
          { marco: 'Camada 04', headline: 'O ajuste embasado.', body: 'Mudança em obra, quando existe, é registrada.' },
        ],
      },
      { layout: 'conteudo', theme: 'cream', eyebrow: 'A validação', headline: 'Nada segue pra obra sem confirmação escrita.', body: 'Modelo 3D, moodboard, especificação. Cada especificação vira ata, cada decisão vira registro.' },
      {
        layout: 'citacao',
        theme: 'dark',
        eyebrow: 'Princípio',
        quote: 'A execução respeita o projeto — e o projeto respeita a obra.',
        headline: 'A execução respeita o projeto — e o projeto respeita a obra.',
        attribution: 'Ale Aguiar',
      },
      { layout: 'cta', theme: 'accent', headline: 'Do primeiro traço à chave.', body: 'Nenhum atalho. Nenhuma etapa comprimida.' },
    ],
    legenda: closingLegenda(
      'A parte visível de um projeto é o resultado de dezenas de decisões que ninguém vê.',
      'Aqui um recorte do processo por trás. Nenhum atalho, nenhuma etapa comprimida. É o método que sustenta a estética — e o que separa uma foto bonita de um projeto que funciona depois que a mudança acaba.\n\nArraste pro lado.',
      'Projeto, curadoria e obra em Macaé/RJ.'
    ),
    hashtags: [...HASH_BASE, 'bastidoresarquitetura', 'processocriativo', 'canteirodeobras', 'projetoexecutivo', 'arquiteturacontemporanea', 'reformaaltopadrão'],
  },
};

export const TEMPLATES: CarouselTemplate[] = [
  educJornada,
  educComparacao,
  educSinais,
  educChecklist,
  provDorVirada,
  provEstatistica,
  provEngano,
  portAntesDepois,
  portCuradoria,
  portBastidor,
];
