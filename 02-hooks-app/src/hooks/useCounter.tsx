import { useState } from "react"

export function useCounter(initialValue: number = 1) {
  const [counter, setCounter] = useState(initialValue)

  function increment() {
    setCounter(counter + 1)
  }

  function decrement() {
    if (counter <= 1) return;
    setCounter(counter - 1)
  }

  return {
    counter,
    increment,
    decrement,
  }
}
