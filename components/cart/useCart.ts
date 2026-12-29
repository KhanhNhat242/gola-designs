'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { cartStore, summarizeCart } from '@/lib/cart-store'

/** F-02: đọc giỏ hàng (localStorage) — an toàn khi SSR. */
export function useCart() {
  const lines = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot)
  const summary = useMemo(() => summarizeCart(lines), [lines])
  return { lines, ...summary, actions: cartStore }
}
