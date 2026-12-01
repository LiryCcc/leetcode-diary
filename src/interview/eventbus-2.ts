type EventCallback<Args extends unknown[]> = (args: Args) => void;

class EventBus<Args extends unknown[] = unknown[]> {
  #subscribers: Record<string, EventCallback<Args>[]> = {};

  subscribe(event: string, callback: EventCallback<Args>): void {
    if (this.#subscribers[event]) {
      this.#subscribers[event].push(callback);
    } else {
      this.#subscribers[event] = [callback];
    }
  }
  publish(event: string, ...args: Args): void {
    if (this.#subscribers[event]) {
      this.#subscribers[event].forEach((callback) => callback(args));
    }
  }
  unsubscribe(event: string, callback: EventCallback<Args>): void {
    if (this.#subscribers[event]) {
      this.#subscribers[event] = this.#subscribers[event].filter((cb) => cb !== callback);
    }
  }
}

export default EventBus;
