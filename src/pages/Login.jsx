import { useState } from 'react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const input = 'w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-slate-400 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';

export default function Login() {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) { setError('Username dan password wajib diisi.'); return; }
    setBusy(true); setError('');
    try { await signIn(username, password); } catch (err) { setError(err.message); setBusy(false); }
  };

  return (
    <main className="grid min-h-screen place-items-center px-4 py-8">
      <div className="grid w-full max-w-[1100px] overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_rgba(8,87,195,0.18)] md:min-h-[575px] md:grid-cols-2">
        <section className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B57C3] via-[#2273DC] to-[#4797E8] p-8 text-white md:p-11">
          <span className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full bg-white/15" />
          <span className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-white/10" />
          <div className="relative grid h-24 w-20 place-items-center self-start rounded-2xl border border-white/30 bg-white/90 p-2 shadow-lg"><Logo size={80} /></div>
          <div className="relative mt-10">
            <h1 className="text-4xl font-bold leading-tight tracking-tight">Monitoring ATM &amp; CRM</h1>
            <p className="mt-3 max-w-xs text-[15px] text-white/90">Pemantauan kondisi mesin ATM dan CRM dalam satu tempat.</p>
          </div>
        </section>

        <section className="flex items-center p-8 md:p-11">
          <form onSubmit={submit} className="w-full" noValidate>
            <h2 className="text-3xl font-bold text-navy">Selamat datang</h2>
            <p className="mt-1 text-mute">Masuk untuk melanjutkan</p>

            <label htmlFor="username" className="mt-7 block text-sm font-semibold text-ink">Username</label>
            <input id="username" className={`${input} mt-2`} placeholder="Masukkan username" autoComplete="username" autoCapitalize="none" value={username} onChange={(e) => setUsername(e.target.value)} autoFocus />

            <label htmlFor="password" className="mt-5 block text-sm font-semibold text-ink">Password</label>
            <div className="relative mt-2">
              <input id="password" type={show ? 'text' : 'password'} className={`${input} pr-12`} placeholder="Masukkan password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-mute hover:text-primary" aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>

            <div className="min-h-[3.5rem] pt-3" aria-live="polite">{error && <p role="alert" className="rounded-lg border border-bad/30 bg-bad-bg px-3 py-2 text-sm text-bad">{error}</p>}</div>

            <button type="submit" disabled={busy} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-semibold text-white shadow-[0_10px_24px_rgba(8,87,195,0.3)] transition hover:bg-primary-hover disabled:opacity-70">
              {busy && <Loader2 size={17} className="animate-spin" />}{busy ? 'Memeriksa…' : 'Masuk'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
