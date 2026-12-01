type EventHandler<Args extends unknown[]> = (...args: Args) => void;

class EventEmitter<Args extends unknown[] = unknown[]> {
  #events: Record<string, EventHandler<Args>[]> = {};

  on(event: string, fn: EventHandler<Args>): void {
    if (!this.#events[event]) {
      this.#events[event] = [];
    }
    this.#events[event].push(fn);
  }
  off(event: string, fn: EventHandler<Args>): void {
    if (this.#events[event]) {
      this.#events[event] = this.#events[event].filter((f) => f !== fn);
    }
  }
  emit(event: string, ...args: Args): void {
    if (this.#events[event]) {
      this.#events[event].forEach((fn) => fn(...args));
    }
  }
  once(event: string, fn: EventHandler<Args>): void {
    this.on(event, (...args) => {
      this.off(event, fn);
      fn(...args);
    });
  }
}

export default EventEmitter;
