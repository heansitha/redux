'use client'


import { makeStore } from "../lib/store"
import { AppHistoryState } from "next/dist/client/components/router-reducer/router-reducer-types"
import { useRef } from "react"
import { Provider } from "react-redux"



export default function StoreProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const storeRef = useRef<AppHistoryState>(undefined)

  if (!storeRef.current) {
    // Create the store instance the first time this renders
    storeRef.current = makeStore()
  }

  return <Provider store={storeRef.current}>{children}</Provider>
}
