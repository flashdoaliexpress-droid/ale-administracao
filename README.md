# ale-administracao

Painel administrativo do escritório da Alessandra Aguiar. Sibling de `../site/` e `../linktree/`. Reusa a paleta e tipografia do site (import direto de `../site/tailwind.config.js`) sobre um tema dark.

## Rodar

```bash
npm install
npm run dev
# http://localhost:5174
```

Build:

```bash
npm run build
npm run preview
```

## Estrutura

- `src/layout/` — sidebar fixa + AdminLayout com transição de rota.
- `src/pages/` — Home / Gerador / CRM / Dashboard.
- `src/components/{ui,home,gerador,crm,dashboard}/` — componentes por contexto.
- `src/data/` — seeds (CRM + dashboard), exemplos de carrossel, contexto de marca e template do prompt.
- `src/hooks/` — `useCRM`, `useFunnelMetrics`, `useLocalStorage`.
- `src/types/` — tipagem de CRM, carrossel e dashboard.
- `src/lib/` — storage, whatsapp, formatação.

## Ferramentas

**Gerador de carrossel** — Ale digita tema/tipo, painel monta prompt calibrado com marca+identidade+exemplos reais. Kauã roda no Claude Code do MazyOS, cola o JSON de volta, preview renderiza slides + legenda + hashtags. Botão "ver exemplo pronto" carrega um dos 2 carrosseis reais como fallback.

**CRM** — Kanban drag-and-drop (`@dnd-kit`) com 6 colunas do funil, persistência em `localStorage` (`ale-administracao:crm`). Cada card tem WhatsApp direto (mensagem pré-montada), timeline de interações, ticket estimado, tags. Métricas de funil no topo. Filtros por origem/tipo/tag. Botão "novo lead" e "restaurar exemplos" (seed inicial).

**Dashboard** — Mockada. KPIs (visitas, conversões, impressões Ads, custo por lead), gráfico de área 30 dias (tráfego × conversões), donut de origem dos leads, tabela de campanhas Google Ads, agenda de compromissos. Todos os dados vêm de `src/data/seed-dashboard.ts`.

## Identidade

- Paleta accent `#F8A71A` (dourado da Ale) sobre fundo `#0E1116` / `#161A20`.
- Playfair Display (títulos) + Manrope (corpo).
- Cantos vivos (`radius: 0` / `sm: 2px`) no painel geral; `rounded-card` (16px) só nos cards da dashboard, seguindo a referência Leadex.
- Logo branca em `public/logo-branco.png`.

## Notas

- `tailwind.config.js` importa `../site/tailwind.config.js` — se o site for movido, o import quebra (comentário `// SYNC` marca essa dependência).
- Sem autenticação — se hospedar publicamente, adicionar Basic Auth via Vercel/Netlify.
- `src/data/brand-context.ts` é a única fonte de contexto do gerador — atualize aqui quando o tom da marca evoluir.
