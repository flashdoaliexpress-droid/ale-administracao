export interface TrafficPoint {
  date: string; // MM/DD
  visits: number;
  conversions: number;
}

export interface LeadSourceSlice {
  name: string;
  value: number;
  color: string;
}

export interface Campaign {
  id: string;
  nome: string;
  clicks: number;
  ctr: number; // %
  cost: number; // BRL
  status: 'ativa' | 'pausada' | 'revisão';
}

export interface UpcomingEvent {
  id: string;
  title: string;
  when: string; // "Qui, 10 Jul · 14h"
  kind: 'reuniao' | 'obra' | 'entrega' | 'call';
}
