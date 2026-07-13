import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { CRM_SEED } from '../data/seed-crm';
import type { CRMState, Lead, Interaction, ColumnId, InteractionKind } from '../types/crm';

const uid = () => Math.random().toString(36).slice(2, 10);

export function useCRM() {
  const [state, setState] = useLocalStorage<CRMState>('crm', CRM_SEED);

  const createLead = useCallback(
    (data: Omit<Lead, 'id' | 'order' | 'createdAt' | 'movedAt' | 'column'> & { column?: ColumnId }) => {
      setState((prev) => {
        const column: ColumnId = data.column ?? 'novo-lead';
        const nextOrder = prev.leads.filter((l) => l.column === column).length;
        const newLead: Lead = {
          ...data,
          column,
          order: nextOrder,
          id: uid(),
          createdAt: new Date().toISOString(),
          movedAt: new Date().toISOString(),
        };
        return { ...prev, leads: [newLead, ...prev.leads] };
      });
    },
    [setState]
  );

  const updateLead = useCallback(
    (id: string, patch: Partial<Lead>) => {
      setState((prev) => ({
        ...prev,
        leads: prev.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
      }));
    },
    [setState]
  );

  const deleteLead = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        leads: prev.leads.filter((l) => l.id !== id),
        interactions: prev.interactions.filter((i) => i.leadId !== id),
      }));
    },
    [setState]
  );

  const moveLead = useCallback(
    (id: string, toColumn: ColumnId, toIndex?: number) => {
      setState((prev) => {
        const lead = prev.leads.find((l) => l.id === id);
        if (!lead) return prev;

        const isSameColumn = lead.column === toColumn;
        const now = new Date().toISOString();

        // Remove from old column, reindex
        const remaining = prev.leads
          .filter((l) => l.id !== id)
          .map((l) =>
            l.column === lead.column
              ? { ...l, order: reorderIndex(l, lead) }
              : l
          );

        // Insert into new column at toIndex
        const destColumnLeads = remaining
          .filter((l) => l.column === toColumn)
          .sort((a, b) => a.order - b.order);
        const insertAt = toIndex ?? destColumnLeads.length;

        const updatedLead: Lead = {
          ...lead,
          column: toColumn,
          order: insertAt,
          movedAt: isSameColumn ? lead.movedAt : now,
        };

        // Reindex destColumn
        const withInserted = [...destColumnLeads];
        withInserted.splice(insertAt, 0, updatedLead);
        const reindexedDest = withInserted.map((l, i) => ({ ...l, order: i }));

        const finalLeads = [
          ...remaining.filter((l) => l.column !== toColumn),
          ...reindexedDest,
        ];

        return { ...prev, leads: finalLeads };
      });
    },
    [setState]
  );

  const addInteraction = useCallback(
    (leadId: string, kind: InteractionKind, note: string) => {
      setState((prev) => {
        const newInt: Interaction = {
          id: uid(),
          leadId,
          kind,
          note,
          at: new Date().toISOString(),
        };
        return { ...prev, interactions: [newInt, ...prev.interactions] };
      });
    },
    [setState]
  );

  const interactionsFor = useCallback(
    (leadId: string) =>
      state.interactions
        .filter((i) => i.leadId === leadId)
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()),
    [state.interactions]
  );

  const leadsByColumn = useMemo(() => {
    const map = new Map<ColumnId, Lead[]>();
    for (const l of state.leads) {
      if (!map.has(l.column)) map.set(l.column, []);
      map.get(l.column)!.push(l);
    }
    for (const arr of map.values()) arr.sort((a, b) => a.order - b.order);
    return map;
  }, [state.leads]);

  const resetSeed = useCallback(() => setState(CRM_SEED), [setState]);

  return {
    leads: state.leads,
    interactions: state.interactions,
    leadsByColumn,
    createLead,
    updateLead,
    deleteLead,
    moveLead,
    addInteraction,
    interactionsFor,
    resetSeed,
  };
}

function reorderIndex(l: Lead, removed: Lead): number {
  if (l.column !== removed.column) return l.order;
  return l.order > removed.order ? l.order - 1 : l.order;
}
