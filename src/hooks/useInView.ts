import { useState, useEffect, useRef, type RefObject } from 'react'

export function useInView(options?: { rootMargin?: string; threshold?: number }): {
  ref: RefObject<HTMLDivElement>;
  inView: boolean;
} {
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin: options?.rootMargin ?? '0px', threshold: options?.threshold ?? 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [options?.rootMargin, options?.threshold])

  return { ref, inView }
}
