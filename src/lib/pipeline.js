// src/lib/pipeline.js
export function pipeline(...fns) {
  return (input) => fns.reduce((acc, fn) => fn(acc), input);
}

export function asyncPipeline(...fns) {
  return async (input) => {
    let acc = input;
    for (const fn of fns) acc = await fn(acc);
    return acc;
  };
}

export function createPipeline() {
  const steps = [];
  return {
    use(fn) { steps.push(fn); return this; },
    run(input) { return pipeline(...steps)(input); },
    async runAsync(input) { return asyncPipeline(...steps)(input); },
  };
}
