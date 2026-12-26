import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Menu, Sparkles, X, Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ROLE_HOME } from './ProtectedRoute';
const LINKS = [{ to:'/', label:'Home' },{ to:'/services', label:'Services' },{ to:'/about', label:'About' },{ to:'/contact', label:'Contact' }];
export function Logo({ dark=false }) {
  return <Link to="/" className="flex items-center gap-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-teal-500 text-white shadow-sm shadow-brand-600/30"><Wrench className="h-5 w-5" /></span><span className={`text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>Serve<span className="text-brand-600">Ease</span></span></Link>;
}
export default function Navbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map(l => <NavLink key={l.to} to={l.to} end={l.to==='/'} className={({ isActive }) => `rounded-xl px-3.5 py-2 text-sm font-semibold transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>{l.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {!user ? (<><Link to="/login" className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Log in</Link><Link to="/register/customer" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700"><Sparkles className="h-4 w-4" /> Book a Service</Link><Link to="/register/provider" className="rounded-xl border border-teal-600 px-4 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-500/10">Become a Provider</Link></>) : (<button onClick={() => navigate(ROLE_HOME[user.role] || '/')} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"><LayoutDashboard className="h-4 w-4" />{user.role === 'admin' ? 'Admin Panel' : 'My Dashboard'}</button>)}
        </div>
        <button className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 md:hidden" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
      </div>
      {open && <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 md:hidden"><nav className="flex flex-col">{LINKS.map(l => <NavLink key={l.to} to={l.to} end={l.to==='/'} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">{l.label}</NavLink>)}</nav><div className="mt-2 flex flex-col gap-2">{user ? <Link to={ROLE_HOME[user.role]||'/'} onClick={() => setOpen(false)} className="rounded-xl bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white">My Dashboard</Link> : <><Link to="/login" onClick={() => setOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700">Log in</Link><Link to="/register/customer" onClick={() => setOpen(false)} className="rounded-xl bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white">Book a Service</Link><Link to="/register/provider" onClick={() => setOpen(false)} className="rounded-xl border border-teal-600 px-4 py-2.5 text-center text-sm font-semibold text-teal-700">Become a Provider</Link></>}</div></div>}
    </header>
  );
}
