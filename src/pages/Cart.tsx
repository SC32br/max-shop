import { Link } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import styles from './Cart.module.css'

export function Cart() {
  const { items, count, setQty, remove } = useCart()
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Корзина</h1>
      {count === 0 ? (
        <>
          <p className={styles.empty}>Корзина пуста.</p>
          <Link to="/catalog" className={styles.link}>
            В каталог
          </Link>
        </>
      ) : (
        <>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={styles.itemPrice}>
                    {item.price.toLocaleString('ru-RU')} ₽ × {item.qty} = {(item.price * item.qty).toLocaleString('ru-RU')} ₽
                  </span>
                </div>
                <div className={styles.itemActions}>
                  <div className={styles.qtyWrap}>
                    <button type="button" className={styles.qtyBtn} onClick={() => setQty(item.id, item.qty - 1)} aria-label="Уменьшить">
                      −
                    </button>
                    <span className={styles.qty}>{item.qty}</span>
                    <button type="button" className={styles.qtyBtn} onClick={() => setQty(item.id, item.qty + 1)} aria-label="Увеличить">
                      +
                    </button>
                  </div>
                  <button type="button" className={styles.removeBtn} onClick={() => remove(item.id)} aria-label="Удалить">
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p className={styles.total}>Итого: {total.toLocaleString('ru-RU')} ₽</p>
          <div className={styles.buttons}>
            <Link to="/catalog" className={styles.secondaryBtn}>
              Продолжить покупки
            </Link>
            <Link to="/checkout" className={styles.primaryBtn}>
              Оформить заказ
            </Link>
          </div>
        </>
      )}
    </main>
  )
}
