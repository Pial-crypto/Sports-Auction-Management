// src/lib/observable-array.js
export function createObservableArray(initial = []) {
  let items = [...initial];
  const listeners = new Set();
  const notify = (change) => listeners.forEach((fn) => fn(change, items));
  return {
    get() { return [...items]; },
    push(...vals) { items.push(...vals); notify({ type: "push", values: vals }); return items.length; },
    pop() { const v = items.pop(); notify({ type: "pop", value: v }); return v; },
    splice(start, deleteCount, ...itemsToAdd) {
      const removed = items.splice(start, deleteCount, ...itemsToAdd);
      notify({ type: "splice", start, deleteCount, added: itemsToAdd, removed });
      return removed;
    },
    set(index, value) {
      const prev = items[index];
      items[index] = value;
      notify({ type: "set", index, value, prev });
    },
    clear() { items = []; notify({ type: "clear" }); },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    get length() { return items.length; },
  };
}
