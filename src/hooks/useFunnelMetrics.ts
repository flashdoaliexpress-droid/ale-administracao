import { useMemo } from 'react';
import type { Lead, ColumnId } from '../types/crm';
import { COLUMNS, daysBetween } from './_shared';

// Ordem funil (perdido é lateral, entra só na taxa geral)
const FUNNEL_ORDER: ColumnId[] = [
  'novo-lead',
  'contato-feito',
  'reuniao-marcada',
  'proposta-enviada',
  'fechado',
];

export interface FunnelStageMetric {
  column: ColumnId;
  label: string;
  count: number;
  avgDaysInColumn: number; // média de dias parados nessa coluna
}

export interface FunnelMetrics {
  totalLeads: number;
  totalAtivos: number;
  fechados: number;
  perdidos: number;
  taxaFechamento: number; // 0..1
  stages: FunnelStageMetric[];
  conversaoEntreEstagios: number[]; // % de X → X+1
  ticketFechadoMedio: number;
}

export function useFunnelMetrics(leads: Lead[]): FunnelMetrics {
  return useMemo(() => {
    const totalLeads = leads.length;
    const fechados = leads.filter((l) => l.column === 'fechado').length;
    const perdidos = leads.filter((l) => l.column === 'perdido').length;
    const totalAtivos = totalLeads - fechados - perdidos;
    const taxaFechamento = totalLeads === 0 ? 0 : fechados / (fechados + perdidos || 1);

    const stages: FunnelStageMetric[] = FUNNEL_ORDER.map((col) => {
      const inCol = leads.filter((l) => l.column === col);
      const avg =
        inCol.length === 0
          ? 0
          : inCol.reduce((s, l) => s + Math.max(0, daysBetween(l.movedAt)), 0) / inCol.length;
      return {
        column: col,
        label: COLUMNS.find((c) => c.id === col)?.label ?? col,
        count: inCol.length,
        avgDaysInColumn: Math.round(avg),
      };
    });

    // Conversão entre estágios: cumulativo (quem passou pelo estágio X é quem está em X ou depois no funil).
    const cumulative = FUNNEL_ORDER.map((_, idx) => {
      let total = 0;
      for (let i = idx; i < FUNNEL_ORDER.length; i++) {
        total += leads.filter((l) => l.column === FUNNEL_ORDER[i]).length;
      }
      return total;
    });

    const conversaoEntreEstagios: number[] = [];
    for (let i = 0; i < cumulative.length - 1; i++) {
      conversaoEntreEstagios.push(
        cumulative[i] === 0 ? 0 : cumulative[i + 1] / cumulative[i]
      );
    }

    const fechadosArr = leads.filter((l) => l.column === 'fechado' && l.ticketEstimado);
    const ticketFechadoMedio =
      fechadosArr.length === 0
        ? 0
        : fechadosArr.reduce((s, l) => s + (l.ticketEstimado ?? 0), 0) / fechadosArr.length;

    return {
      totalLeads,
      totalAtivos,
      fechados,
      perdidos,
      taxaFechamento,
      stages,
      conversaoEntreEstagios,
      ticketFechadoMedio,
    };
  }, [leads]);
}
