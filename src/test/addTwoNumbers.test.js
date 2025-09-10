// tests/addTwoNumbers.test.js
import { describe, it, expect } from 'vitest'
import { ListNode, addTwoNumbers } from '../code/JS/addTwoNumbers.js'

// 辅助函数：数组 -> 链表
function buildList(arr) {
  let dummy = new ListNode(0)
  let curr = dummy
  for (let num of arr) {
    curr.next = new ListNode(num)
    curr = curr.next
  }
  return dummy.next
}

// 辅助函数：链表 -> 数组
function listToArray(list) {
  let arr = []
  while (list) {
    arr.push(list.val)
    list = list.next
  }
  return arr
}

describe('addTwoNumbers', () => {
  it('示例 1: [2,4,3] + [5,6,4] = [7,0,8]', () => {
    const l1 = buildList([2, 4, 3])
    const l2 = buildList([5, 6, 4])
    const result = addTwoNumbers(l1, l2)
    expect(listToArray(result)).toEqual([7, 0, 8])
  })

  it('示例 2: [0] + [0] = [0]', () => {
    const l1 = buildList([0])
    const l2 = buildList([0])
    const result = addTwoNumbers(l1, l2)
    expect(listToArray(result)).toEqual([0])
  })

  it('示例 3: [9,9,9,9,9,9,9] + [9,9,9,9] = [8,9,9,9,0,0,0,1]', () => {
    const l1 = buildList([9, 9, 9, 9, 9, 9, 9])
    const l2 = buildList([9, 9, 9, 9])
    const result = addTwoNumbers(l1, l2)
    expect(listToArray(result)).toEqual([8, 9, 9, 9, 0, 0, 0, 1])
  })
})
