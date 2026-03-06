"use client"

import  {decrement, increment}  from "@/lib/features/todos/counterSlice"
import { useAppDispatch, useAppSelector } from "@/lib/features/todos/hook"





export default function TextCard() {
  // Get global state
  const count = useAppSelector((state) => state.counter.value)

  // dispatch action
  const dispatch = useAppDispatch()

  return (
    <section>
      <p>Text-Card: {count}</p>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </section>
  )
}
