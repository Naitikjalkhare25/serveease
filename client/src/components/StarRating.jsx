import { Star } from 'lucide-react';
export default function StarRating({ value = 0, onChange, size = 4, showValue = true }) {
  const px = { 3: 'h-3 w-3', 4: 'h-4 w-4', 5: 'h-5 w-5' }[size] || 'h-4 w-4';
  return (
    <div className="inline-flex items-center gap-1">
      {[1,2,3,4,5].map((n) => (
        <button key={n} type="button" disabled={!onChange} onClick={() => onChange?.(n)} className={onChange ? 'transition hover:scale-110' : 'cursor-default'} aria-label={`${n} star${n>1?'s':''}`}>
          <Star className={`${px} ${n <= Math.round(value) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
        </button>
      ))}
      {showValue && <span className="ml-1 text-sm font-semibold text-slate-600">{Number(value).toFixed(1)}</span>}
    </div>
  );
}
