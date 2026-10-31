// src/lib/scheduler.js
export class Scheduler {
  constructor() { this.tasks = []; this.timer = null; }

  schedule({ id, delay, repeat = false, interval, run }) {
    const task = { id: id || `task_${Date.now()}`, delay, repeat, interval: interval || delay, run, nextRun: Date.now() + delay, active: true };
    this.tasks.push(task);
    this._tick();
    return task.id;
  }

  cancel(id) {
    const t = this.tasks.find((x) => x.id === id);
    if (t) t.active = false;
  }

  _tick() {
    if (this.timer) return;
    this.timer = setInterval(() => this._runDue(), 50);
  }

  _runDue() {
    const now = Date.now();
    for (const task of this.tasks) {
      if (!task.active) continue;
      if (now >= task.nextRun) {
        try { task.run(); } catch (e) { console.error("scheduler task error", e); }
        if (task.repeat) task.nextRun = now + task.interval;
        else task.active = false;
      }
    }
    if (!this.tasks.some((t) => t.active)) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.tasks = [];
  }
}
export function createScheduler() { return new Scheduler(); }
