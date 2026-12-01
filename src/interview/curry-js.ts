type ArgumentPrefixes<Args extends unknown[]> = Args extends [infer First, ...infer Rest extends unknown[]]
  ? [] | [First, ...ArgumentPrefixes<Rest>]
  : [];

type NonEmptyPrefixes<Args extends unknown[]> = Args extends [infer First, ...infer Rest extends unknown[]]
  ? [First, ...ArgumentPrefixes<Rest>]
  : never;

type UnionToIntersection<Union> = (Union extends unknown ? (value: Union) => void : never) extends (
  value: infer Intersection
) => void
  ? Intersection
  : never;

type CurriedForPrefix<Args extends unknown[], Result, Provided extends unknown[]> = Provided extends unknown[]
  ? Args extends [...Provided, ...infer Rest extends unknown[]]
    ? (...args: Provided) => Curried<Rest, Result>
    : never
  : never;

type Curried<Args extends unknown[], Result> = Args extends []
  ? Result
  : UnionToIntersection<CurriedForPrefix<Args, Result, NonEmptyPrefixes<Args>>>;

type Curry<Args extends unknown[], Result> = Args extends [] ? (...args: Args) => Result : Curried<Args, Result>;

export const curry = <Args extends unknown[], Result>(fn: (...args: Args) => Result): Curry<Args, Result> => {
  if (fn.length === 0) {
    return fn as Curry<Args, Result>;
  } else {
    const curried = (...args: unknown[]): unknown => {
      if (args.length >= fn.length) {
        return fn(...(args as Args));
      } else {
        return (...args2: unknown[]): unknown => curried(...args, ...args2);
      }
    };
    return curried as Curry<Args, Result>;
  }
};

const sum = (a: number, b: number, c: number): number => a + b + c;

console.log(curry(sum)(1)(2)(3));

export const curry2 = <Args extends unknown[], Result>(fn: (...args: Args) => Result): Curry<Args, Result> => {
  if (fn.length === 0) {
    return fn as Curry<Args, Result>;
  } else {
    const curried = (...args: unknown[]): unknown => {
      if (args.length >= curried.length) {
        return curried(...args);
      } else {
        return (...rest: unknown[]): unknown => {
          return curried(...args, ...rest);
        };
      }
    };
    return curried as Curry<Args, Result>;
  }
};
