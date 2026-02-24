import { useState, useEffect } from 'react'

export function useUserName(): string | null {
  const [name, setName] = useState<string | null>(null)

  useEffect(() => {
    const w = window as Window & { Telegram?: { WebApp?: { initData?: string } } }
    const tg = w.Telegram?.WebApp
    if (!tg?.initData) return
    const urlParams = new URLSearchParams(tg.initData)
    const userStr = urlParams.get('user')
    if (!userStr) return
    try {
      const user = JSON.parse(userStr) as { first_name?: string }
      if (user?.first_name) setName(user.first_name)
    } catch {
      // ignore
    }
  }, [])

  return name
}
