import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Radio, LayoutDashboard, BarChart3, Download, Wifi, WifiOff, UserCircle2, KeyRound, LogOut, ChevronDown } from 'lucide-react';
import Logo from './Logo.jsx';
import ChangePasswordModal from './ChangePasswordModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const items = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/live-response', label: 'Live Response', icon: Radio },
  { to: '/monitoring', label: 'Monitoring Dashboard', icon: LayoutDashboard },
  { to: '/data-analyst', label: 'Data Analyst', icon: BarChart3 }
];

function UserMenu() {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    const h = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h);
  }, []);
  const row = 'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-primary-light';
  return (
    <div className="relative" ref={box}>
      <button onClick={() => setOpen((v) => !v)} aria-haspopup="menu" aria-expanded={open} className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm font-medium hover:bg-primary-light">
        <UserCircle2 size={16} className="text-primary" /><span className="max-w-[120px] truncate">{user.username}</span><ChevronDown size={13} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 mt-2 w-52 rounded-xl border border-line bg-white p-1.5 shadow-xl">
          <p className="px-3 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-widest text-mute">Masuk sebagai {user.username}</p>
          <button role="menuitem" className={row} onClick={() => { setOpen(false); setPw(true); }}><KeyRound size={15} />Ganti Password</button>
          <button role="menuitem" className={`${row} text-bad`} onClick={signOut}><LogOut size={15} />Keluar</button>
        </div>)}
      {pw && <ChangePasswordModal onClose={() => setPw(false)} />}
    </div>
  );
}

export default function Navbar({ connected, onDownload }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5">
        <div className="flex items-center gap-2.5"><Logo size={38} />
          <p className="text-sm font-bold leading-tight text-navy">Monitoring ATM &amp; CRM</p></div>
        <nav className="flex flex-wrap gap-1 md:ml-4" aria-label="Navigasi utama">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${isActive ? 'bg-primary text-white shadow' : 'text-mute hover:bg-primary-light'}`}><Icon size={15} />{label}</NavLink>))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <span className={`flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest ${connected ? 'text-ok' : 'text-mute'}`}>{connected ? <Wifi size={13} /> : <WifiOff size={13} />}{connected ? 'LIVE' : 'OFFLINE'}</span>
          <button onClick={onDownload} className="rounded-lg border border-line bg-white p-2 hover:bg-primary-light" aria-label="Unduh data Excel" title="Unduh seluruh data (Excel)"><Download size={15} /></button>
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
