import { Users, HardHat, KeyRound, Phone } from 'lucide-react';
import type { UpcomingEvent } from '../../types/dashboard';

const ICON: Record<UpcomingEvent['kind'], React.ReactNode> = {
  reuniao: <Users size={14} />,
  obra: <HardHat size={14} />,
  entrega: <KeyRound size={14} />,
  call: <Phone size={14} />,
};

interface Props {
  events: UpcomingEvent[];
}

export default function UpcomingEvents({ events }: Props) {
  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-6 h-full">
      <div className="mb-5">
        <p className="label-caps text-dark-text-dim">Agenda</p>
        <p className="font-display text-2xl mt-2">Próximos compromissos</p>
      </div>

      <ol className="space-y-4">
        {events.map((e) => (
          <li key={e.id} className="flex gap-4 items-start group">
            <div className="w-10 h-10 rounded-sm bg-dark-700 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-dark-950 transition-colors shrink-0">
              {ICON[e.kind]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-dark-text leading-snug">{e.title}</p>
              <p className="text-[11px] text-dark-text-mute mt-1 uppercase tracking-widest">{e.when}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
