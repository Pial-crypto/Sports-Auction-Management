// src/lib/date-helpers.js
export function now() { return new Date(); }
export function today() { const d = new Date(); d.setHours(0,0,0,0); return d; }
export function tomorrow() { const d = today(); d.setDate(d.getDate() + 1); return d; }
export function yesterday() { const d = today(); d.setDate(d.getDate() - 1); return d; }
export function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}
export function addYears(date, years) {
  const d = new Date(date);
  d.setFullYear(d.getFullYear() + years);
  return d;
}
export function diffInDays(a, b) {
  return Math.round((new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24));
}
export function isWeekend(date) {
  const day = new Date(date).getDay();
  return day === 0 || day === 6;
}
export function isWeekday(date) {
  return !isWeekend(date);
}
