import { useState } from "react"

export const useCounter = (initialValue: number = 10) => {

  const [counter, setCounter] = useState(initialValue)
  const handleAdd = () => {
    setCounter(counter + 1)
  }
  const handleSubtract = () => {
    if (counter <= 0) return
    setCounter(prev => prev - 1)
  }
  const handleReset = () => {
    setCounter(10)
  }
  return {
    counter,
    handleAdd,
    handleSubtract,
    handleReset
  }
}
