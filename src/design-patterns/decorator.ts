declare global {
  interface Function {
    before<Args extends unknown[], Return>(
      this: (...args: Args) => Return,
      beforeFn: (...args: Args) => unknown
    ): (...args: Args) => Return;
    after<Args extends unknown[], Return>(
      this: (...args: Args) => Return,
      afterFn: (...args: Args) => unknown
    ): (...args: Args) => Return;
  }
}

Function.prototype.before = function <Args extends unknown[], Return>(
  this: (...args: Args) => Return,
  beforeFn: (...args: Args) => unknown
): (...args: Args) => Return {
  // eslint-disable-next-line @typescript-eslint/no-this-alias -- 保留原函数，避免与返回函数的调用方 this 混淆
  const _this = this;
  return function (this: unknown, ...args: Args) {
    beforeFn.apply(this, args);
    return _this.apply(this, args);
  };
};

Function.prototype.after = function <Args extends unknown[], Return>(
  this: (...args: Args) => Return,
  afterFn: (...args: Args) => unknown
): (...args: Args) => Return {
  // eslint-disable-next-line @typescript-eslint/no-this-alias -- 保留原函数，避免与返回函数的调用方 this 混淆
  const _this = this;
  return function (this: unknown, ...args: Args) {
    const ret = _this.apply(this, args);
    afterFn.apply(this, args);
    return ret;
  };
};

const test = () => {
  console.log('11111');
};

const test1 = test
  .before(() => {
    console.log('00000');
  })
  .after(() => {
    console.log('22222');
  });
test1();

export {};
