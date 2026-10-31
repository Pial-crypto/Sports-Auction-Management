// src/lib/state-machine.js
export function createStateMachine({ initial, states, transitions }) {
  let current = initial;
  const listeners = new Set();
  return {
    get() { return current; },
    can(event) {
      const t = transitions[current]?.[event];
      return t !== undefined;
    },
    send(event, payload) {
      const t = transitions[current]?.[event];
      if (t === undefined) throw new Error(`Invalid transition: ${current} --${event}--> ?`);
      const next = typeof t === "function" ? t(payload, current) : t;
      const prev = current;
      current = next;
      listeners.forEach((fn) => fn(current, prev, event, payload));
      return current;
    },
    onTransition(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    states() { return states; },
  };
}
