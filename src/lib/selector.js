// src/lib/selector.js
export function createSelector(selectors, combiner) {
  let lastArgs = null;
  let lastResult = null;
  return (state) => {
    const args = selectors.map((s) => s(state));
    if (lastArgs && args.every((a, i) => a === lastArgs[i])) return lastResult;
    lastArgs = args;
    lastResult = combiner(...args);
    return lastResult;
  };
}

export function createParamSelector(selectorFn) {
  const cache = new Map();
  return (...params) => {
    const key = JSON.stringify(params);
    if (cache.has(key)) return cache.get(key);
    const result = selectorFn(...params);
    cache.set(key, result);
    return result;
  };
}
