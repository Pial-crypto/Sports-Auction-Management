// src/lib/middleware-compose.js
export function compose(middlewares) {
  return function (context, next) {
    let index = -1;
    function dispatch(i) {
      if (i <= index) return Promise.reject(new Error("next() called multiple times"));
      index = i;
      const fn = i === middlewares.length ? next : middlewares[i];
      if (!fn) return Promise.resolve();
      try {
        return Promise.resolve(fn(context, () => dispatch(i + 1)));
      } catch (err) {
        return Promise.reject(err);
      }
    }
    return dispatch(0);
  };
}

export function applyMiddleware(handler, middlewares) {
  const runner = compose(middlewares);
  return async (req, ...rest) => {
    const ctx = { req, res: null };
    await runner(ctx, async () => {
      ctx.res = await handler(req, ...rest);
    });
    return ctx.res;
  };
}
