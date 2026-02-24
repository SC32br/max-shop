import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type ColorScheme = 'light' | 'dark'

const STORAGE_KEY = 'neurosync-theme'

interface ThemeContextValue {
  colorScheme: ColorScheme
  setColorScheme: (v: ColorScheme) => void
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readStored(): ColorScheme {
  if (typeof window === 'undefined') return 'light'
  const s = localStorage.getItem(STORAGE_KEY)
  if (s === 'dark' || s === 'light') return s
  return 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [colorScheme, setColorSchemeState] = useState<ColorScheme>(readStored)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, colorScheme)
    document.documentElement.setAttribute('data-theme', colorScheme)
  }, [colorScheme])

  const setColorScheme = (v: ColorScheme) => setColorSchemeState(v)
  const toggle = () => setColorSchemeState((prev) => (prev === 'light' ? 'dark' : 'light'))

  return (
    <ThemeContext.Provider value={{ colorScheme, setColorScheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
