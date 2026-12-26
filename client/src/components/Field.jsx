export function Field({ label, error, hint, children, className='' }) {
  return <label className={`block ${className}`}>{label && <span className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</span>}{children}{hint && !error && <span className="mt-1.5 block text-xs text-slate-400">{hint}</span>}{error && <span className="mt-1.5 block text-xs font-medium text-rose-500">{error}</span>}</label>;
}
export function Input({ label, error, hint, className='', ...props }) {
  return <Field label={label} error={error} hint={hint}><input className={`input-base ${error ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-100' : ''} ${className}`} {...props} /></Field>;
}
export function Textarea({ label, error, hint, className='', rows=4, ...props }) {
  return <Field label={label} error={error} hint={hint}><textarea rows={rows} className={`input-base resize-y ${className}`} {...props} /></Field>;
}
export function Select({ label, error, hint, className='', children, ...props }) {
  return <Field label={label} error={error} hint={hint}><select className={`input-base ${className}`} {...props}>{children}</select></Field>;
}
