// src/lib/functional.js
export const identity = (x) => x;
export const constant = (x) => () => x;
export const noop = () => {};

export function compose(...fns) {
  return (x) => fns.reduceRight((acc, fn) => fn(acc), x);
}

export function pipe(...fns) {
  return (x) => fns.reduce((acc, fn) => fn(acc), x);
}

export function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...rest) => curried(...args, ...rest);
  };
}

export function partial(fn, ...preset) {
  return (...rest) => fn(...preset, ...rest);
}

export function memoizeFn(fn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg);
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

export function onceFn(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) { called = true; result = fn(...args); }
    return result;
  };
}
