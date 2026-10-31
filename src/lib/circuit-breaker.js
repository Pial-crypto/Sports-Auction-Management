// src/lib/circuit-breaker.js
export class CircuitBreaker {
  constructor({ failureThreshold = 5, resetTimeout = 30000 } = {}) {
    this.failureThreshold = failureThreshold;
    this.resetTimeout = resetTimeout;
    this.state = "closed";
    this.failures = 0;
    this.nextAttempt = Date.now();
  }
  async execute(fn) {
    if (this.state === "open") {
      if (Date.now() < this.nextAttempt) throw new Error("Circuit breaker is open");
      this.state = "half-open";
    }
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (err) {
      this.onFailure();
      throw err;
    }
  }
  onSuccess() {
    this.failures = 0;
    this.state = "closed";
  }
  onFailure() {
    this.failures += 1;
    if (this.failures >= this.failureThreshold) {
      this.state = "open";
      this.nextAttempt = Date.now() + this.resetTimeout;
    }
  }
  getState() { return this.state; }
  reset() { this.state = "closed"; this.failures = 0; this.nextAttempt = Date.now(); }
}
