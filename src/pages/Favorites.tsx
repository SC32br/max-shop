import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { getProductById, getProductImagePath, type CatalogProduct } from '@/config/catalog'
import { useToast } from '@/context/ToastContext'
import styles from './Favorites.module.css'

export function Favorites() {
  const navigate = useNavigate()
  const { ids, toggle, count } = useFavorites()
  const { add } = useCart()
  const toast = useToast()
  const productIds = Array.from(ids)
  const products = productIds.map((id) => getProductById(id)).filter((x): x is CatalogProduct => x != null)

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Избранное</h1>
      {count === 0 ? (
        <>
          <p className={styles.empty}>Здесь пока ничего нет.</p>
          <Link to="/catalog" className={styles.link}>
            В каталог
          </Link>
        </>
      ) : (
        <ul className={styles.list}>
          {products.map((p) => {
            const price = p.priceFrom ?? null
            const imgSrc = p.imageIds[0] ? getProductImagePath(p.imageIds[0]) : null
            return (
              <li key={p.id} className={styles.item}>
                <Link to={`/catalog/${p.id}`} className={styles.imageWrap}>
                  {imgSrc ? (
                    <img src={imgSrc} alt="" className={styles.image} />
                  ) : (
                    <div className={styles.placeholder} />
                  )}
                </Link>
                <div className={styles.body}>
                  <Link to={`/catalog/${p.id}`} className={styles.name}>
                    {p.name}
                  </Link>
                  {price != null && (
                    <span className={styles.price}>от {price.toLocaleString('ru-RU')} ₽</span>
                  )}
                  <div className={styles.actions}>
                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => toggle(p.id)}
                    >
                      Убрать из избранного
                    </button>
                    {price != null && (
                      <button
                        type="button"
                        className={styles.cartBtn}
                        onClick={() => {
                          add(p.id, p.name, price)
                          toast.show('Добавлено в корзину', { label: 'Оформить', onClick: () => navigate('/checkout') })
                        }}
                      >
                        В корзину
                      </button>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
