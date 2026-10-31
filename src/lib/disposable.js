// src/lib/disposable.js
export class Disposable {
  constructor(disposeFn) { this._dispose = disposeFn; this._disposed = false; }
  dispose() {
    if (this._disposed) return;
    this._disposed = true;
    if (typeof this._dispose === "function") this._dispose();
  }
  get isDisposed() { return this._disposed; }
}

export function createDisposable(disposeFn) { return new Disposable(disposeFn); }

export class CompositeDisposable {
  constructor() { this.disposables = []; }
  add(d) { this.disposables.push(d); return d; }
  dispose() { for (const d of this.disposables) d.dispose(); this.disposables = []; }
  get isDisposed() { return this.disposables.length === 0; }
}
