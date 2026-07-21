import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, LogIn, Mail, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import CursorSpotlight from '../ui/CursorSpotlight';

/**
 * Wrapper de autenticação. Se Supabase não estiver configurado, deixa passar
 * (modo offline, tudo em localStorage). Se estiver, exige login.
 */
export default function LoginGate({ children }: { children: React.ReactNode }) {
  const { session, loading, configured, signInWithMagicLink } = useAuth();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  if (!configured) return <>{children}</>;
  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 text-dark-text flex items-center justify-center">
        <Loader2 className="animate-spin text-accent" size={24} />
      </div>
    );
  }
  if (session) return <>{children}</>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('sending');
    setError(null);
    const { error } = await signInWithMagicLink(email.trim());
    if (error) {
      setError(error);
      setStatus('error');
    } else {
      setStatus('sent');
    }
  };

  return (
    <div className="relative min-h-screen bg-dark-900 text-dark-text flex items-center justify-center px-6">
      <CursorSpotlight />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <img src="/logo-branco.png" alt="Alessandra Aguiar" className="w-32 mb-10" />
        <p className="label-caps text-accent">Administração</p>
        <h1 className="font-display text-4xl mt-2">Entrar no painel</h1>
        <p className="text-sm text-dark-text-dim mt-3 max-w-sm">
          Digite seu email pra receber um link de acesso. O link chega em segundos.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-3">
          <label className="block">
            <span className="label-caps">Email</span>
            <div className="mt-2 relative">
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-text-mute" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                disabled={status === 'sending' || status === 'sent'}
                className="w-full pl-9 pr-3 py-3 bg-dark-800 border border-dark-border text-dark-text text-sm rounded-sm focus-accent"
              />
            </div>
          </label>

          <button
            type="submit"
            disabled={!email.trim() || status === 'sending' || status === 'sent'}
            className="w-full flex items-center justify-center gap-2 bg-accent text-dark-950 text-[12px] tracking-widest uppercase font-medium py-3 rounded-sm hover:bg-accent-soft transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <><Loader2 size={14} className="animate-spin" /> Enviando…</>
            ) : status === 'sent' ? (
              <><Mail size={14} /> Verifique seu email</>
            ) : (
              <><LogIn size={14} /> Enviar link</>
            )}
          </button>
        </form>

        {status === 'sent' && (
          <p className="mt-4 text-xs text-dark-text-dim">
            Link enviado pra <strong className="text-dark-text">{email}</strong>. Abra o email
            e clique no link — você volta pra cá logado.
          </p>
        )}
        {status === 'error' && error && (
          <p className="mt-4 text-xs text-red-400 flex items-start gap-2">
            <AlertCircle size={13} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}
      </motion.div>
    </div>
  );
}
