import { useEffect, useState } from 'react';
import { X, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export const MIN_PASSWORD = 4;
const input = 'mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

export default function ChangePasswordModal({ onClose }) {
  const { user, changePassword } = useAuth();
  const [f, setF] = useState({ old: '', next: '', confirm: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  useEffect(() => { const h = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, [onClose]);

  const submit = async (e) => {
    e.preventDefault(); setError('');
    if (!f.old || !f.next || !f.confirm) return setError('Semua kolom wajib diisi.');
    if (f.next.length < MIN_PASSWORD) return setError(`Password baru minimal ${MIN_PASSWORD} karakter.`);
    if (f.next !== f.confirm) return setError('Konfirmasi password tidak sama.');
    if (f.next === f.old) return setError('Password baru harus berbeda dari password lama.');
    setBusy(true);
    try { await changePassword(f.old, f.next); setDone(true); } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-navy/40 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="cp-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div><h2 id="cp-title" className="text-xl font-bold text-navy">Ganti Password</h2><p className="text-sm text-mute">Akun: <span className="font-semibold text-ink">{user.username}</span></p></div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-mute hover:bg-primary-light" aria-label="Tutup"><X size={18} /></button>
        </div>
        {done ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto text-ok" size={44} />
            <p className="mt-3 font-semibold text-navy">Password berhasil diganti</p>
            <p className="mt-1 text-sm text-mute">Gunakan password baru saat login berikutnya.</p>
            <button onClick={onClose} className="mt-5 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover">Tutup</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-4" noValidate>
            <label className="block text-sm font-semibold">Password lama<input type="password" className={input} value={f.old} onChange={set('old')} autoComplete="current-password" autoFocus /></label>
            <label className="mt-3 block text-sm font-semibold">Password baru<input type="password" className={input} value={f.next} onChange={set('next')} autoComplete="new-password" /></label>
            <label className="mt-3 block text-sm font-semibold">Konfirmasi password baru<input type="password" className={input} value={f.confirm} onChange={set('confirm')} autoComplete="new-password" /></label>
            {error && <p role="alert" className="mt-3 rounded-lg border border-bad/30 bg-bad-bg px-3 py-2 text-sm text-bad">{error}</p>}
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={onClose} className="rounded-lg border border-line px-4 py-2 text-sm hover:bg-primary-light">Batal</button>
              <button type="submit" disabled={busy} className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-70">{busy && <Loader2 size={14} className="animate-spin" />}Simpan</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
