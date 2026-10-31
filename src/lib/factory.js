// src/lib/factory.js
export function createFactory(creators) {
  return function create(type, ...args) {
    const creator = creators[type];
    if (!creator) throw new Error(`Unknown type: ${type}`);
    return creator(...args);
  };
}

export function createAsyncFactory(creators) {
  return async function create(type, ...args) {
    const creator = creators[type];
    if (!creator) throw new Error(`Unknown type: ${type}`);
    return creator(...args);
  };
}

export function registerCreator(registry, type, creator) {
  registry.register(type, creator);
  return registry;
}
