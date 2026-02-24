import { Link } from 'react-router-dom'
import styles from './CheckoutSuccess.module.css'

export function CheckoutSuccess() {
  return (
    <main className={styles.main}>
      <div className={styles.icon}>✓</div>
      <h1 className={styles.title}>Спасибо за заказ!</h1>
      <p className={styles.text}>
        Ваши данные отправлены менеджеру. Он скоро с вами свяжется.
      </p>
      <Link to="/catalog" className={styles.btn}>
        В каталог
      </Link>
    </main>
  )
}
