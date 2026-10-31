// src/lib/deferred.js
export function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

export function createLatch(count = 1) {
  let remaining = count;
  const deferred = createDeferred();
  return {
    countDown() {
      remaining -= 1;
      if (remaining <= 0) deferred.resolve();
    },
    wait() { return deferred.promise; },
    get remaining() { return remaining; },
  };
}
