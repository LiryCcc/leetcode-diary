type EventCallback<Args extends unknown[]> = (...args: Args) => void;

class EventEmitter<Args extends unknown[] = unknown[]> {
  #events: Record<string, EventCallback<Args>[] | null> = {};

  // 触发
  emit(event: string, ...args: Args): this {
    const cbs = this.#events[event];
    if (!cbs) {
      console.log('no this event');
      return this;
    }
    cbs.forEach((cb) => {
      cb(...args);
    });
    return this;
  }
  // 监听
  on(event: string, cb: EventCallback<Args>): this {
    if (!this.#events[event]) {
      this.#events[event] = [];
    }
    this.#events[event].push(cb);
    return this;
  }
  // 移除监听
  off(event: string, cb: EventCallback<Args>): void {
    const func = (...args: Args): void => {
      this.off(event, func);
      cb(...args);
    };
    this.on(event, func);
  }
  once(event: string, cb?: EventCallback<Args>): this {
    if (!cb) {
      this.#events[event] = null;
    } else {
      this.#events[event] = this.#events[event]!.filter((it) => it !== cb);
    }
    return this;
  }
}

export default EventEmitter;
