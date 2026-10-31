// src/lib/object-helpers.js
export function keys(obj) { return Object.keys(obj || {}); }
export function values(obj) { return Object.values(obj || {}); }
export function entries(obj) { return Object.entries(obj || {}); }
export function fromEntries(arr) { return Object.fromEntries(arr || []); }
export function assign(target, ...sources) { return Object.assign(target || {}, ...sources); }
export function freeze(obj) { return Object.freeze(obj); }
export function seal(obj) { return Object.seal(obj); }
export function create(obj) { return Object.create(obj); }
export function hasOwn(obj, key) { return Object.prototype.hasOwnProperty.call(obj || {}, key); }
export function getPrototypeOf(obj) { return Object.getPrototypeOf(obj); }
