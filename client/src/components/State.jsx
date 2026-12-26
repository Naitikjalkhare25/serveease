import { Loader2, Inbox, AlertTriangle, RefreshCw } from 'lucide-react';
import Button from './Button';
export function Loading({ label='Loading…', className='py-16' }) {
  return <div className={`flex flex-col items-center justify-center gap-3 text-slate-400 ${className}`}><Loader2 className="h-8 w-8 animate-spin text-brand-500" /><p className="text-sm font-medium">{label}</p></div>;
}
export function EmptyState({ icon: Icon=Inbox, title='Nothing here yet', message, action }) {
  return <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><Icon className="h-7 w-7" /></div><h3 className="mt-2 text-base font-bold text-slate-700">{title}</h3>{message && <p className="max-w-sm text-sm text-slate-500">{message}</p>}{action && <div className="mt-3">{action}</div>}</div>;
}
export function ErrorState({ message='We could not load this content.', onRetry }) {
  return <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500"><AlertTriangle className="h-7 w-7" /></div><div><h3 className="text-base font-bold text-slate-700">Something went wrong</h3><p className="mt-1 max-w-sm text-sm text-slate-500">{message}</p></div>{onRetry && <Button variant="outline" size="sm" onClick={onRetry}><RefreshCw className="h-4 w-4" /> Try again</Button>}</div>;
}
