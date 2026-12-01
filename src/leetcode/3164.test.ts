import { describe, expect, it } from 'vitest';
import numberOfPairs from './3164.ts';

const testCases = [
  {
    name: '官方示例一',
    nums1: [1, 3, 4],
    nums2: [1, 3, 4],
    k: 1,
    expected: 5
  },
  {
    name: '官方示例二',
    nums1: [1, 2, 4, 12],
    nums2: [2, 4],
    k: 3,
    expected: 2
  },
  {
    name: 'nums1 和 nums2 均包含重复元素',
    nums1: [2, 2, 4, 6],
    nums2: [2, 2],
    k: 1,
    expected: 8
  },
  {
    name: 'k 大于 1 时按不同除数统计',
    nums1: [6, 12, 18, 20],
    nums2: [2, 3],
    k: 2,
    expected: 5
  },
  {
    name: '没有符合条件的数对',
    nums1: [1, 3, 5],
    nums2: [2, 4],
    k: 2,
    expected: 0
  }
];

describe('3164. 优质数对的总数 II', () => {
  it.each(testCases)('$name', ({ nums1, nums2, k, expected }) => {
    expect(numberOfPairs(nums1, nums2, k)).toBe(expected);
  });
});
