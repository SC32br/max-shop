import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

const STORAGE_KEY = 'neurosync-favorites'

interface FavoritesContextValue {
  ids: Set<string>
  count: number
  toggle: (id: string) => void
  has: (id: string) => boolean
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

function loadStored(): Set<string> {
  if (typeof window === 'undefined') return new Set()
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (!s) return new Set()
    const arr = JSON.parse(s) as string[]
    return new Set(Array.isArray(arr) ? arr : [])
  } catch {
    return new Set()
  }
}

function save(ids: Set<string>) {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]))
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<Set<string>>(loadStored)

  useEffect(() => save(ids), [ids])

  const toggle = (id: string) => {
    setIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const has = (id: string) => ids.has(id)
  const count = ids.size
  const value = useMemo(() => ({ ids, count, toggle, has }), [ids, count])

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
