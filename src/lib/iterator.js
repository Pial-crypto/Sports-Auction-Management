// src/lib/iterator.js
export function* range(start, end, step = 1) {
  if (step > 0) {
    for (let i = start; i < end; i += step) yield i;
  } else {
    for (let i = start; i > end; i += step) yield i;
  }
}

export function* infinite(start = 0, step = 1) {
  let i = start;
  while (true) { yield i; i += step; }
}

export function* take(iterable, n) {
  let count = 0;
  for (const item of iterable) {
    if (count >= n) break;
    yield item;
    count += 1;
  }
}

export function* mapIter(iterable, fn) {
  for (const item of iterable) yield fn(item);
}

export function* filterIter(iterable, predicate) {
  for (const item of iterable) if (predicate(item)) yield item;
}
