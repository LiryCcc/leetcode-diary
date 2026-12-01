class Singleton {
  static instance: Singleton | null = null;
  name!: string | number;
  age!: number;

  constructor(name: string | number, age: number) {
    if (!Singleton.instance) {
      this.name = name;
      this.age = age;
      Singleton.instance = this;
    }
    return Singleton.instance;
  }
}
console.log(new Singleton(11, 100) === new Singleton('12', 120));
