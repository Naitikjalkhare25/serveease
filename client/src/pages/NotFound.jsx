import { Link } from 'react-router-dom';
import { Home, Wrench } from 'lucide-react';
export default function NotFound() {
  return <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 py-24 text-center"><span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Wrench className="h-8 w-8" /></span><h1 className="text-5xl font-extrabold tracking-tight text-slate-900">404</h1><p className="max-w-md text-slate-500">The page you are looking for does not exist.</p><Link to="/" className="mt-2 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"><Home className="h-4 w-4" /> Back to home</Link></div>;
}
