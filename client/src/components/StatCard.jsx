import Card from './Card';
const ACCENTS = { blue:'bg-brand-50 text-brand-600', teal:'bg-teal-500/10 text-teal-600', amber:'bg-amber-50 text-amber-600', emerald:'bg-emerald-50 text-emerald-600', rose:'bg-rose-50 text-rose-600', slate:'bg-slate-100 text-slate-500', indigo:'bg-indigo-50 text-indigo-600' };
export default function StatCard({ icon: Icon, label, value, sub, accent = 'blue' }) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-4">
        {Icon && <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${ACCENTS[accent] || ACCENTS.blue}`}><Icon className="h-5 w-5" /></div>}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-slate-500">{label}</p>
          <p className="text-2xl font-extrabold tracking-tight text-slate-800">{value ?? '—'}</p>
          {sub && <p className="truncate text-xs text-slate-400">{sub}</p>}
        </div>
      </div>
    </Card>
  );
}
