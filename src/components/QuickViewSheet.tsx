import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { useToast } from '@/context/ToastContext'
import { getProductImagePath } from '@/config/catalog'
import type { CatalogProduct } from '@/config/catalog'
import styles from './QuickViewSheet.module.css'

interface QuickViewSheetProps {
  product: CatalogProduct | null
  onClose: () => void
}

export function QuickViewSheet({ product, onClose }: QuickViewSheetProps) {
  const navigate = useNavigate()
  const { add } = useCart()
  const { has, toggle } = useFavorites()
  const toast = useToast()

  if (!product) return null

  const fav = has(product.id)
  const imgSrc = product.imageIds[0] ? getProductImagePath(product.imageIds[0]) : null
  const price = product.priceFrom != null ? product.priceFrom : null

  const handleAddToCart = () => {
    if (price != null) {
      add(product.id, product.name, price)
      toast.show('Добавлено в корзину', { label: 'Оформить', onClick: () => { onClose(); navigate('/checkout') } })
    }
    onClose()
  }

  return (
    <>
      <div className={styles.overlay} onClick={onClose} aria-hidden="true" />
      <div className={styles.sheet} role="dialog" aria-modal="true" aria-label="Быстрый просмотр">
        <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        <div className={styles.content}>
          {imgSrc ? <img src={imgSrc} alt="" className={styles.image} /> : null}
          <h3 className={styles.name}>{product.name}</h3>
          {price != null ? <p className={styles.price}>от {price.toLocaleString('ru-RU')} ₽</p> : null}
          <div className={styles.actions}>
            <button type="button" className={styles.favBtn} onClick={() => toggle(product.id)} aria-label={fav ? 'Убрать из избранного' : 'В избранное'}>
              {fav ? '♥' : '♡'} Избранное
            </button>
            {price != null ? <button type="button" className={styles.primaryBtn} onClick={handleAddToCart}>В корзину</button> : null}
            <Link to={`/catalog/${product.id}`} className={styles.linkBtn} onClick={onClose}>Подробнее</Link>
          </div>
        </div>
      </div>
    </>
  )
}
