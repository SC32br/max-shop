import { useState, useMemo, useEffect } from 'react'
import { CATALOG, ALL_TAGS } from '@/config/catalog'
import type { CatalogProduct } from '@/config/catalog'
import { ProductCard } from '@/components/ProductCard'
import { QuickViewSheet } from '@/components/QuickViewSheet'
import { ProductCardSkeleton } from '@/components/Skeleton'
import styles from './Catalog.module.css'

const DEBOUNCE_MS = 300

function filterCatalog(products: CatalogProduct[], query: string, selectedTags: Set<string>): CatalogProduct[] {
  const q = query.trim().toLowerCase()
  return products.filter((p) => {
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
    const matchTags = selectedTags.size === 0 || p.tags.some((t) => selectedTags.has(t))
    return matchQuery && matchTags
  })
}

export function Catalog() {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), DEBOUNCE_MS)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    setLoading(true)
    const id = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(id)
  }, [])

  const filtered = useMemo(
    () => filterCatalog(CATALOG, debouncedQuery, selectedTags),
    [debouncedQuery, selectedTags]
  )

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => {
      const next = new Set(prev)
      if (next.has(tag)) next.delete(tag)
      else next.add(tag)
      return next
    })
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Каталог</h1>

      <div className={styles.searchWrap}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Поиск по названию и тегам..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Поиск"
        />
      </div>

      <div className={styles.tagsWrap}>
        {ALL_TAGS.slice(0, 14).map((tag) => (
          <button
            key={tag}
            type="button"
            className={`${styles.tag} ${selectedTags.has(tag) ? styles.tagActive : ''}`}
            onClick={() => toggleTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className={styles.empty}>Ничего не найдено. Измените запрос или теги.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      {quickViewProduct && (
        <QuickViewSheet
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </main>
  )
}
