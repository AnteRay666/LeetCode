// tests/twoSum.test.js
import { describe, it, expect } from 'vitest'
// import { twoSum } from '../code/JS/twoSum.js'
import { twoSum } from '../code/TS/twoSum.ts'

describe('twoSum function', () => {
  it('示例 1: [2,7,11,15], target=9 → [0,1]', () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1])
  })

  it('示例 2: [3,2,4], target=6 → [1,2]', () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2])
  })

  it('示例 3: [3,3], target=6 → [0,1]', () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1])
  })

  it('返回顺序无关紧要，可以用包含性断q言', () => {
    const result = twoSum([1, 5, 7], 12)
    expect(result).toContain(1)
    expect(result).toContain(2)
  })

  it('当没有解时返回空数组', () => {
    expect(twoSum([1, 2, 3], 10)).toEqual([])
  })
})
