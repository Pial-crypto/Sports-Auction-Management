// src/lib/di-container.js
export class Container {
  constructor() { this.registrations = new Map(); this.singletons = new Map(); }
  register(name, factory, { singleton = false } = {}) {
    this.registrations.set(name, { factory, singleton });
  }
  resolve(name) {
    const reg = this.registrations.get(name);
    if (!reg) throw new Error(`No registration for ${name}`);
    if (reg.singleton) {
      if (!this.singletons.has(name)) this.singletons.set(name, reg.factory(this));
      return this.singletons.get(name);
    }
    return reg.factory(this);
  }
  has(name) { return this.registrations.has(name); }
  clear() { this.registrations.clear(); this.singletons.clear(); }
}
export function createContainer() { return new Container(); }
