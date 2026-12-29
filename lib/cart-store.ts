import { getProduct } from '@/data/products'
import type { CartLine, Product, Size } from '@/types'

// F-02: nguồn duy nhất cho giỏ hàng — store ngoài React + localStorage.
const STORAGE_KEY = 'gola-cart-v1'
const EMPTY: CartLine[] = []

let lines: CartLine[] = EMPTY
let loaded = false
const listeners = new Set<() => void>()

function read(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return EMPTY
    return parsed.filter(
      (l): l is CartLine =>
        typeof l === 'object' && l !== null && typeof l.slug === 'string' && !!getProduct(l.slug),
    )
  } catch {
    return EMPTY
  }
}

function ensureLoaded() {
  if (!loaded && typeof window !== 'undefined') {
    lines = read()
    loaded = true
  }
}

function commit(next: CartLine[]) {
  lines = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Bộ nhớ đầy / chế độ riêng tư: vẫn giữ state trong phiên
  }
  listeners.forEach((l) => l())
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        lines = read()
        listener()
      }
    }
    window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', onStorage)
    }
  },
  getSnapshot(): CartLine[] {
    ensureLoaded()
    return lines
  },
  getServerSnapshot(): CartLine[] {
    return EMPTY
  },
  add(line: CartLine) {
    ensureLoaded()
    const i = lines.findIndex((l) => l.slug === line.slug && l.size === line.size && l.color === line.color)
    if (i >= 0) {
      commit(lines.map((l, idx) => (idx === i ? { ...l, quantity: Math.min(l.quantity + line.quantity, 99) } : l)))
    } else {
      commit([...lines, line])
    }
  },
  setQuantity(index: number, quantity: number) {
    if (quantity < 1) return cartStore.remove(index)
    commit(lines.map((l, i) => (i === index ? { ...l, quantity: Math.min(quantity, 99) } : l)))
  },
  setSize(index: number, size: Size) {
    const target = lines[index]
    if (!target) return
    const dup = lines.findIndex((l, i) => i !== index && l.slug === target.slug && l.color === target.color && l.size === size)
    if (dup >= 0) {
      // Gộp dòng trùng size
      commit(
        lines
          .map((l, i) => (i === dup ? { ...l, quantity: Math.min(l.quantity + target.quantity, 99) } : l))
          .filter((_, i) => i !== index),
      )
    } else {
      commit(lines.map((l, i) => (i === index ? { ...l, size } : l)))
    }
  },
  remove(index: number) {
    commit(lines.filter((_, i) => i !== index))
  },
  clear() {
    commit(EMPTY)
  },
}

export interface CartLineDetail extends CartLine {
  product: Product
  lineTotal: number
}

/** Tính tiền — chỉ một nơi duy nhất. */
export function summarizeCart(cart: CartLine[]) {
  const details: CartLineDetail[] = []
  for (const line of cart) {
    const product = getProduct(line.slug)
    if (product) details.push({ ...line, product, lineTotal: product.price * line.quantity })
  }
  const subtotal = details.reduce((s, l) => s + l.lineTotal, 0)
  const count = details.reduce((s, l) => s + l.quantity, 0)
  return { details, subtotal, count }
}
