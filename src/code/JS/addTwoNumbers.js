// src/code/addTwoNumbers.js
export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}
// 2️⃣
export function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0)
  let curr = dummy
  let carry = 0

  while (l1 !== null || l2 !== null || carry !== 0) {
    const x = l1 ? l1.val : 0
    const y = l2 ? l2.val : 0
    const sum = x + y + carry

    carry = Math.floor(sum / 10)
    curr.next = new ListNode(sum % 10)
    curr = curr.next

    if (l1) l1 = l1.next
    if (l2) l2 = l2.next
  }

  return dummy.next
}
