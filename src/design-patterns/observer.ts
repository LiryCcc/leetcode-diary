class Sub<Observer> {
  observers: Observer[];

  constructor() {
    this.observers = [];
  }
  add(observer: Observer) {
    this.observers.push(observer);
  }
  remove(observer: Observer) {
    this.observers = this.observers.filter((o) => o !== observer);
  }
  notify() {}
}

export default Sub;
