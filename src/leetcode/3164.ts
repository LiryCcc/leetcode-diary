const numberOfPairs = (nums1: number[], nums2: number[], k: number) => {
  const c1 = new Map<number, number>();
  const c2 = new Map<number, number>();
  let r = 0,
    m = 0;
  for (const num of nums1) {
    c1.set(num, (c1.get(num) ?? 0) + 1);
    m = Math.max(m, num);
  }
  for (const num of nums2) {
    c2.set(num, (c2.get(num) ?? 0) + 1);
  }
  for (const a of c2.keys()) {
    const cnt = c2.get(a) ?? 0;
    for (let b = a * k; b <= m; b += a * k) {
      if (c1.has(b)) {
        r += (c1.get(b) ?? 0) * cnt;
      }
    }
  }
  return r;
};

export default numberOfPairs;
