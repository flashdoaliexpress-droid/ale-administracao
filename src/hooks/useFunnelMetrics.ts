import { useMemo } from 'react';
import type { Lead, Interaction, ColumnId, LeadOrigin } from '../types/crm';
import { ORIGIN_LABEL, COLUMNS } from '../types/crm';
import { daysBetween } from '../lib/format';

// ============================================================
// Períodos
// ============================================================
export type Period = 'hoje' | '7d' | '30d' | 'tudo';

export function periodStart(period: Period): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  if (period === 'hoje') return d;
  if (period === '7d') { d.setDate(d.getDate() - 7); return d; }
  if (period === '30d') { d.setDate(d.getDate() - 30); return d; }
  return new Date(0);
}

export function inPeriod(iso: string | undefined, period: Period): boolean {
  if (!iso) return period === 'tudo';
  if (period === 'tudo') return true;
  return new Date(iso).getTime() >= periodStart(period).getTime();
}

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
  avgDaysInColumn: number;
}

export interface OriginMetric {
  origin: LeadOrigin;
  label: string;
  count: number;
  share: number; // 0..1
}

export interface FunnelMetrics {
  period: Period;
  totalLeads: number;
  novosNoPeriodo: number;
  totalAtivos: number;
  fechados: number;
  perdidos: number;
  taxaFechamento: number;
  stages: FunnelStageMetric[];
  conversaoEntreEstagios: number[];
  ticketFechadoMedio: number;

  // Novos KPIs estilo EVVO
  metaLeadsPeriodo: number;
  metaProgresso: number; // 0..1
  callsAgendadas: number;
  callsHoje: number;
  callsRealizadas: number;
  callsAtrasadas: number;
  noShow: number;
  conversasHoje: number;
  followUpsPendentes: number;
  taxaAtividade: number; // 0..1
  naoLidos: number;
  origins: OriginMetric[];
}

interface Opts {
  period?: Period;
  metaLeadsPeriodo?: number;
}

export function useFunnelMetrics(
  leads: Lead[],
  interactions: Interaction[] = [],
  opts: Opts = {}
): FunnelMetrics {
  const period: Period = opts.period ?? 'tudo';
  const meta = opts.metaLeadsPeriodo ?? metaDefault(period);

  return useMemo(() => {
    const now = Date.now();
    const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
    const startOfToday = startOfDay.getTime();
    const endOfToday = startOfToday + 24 * 60 * 60 * 1000;

    const leadsNoPeriodo = leads.filter((l) => inPeriod(l.createdAt, period));
    const totalLeads = leads.length;
    const novosNoPeriodo = leadsNoPeriodo.length;
    const fechados = leadsNoPeriodo.filter((l) => l.column === 'fechado').length;
    const perdidos = leadsNoPeriodo.filter((l) => l.column === 'perdido').length;
    const totalAtivos = leads.filter((l) => l.column !== 'fechado' && l.column !== 'perdido').length;
    const taxaFechamento = fechados + perdidos === 0 ? 0 : fechados / (fechados + perdidos);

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

    // ============================================================
    // KPIs EVVO-style
    // ============================================================
    const metaProgresso = meta === 0 ? 0 : Math.min(1, novosNoPeriodo / meta);

    // Calls: interactions kind=reuniao
    const calls = interactions.filter((i) => i.kind === 'reuniao');
    const callsAgendadas = calls.filter((i) => {
      const t = new Date(i.at).getTime();
      return t > now && !i.realizada && !i.noShow;
    }).length;
    const callsHoje = calls.filter((i) => {
      const t = new Date(i.at).getTime();
      return t >= startOfToday && t < endOfToday;
    }).length;
    const callsRealizadas = calls.filter((i) => i.realizada === true && inPeriod(i.at, period)).length;
    const callsAtrasadas = calls.filter((i) => {
      const t = new Date(i.at).getTime();
      return t < now && !i.realizada && !i.noShow;
    }).length;
    const noShow = calls.filter((i) => i.noShow && inPeriod(i.at, period)).length;

    // Conversas hoje: interactions criadas hoje (mensagem, ligacao, nota, reuniao)
    const conversasHoje = interactions.filter((i) => {
      const t = new Date(i.at).getTime();
      return t >= startOfToday && t < endOfToday;
    }).length;

    // Follow-ups pendentes: leads ativos sem interação há >7 dias
    const followUpsPendentes = leads.filter((l) => {
      if (l.column === 'fechado' || l.column === 'perdido') return false;
      const lastInt = interactions
        .filter((i) => i.leadId === l.id)
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())[0];
      const lastTime = lastInt ? new Date(lastInt.at).getTime() : new Date(l.createdAt).getTime();
      const days = (now - lastTime) / (1000 * 60 * 60 * 24);
      return days > 7;
    }).length;

    // Taxa de atividade: % leads no período com ao menos 1 interação
    const leadsComInteracao = new Set(
      interactions
        .filter((i) => inPeriod(i.at, period))
        .map((i) => i.leadId)
    );
    const leadsAtivos = period === 'tudo'
      ? leads
      : leadsNoPeriodo;
    const taxaAtividade = leadsAtivos.length === 0
      ? 0
      : Array.from(leadsComInteracao).filter((id) => leadsAtivos.some((l) => l.id === id)).length / leadsAtivos.length;

    // Não lidos: soma leads.unread
    const naoLidos = leads.filter((l) => l.unread).length;

    // Origem: distribuição no período
    const originsMap = new Map<LeadOrigin, number>();
    for (const l of leadsNoPeriodo) {
      originsMap.set(l.origem, (originsMap.get(l.origem) ?? 0) + 1);
    }
    const totalOr = leadsNoPeriodo.length || 1;
    const origins: OriginMetric[] = Array.from(originsMap.entries())
      .map(([origin, count]) => ({
        origin,
        label: ORIGIN_LABEL[origin],
        count,
        share: count / totalOr,
      }))
      .sort((a, b) => b.count - a.count);

    return {
      period,
      totalLeads,
      novosNoPeriodo,
      totalAtivos,
      fechados,
      perdidos,
      taxaFechamento,
      stages,
      conversaoEntreEstagios,
      ticketFechadoMedio,
      metaLeadsPeriodo: meta,
      metaProgresso,
      callsAgendadas,
      callsHoje,
      callsRealizadas,
      callsAtrasadas,
      noShow,
      conversasHoje,
      followUpsPendentes,
      taxaAtividade,
      naoLidos,
      origins,
    };
  }, [leads, interactions, period, meta]);
}

function metaDefault(period: Period): number {
  if (period === 'hoje') return 3;
  if (period === '7d') return 20;
  if (period === '30d') return 60;
  return 100;
}
