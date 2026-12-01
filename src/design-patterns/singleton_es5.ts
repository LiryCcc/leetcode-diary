const Singleton = (() => {
  let instance: User | null = null;
  class User {
    name: string | undefined;
    age: number | undefined;

    constructor(name?: string, age?: number) {
      this.name = name;
      this.age = age;
    }
  }
  return (name?: string, age?: number) => {
    if (!instance) {
      instance = new User(name, age);
    }
    return instance;
  };
})();
console.log(Singleton());
