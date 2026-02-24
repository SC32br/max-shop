import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export interface CartItem {
  id: string
  name: string
  price: number
  qty: number
}

interface CartContextValue {
  items: CartItem[]
  count: number
  add: (id: string, name: string, price: number, qty?: number) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items])

  const add = (id: string, name: string, price: number, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === id)
      if (i >= 0) {
        const next = [...prev]
        next[i].qty += qty
        return next
      }
      return [...prev, { id, name, price, qty }]
    })
  }

  const remove = (id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id))
  }

  const setQty = (id: string, qty: number) => {
    if (qty < 1) {
      remove(id)
      return
    }
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === id)
      if (i < 0) return prev
      const next = [...prev]
      next[i].qty = qty
      return next
    })
  }

  const clear = () => setItems([])

  const value = useMemo(
    () => ({ items, count, add, remove, setQty, clear }),
    [items, count]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
