// src/lib/service-locator.js
const services = new Map();

export function registerService(name, instance) { services.set(name, instance); }
export function getService(name) {
  if (!services.has(name)) throw new Error(`Service not found: ${name}`);
  return services.get(name);
}
export function hasService(name) { return services.has(name); }
export function removeService(name) { services.delete(name); }
export function clearServices() { services.clear(); }
export function listServices() { return [...services.keys()]; }
