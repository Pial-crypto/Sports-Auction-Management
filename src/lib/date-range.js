// src/lib/date-range.js
export function createDateRange(start, end) {
  const s = new Date(start);
  const e = new Date(end);
  return {
    start: s,
    end: e,
    contains(date) {
      const d = new Date(date);
      return d >= s && d <= e;
    },
    overlaps(other) {
      return s <= other.end && e >= other.start;
    },
    days() {
      return Math.round((e - s) / (1000 * 60 * 60 * 24));
    },
    toArray() {
      const out = [];
      const cur = new Date(s);
      while (cur <= e) {
        out.push(new Date(cur));
        cur.setDate(cur.getDate() + 1);
      }
      return out;
    },
  };
}

export function isDateInRange(date, start, end) {
  const d = new Date(date);
  return d >= new Date(start) && d <= new Date(end);
}
