import type { TrafficPoint, LeadSourceSlice, Campaign, UpcomingEvent } from '../types/dashboard';

export const KPI_SEED = {
  visitas: { value: 3247, delta: 18, hint: 'sessões · últimos 30 dias' },
  conversoes: { value: 42, delta: 12, hint: 'contatos vindos do site' },
  impressoes: { value: 128400, delta: 24, hint: 'impressões · Google Ads' },
  cpl: { value: 47, delta: -8, hint: 'custo por lead qualificado', prefix: 'R$ ' },
};

// 30 pontos — últimos 30 dias
function makeTraffic(): TrafficPoint[] {
  const points: TrafficPoint[] = [];
  const today = new Date();
  const base = [
    68, 72, 65, 71, 79, 84, 78, 82, 89, 91, 87, 95, 102, 98, 105, 110, 118,
    115, 124, 128, 122, 135, 140, 132, 145, 152, 148, 158, 165, 172,
  ];
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - (29 - i));
    const label = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    const visits = base[i] + Math.round((Math.sin(i / 3) + 1) * 6);
    const conversions = Math.max(0, Math.round(visits / 22 + (Math.cos(i / 4) + 1)));
    points.push({ date: label, visits, conversions });
  }
  return points;
}

export const TRAFFIC_SEED: TrafficPoint[] = makeTraffic();

export const LEAD_SOURCES_SEED: LeadSourceSlice[] = [
  { name: 'Instagram', value: 38, color: '#F8A71A' },
  { name: 'Google Meu Negócio', value: 26, color: '#fcab1f' },
  { name: 'Indicação', value: 18, color: '#835500' },
  { name: 'Site', value: 12, color: '#5c5f61' },
  { name: 'Google Ads', value: 6, color: '#2A303A' },
];

export const CAMPAIGNS_SEED: Campaign[] = [
  { id: 'c-01', nome: 'Arquiteta Macaé — Search', clicks: 842, ctr: 4.8, cost: 1450, status: 'ativa' },
  { id: 'c-02', nome: 'Reforma alto padrão — Search', clicks: 521, ctr: 3.2, cost: 980, status: 'ativa' },
  { id: 'c-03', nome: 'Gerenciamento de obra — Search', clicks: 318, ctr: 5.1, cost: 640, status: 'ativa' },
  { id: 'c-04', nome: 'Remarketing residencial', clicks: 187, ctr: 2.4, cost: 210, status: 'revisão' },
  { id: 'c-05', nome: 'Consultoria imóvel — Search', clicks: 94, ctr: 1.8, cost: 145, status: 'pausada' },
];

export const EVENTS_SEED: UpcomingEvent[] = [
  { id: 'e-01', title: 'Reunião · Marina Zanetti (comercial)', when: 'Qui, 10 Jul · 14h', kind: 'reuniao' },
  { id: 'e-02', title: 'Visita técnica · André Prado (residencial)', when: 'Sex, 11 Jul · 09h', kind: 'obra' },
  { id: 'e-03', title: 'Entrega das chaves · Beatriz Almeida', when: 'Seg, 14 Jul · 16h', kind: 'entrega' },
  { id: 'e-04', title: 'Call de proposta · Luciana Barros', when: 'Ter, 15 Jul · 11h', kind: 'call' },
];
