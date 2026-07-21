import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { CRM_SEED } from '../data/seed-crm';
import { supabase, supabaseConfigured } from '../lib/supabase';
import type {
  CRMState, Lead, Interaction, ColumnId, InteractionKind, LeadOrigin, ProjectType,
} from '../types/crm';

const uid = () => Math.random().toString(36).slice(2, 10);

// ============================================================
// Mapeadores DB ↔ App
// ============================================================
interface LeadRow {
  id: string;
  nome: string;
  telefone: string | null;
  email: string | null;
  origem: string;
  tipo_projeto: string | null;
  ticket_estimado: number | null;
  tags: string[];
  column_id: string;
  order_idx: number;
  next_step_at: string | null;
  next_step_note: string | null;
  unread: boolean;
  notas: string | null;
  created_at: string;
  moved_at: string;
}
interface InteractionRow {
  id: string;
  lead_id: string;
  kind: string;
  note: string | null;
  at: string;
  realizada: boolean | null;
  no_show: boolean;
}

function rowToLead(r: LeadRow): Lead {
  return {
    id: r.id,
    nome: r.nome,
    telefone: r.telefone ?? '',
    email: r.email ?? undefined,
    origem: (r.origem as LeadOrigin) ?? 'indicacao',
    tipoProjeto: (r.tipo_projeto as ProjectType) ?? 'comercial',
    ticketEstimado: r.ticket_estimado ?? undefined,
    tags: r.tags ?? [],
    column: r.column_id as ColumnId,
    order: r.order_idx,
    createdAt: r.created_at,
    movedAt: r.moved_at,
    nextStepAt: r.next_step_at ?? undefined,
    nextStepNote: r.next_step_note ?? undefined,
    unread: r.unread,
    notas: r.notas ?? undefined,
  };
}
function leadToRow(l: Partial<Lead>): Partial<LeadRow> {
  const r: Partial<LeadRow> = {};
  if (l.nome !== undefined) r.nome = l.nome;
  if (l.telefone !== undefined) r.telefone = l.telefone;
  if (l.email !== undefined) r.email = l.email ?? null;
  if (l.origem !== undefined) r.origem = l.origem;
  if (l.tipoProjeto !== undefined) r.tipo_projeto = l.tipoProjeto;
  if (l.ticketEstimado !== undefined) r.ticket_estimado = l.ticketEstimado ?? null;
  if (l.tags !== undefined) r.tags = l.tags;
  if (l.column !== undefined) r.column_id = l.column;
  if (l.order !== undefined) r.order_idx = l.order;
  if (l.nextStepAt !== undefined) r.next_step_at = l.nextStepAt ?? null;
  if (l.nextStepNote !== undefined) r.next_step_note = l.nextStepNote ?? null;
  if (l.unread !== undefined) r.unread = l.unread;
  if (l.notas !== undefined) r.notas = l.notas ?? null;
  if (l.movedAt !== undefined) r.moved_at = l.movedAt;
  return r;
}
function rowToInteraction(r: InteractionRow): Interaction {
  return {
    id: r.id,
    leadId: r.lead_id,
    kind: r.kind as InteractionKind,
    note: r.note ?? '',
    at: r.at,
    realizada: r.realizada ?? undefined,
    noShow: r.no_show,
  };
}

// ============================================================
// Hook
// ============================================================

export function useCRM() {
  const [localState, setLocalState] = useLocalStorage<CRMState>('crm', CRM_SEED);
  const [remoteLeads, setRemoteLeads] = useState<Lead[]>([]);
  const [remoteInteractions, setRemoteInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(supabaseConfigured);

  // Carrega inicial + realtime
  useEffect(() => {
    if (!supabaseConfigured) return;
    let mounted = true;
    (async () => {
      const [leadsRes, intsRes] = await Promise.all([
        supabase.from('leads').select('*').order('order_idx', { ascending: true }),
        supabase.from('interactions').select('*').order('at', { ascending: false }),
      ]);
      if (!mounted) return;
      let loadedLeads = (leadsRes.data ?? []).map((r: any) => rowToLead(r as LeadRow));
      let loadedInts = (intsRes.data ?? []).map((r: any) => rowToInteraction(r as InteractionRow));

      // Auto-seed: primeira vez que rodar sem leads, popula com CRM_SEED
      if (loadedLeads.length === 0) {
        const seeded = await seedRemote();
        if (seeded && mounted) {
          loadedLeads = seeded.leads;
          loadedInts = seeded.interactions;
        }
      }

      setRemoteLeads(loadedLeads);
      setRemoteInteractions(loadedInts);
      setLoading(false);
    })();
    const channel = supabase
      .channel('crm-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'leads' }, async () => {
        const { data } = await supabase.from('leads').select('*').order('order_idx', { ascending: true });
        setRemoteLeads((data ?? []).map((r: any) => rowToLead(r as LeadRow)));
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'interactions' }, async () => {
        const { data } = await supabase.from('interactions').select('*').order('at', { ascending: false });
        setRemoteInteractions((data ?? []).map((r: any) => rowToInteraction(r as InteractionRow)));
      })
      .subscribe();
    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const leads = supabaseConfigured ? remoteLeads : localState.leads;
  const interactions = supabaseConfigured ? remoteInteractions : localState.interactions;

  const createLead = useCallback(
    async (data: Omit<Lead, 'id' | 'order' | 'createdAt' | 'movedAt' | 'column'> & { column?: ColumnId }) => {
      const column: ColumnId = data.column ?? 'novo-lead';
      const now = new Date().toISOString();
      const nextOrder = leads.filter((l) => l.column === column).length;
      if (supabaseConfigured) {
        const { data: inserted, error } = await supabase
          .from('leads')
          .insert(leadToRow({ ...data, column, order: nextOrder }))
          .select()
          .single();
        if (error) console.error('[crm] createLead', error);
        if (inserted) setRemoteLeads((prev) => [rowToLead(inserted as LeadRow), ...prev]);
      } else {
        setLocalState((prev) => ({
          ...prev,
          leads: [
            {
              ...data,
              column, order: nextOrder,
              id: uid(),
              createdAt: now, movedAt: now,
            },
            ...prev.leads,
          ],
        }));
      }
    },
    [leads, setLocalState]
  );

  const updateLead = useCallback(
    async (id: string, patch: Partial<Lead>) => {
      if (supabaseConfigured) {
        setRemoteLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
        const { error } = await supabase.from('leads').update(leadToRow(patch)).eq('id', id);
        if (error) console.error('[crm] updateLead', error);
      } else {
        setLocalState((prev) => ({
          ...prev,
          leads: prev.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
        }));
      }
    },
    [setLocalState]
  );

  const deleteLead = useCallback(
    async (id: string) => {
      if (supabaseConfigured) {
        setRemoteLeads((prev) => prev.filter((l) => l.id !== id));
        setRemoteInteractions((prev) => prev.filter((i) => i.leadId !== id));
        const { error } = await supabase.from('leads').delete().eq('id', id);
        if (error) console.error('[crm] deleteLead', error);
      } else {
        setLocalState((prev) => ({
          ...prev,
          leads: prev.leads.filter((l) => l.id !== id),
          interactions: prev.interactions.filter((i) => i.leadId !== id),
        }));
      }
    },
    [setLocalState]
  );

  const moveLead = useCallback(
    async (id: string, toColumn: ColumnId, toIndex?: number) => {
      const lead = leads.find((l) => l.id === id);
      if (!lead) return;
      const now = new Date().toISOString();
      const isSameColumn = lead.column === toColumn;
      const destColumnLeads = leads
        .filter((l) => l.column === toColumn && l.id !== id)
        .sort((a, b) => a.order - b.order);
      const insertAt = toIndex ?? destColumnLeads.length;

      // Otimista: recalcula localmente
      const updatedLead: Lead = {
        ...lead,
        column: toColumn,
        order: insertAt,
        movedAt: isSameColumn ? lead.movedAt : now,
      };
      const remaining = leads
        .filter((l) => l.id !== id)
        .map((l) => (l.column === lead.column ? { ...l, order: reorderIndex(l, lead) } : l));
      const withInserted = [...destColumnLeads];
      withInserted.splice(insertAt, 0, updatedLead);
      const reindexedDest = withInserted.map((l, i) => ({ ...l, order: i }));
      const finalLeads = [
        ...remaining.filter((l) => l.column !== toColumn),
        ...reindexedDest,
      ];

      if (supabaseConfigured) {
        setRemoteLeads(finalLeads);
        // Persiste todas as mudanças (order + column do movido, order dos demais afetados)
        const affectedIds = new Set<string>([id]);
        for (const l of reindexedDest) affectedIds.add(l.id);
        for (const l of remaining) if (l.column === lead.column) affectedIds.add(l.id);
        const updates = finalLeads
          .filter((l) => affectedIds.has(l.id))
          .map((l) => ({
            id: l.id,
            column_id: l.column,
            order_idx: l.order,
            moved_at: l.movedAt,
          }));
        for (const u of updates) {
          await supabase.from('leads').update(u).eq('id', u.id);
        }
      } else {
        setLocalState((prev) => ({ ...prev, leads: finalLeads }));
      }
    },
    [leads, setLocalState]
  );

  const addInteraction = useCallback(
    async (leadId: string, kind: InteractionKind, note: string, at?: string) => {
      const now = at ?? new Date().toISOString();
      if (supabaseConfigured) {
        const { data: inserted, error } = await supabase
          .from('interactions')
          .insert({ lead_id: leadId, kind, note, at: now })
          .select()
          .single();
        if (error) console.error('[crm] addInteraction', error);
        if (inserted) setRemoteInteractions((prev) => [rowToInteraction(inserted as InteractionRow), ...prev]);
      } else {
        setLocalState((prev) => ({
          ...prev,
          interactions: [
            { id: uid(), leadId, kind, note, at: now },
            ...prev.interactions,
          ],
        }));
      }
    },
    [setLocalState]
  );

  const updateInteraction = useCallback(
    async (id: string, patch: Partial<Interaction>) => {
      if (supabaseConfigured) {
        setRemoteInteractions((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
        const row: any = {};
        if (patch.kind !== undefined) row.kind = patch.kind;
        if (patch.note !== undefined) row.note = patch.note;
        if (patch.at !== undefined) row.at = patch.at;
        if (patch.realizada !== undefined) row.realizada = patch.realizada;
        if (patch.noShow !== undefined) row.no_show = patch.noShow;
        const { error } = await supabase.from('interactions').update(row).eq('id', id);
        if (error) console.error('[crm] updateInteraction', error);
      } else {
        setLocalState((prev) => ({
          ...prev,
          interactions: prev.interactions.map((i) => (i.id === id ? { ...i, ...patch } : i)),
        }));
      }
    },
    [setLocalState]
  );

  const interactionsFor = useCallback(
    (leadId: string) =>
      interactions
        .filter((i) => i.leadId === leadId)
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()),
    [interactions]
  );

  const leadsByColumn = useMemo(() => {
    const map = new Map<ColumnId, Lead[]>();
    for (const l of leads) {
      if (!map.has(l.column)) map.set(l.column, []);
      map.get(l.column)!.push(l);
    }
    for (const arr of map.values()) arr.sort((a, b) => a.order - b.order);
    return map;
  }, [leads]);

  const resetSeed = useCallback(() => {
    if (!supabaseConfigured) setLocalState(CRM_SEED);
  }, [setLocalState]);

  return {
    leads,
    interactions,
    leadsByColumn,
    loading,
    createLead,
    updateLead,
    deleteLead,
    moveLead,
    addInteraction,
    updateInteraction,
    interactionsFor,
    resetSeed,
  };
}

function reorderIndex(l: Lead, removed: Lead): number {
  if (l.column !== removed.column) return l.order;
  return l.order > removed.order ? l.order - 1 : l.order;
}

// Popular tabelas vazias com o seed local. Roda uma vez, na primeira carga em ambiente
// novo. Se a chamada falhar (ex: RLS bloqueando pra usuário anônimo), ignora silenciosamente.
async function seedRemote(): Promise<{ leads: Lead[]; interactions: Interaction[] } | null> {
  try {
    // Precisa ter sessão autenticada — se não, RLS vai bloquear (esperado)
    const { data: session } = await supabase.auth.getSession();
    if (!session?.session) return null;

    const leadRows = CRM_SEED.leads.map((l) => ({
      ...leadToRow(l),
      created_at: l.createdAt,
      moved_at: l.movedAt,
    }));
    const { data: inserted, error } = await supabase.from('leads').insert(leadRows).select();
    if (error || !inserted) { console.warn('[crm] seed leads falhou', error?.message); return null; }

    // Mapeia id-antigo (l-01) → id-novo (uuid)
    const idMap = new Map<string, string>();
    inserted.forEach((row: any, i: number) => {
      idMap.set(CRM_SEED.leads[i].id, row.id);
    });

    const intRows = CRM_SEED.interactions
      .map((it) => {
        const newLeadId = idMap.get(it.leadId);
        if (!newLeadId) return null;
        return {
          lead_id: newLeadId,
          kind: it.kind,
          note: it.note,
          at: it.at,
        };
      })
      .filter(Boolean);

    const { data: insertedInts } = await supabase.from('interactions').insert(intRows as any[]).select();

    return {
      leads: inserted.map((r: any) => rowToLead(r as LeadRow)),
      interactions: (insertedInts ?? []).map((r: any) => rowToInteraction(r as InteractionRow)),
    };
  } catch (e) {
    console.warn('[crm] seed exception', e);
    return null;
  }
}
