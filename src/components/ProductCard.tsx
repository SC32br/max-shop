import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { useToast } from '@/context/ToastContext'
import { getProductImagePath } from '@/config/catalog'
import type { CatalogProduct } from '@/config/catalog'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: CatalogProduct
  onQuickView?: (product: CatalogProduct) => void
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const navigate = useNavigate()
  const { add } = useCart()
  const { has, toggle } = useFavorites()
  const toast = useToast()
  const fav = has(product.id)
  const imgSrc = product.imageIds[0] ? getProductImagePath(product.imageIds[0]) : null
  const price = product.priceFrom != null ? product.priceFrom : null

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (price != null) {
      add(product.id, product.name, price)
      toast.show('Добавлено в корзину', { label: 'Оформить', onClick: () => navigate('/checkout') })
    }
  }

  return (
    <article className={styles.card}>
      <div
        className={styles.imageWrap}
        onClick={() => onQuickView?.(product)}
        onKeyDown={(e) => e.key === 'Enter' && onQuickView?.(product)}
        role="button"
        tabIndex={0}
        title="Быстрый просмотр"
      >
        {imgSrc ? (
          <img src={imgSrc} alt="" className={styles.image} loading="lazy" />
        ) : (
          <div className={styles.imagePlaceholder} />
        )}
      </div>
      <div className={styles.body}>
        <Link to={`/catalog/${product.id}`} className={styles.name}>
          {product.name}
        </Link>
        {price != null && (
          <p className={styles.price}>от {price.toLocaleString('ru-RU')} ₽</p>
        )}
        {product.priceFrom == null && (
          <p className={styles.noPrice}>Оставить заявку</p>
        )}
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.favBtn}
          onClick={(e) => { e.preventDefault(); toggle(product.id) }}
          title={fav ? 'Убрать из избранного' : 'В избранное'}
          aria-label={fav ? 'Убрать из избранного' : 'В избранное'}
        >
          {fav ? '♥' : '♡'}
        </button>
        {price != null && (
          <button type="button" className={styles.addBtn} onClick={handleAddToCart}>
            В корзину
          </button>
        )}
        {product.priceFrom == null && (
          <Link to="/chekklimat" className={styles.addBtn}>
            Подробнее
          </Link>
        )}
      </div>
    </article>
  )
}
