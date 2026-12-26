export const BOOKING_STATUSES = ['Requested', 'Accepted', 'In Progress', 'Completed', 'Rejected', 'Cancelled'];

export function money(n) {
  const num = Number(n);
  return Number.isFinite(num) ? `$${num.toFixed(2).replace(/\.00$/, '')}` : '$--';
}
export function fmtDate(d) {
  if (!d) return '—';
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return String(d);
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}
export function fmtDateTime(d) {
  if (!d) return '—';
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return String(d);
  return date.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}
export function slotDateTime(slot) {
  if (!slot?.date || !slot?.startTime) return null;
  const d = new Date(`${slot.date}T${slot.startTime}:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}
export function hoursUntilSlot(slot) {
  const d = slotDateTime(slot);
  if (!d) return Infinity;
  return (d.getTime() - Date.now()) / 3_600_000;
}
export function canCustomerCancel(booking) {
  if (!booking) return false;
  if (booking.status === 'Requested') return true;
  if (booking.status === 'Accepted') return hoursUntilSlot(booking.slot) >= 2;
  return false;
}
export function initials(name = '') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
}
export function errMessage(e, fallback = 'Something went wrong') {
  return e?.response?.data?.message || e?.message || fallback;
}
