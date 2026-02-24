import { Link } from 'react-router-dom'
import { getBotUrl } from '@/config/platform'
import { PHONE_TEL, PHONE_DISPLAY } from '@/config/constants'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import styles from './Footer.module.css'

export function Footer() {
  const { count: cartCount } = useCart()
  const { count: favCount } = useFavorites()
  const escortUrl = getBotUrl('escort')
  const geliosUrl = getBotUrl('gelios')

  return (
    <footer className={styles.footer} aria-label="Подвал и мобильная навигация">
      <div className={styles.infoRow}>
        <a href={PHONE_TEL} className={styles.phone}>{PHONE_DISPLAY}</a>
        <Link to="/privacy" className={styles.link}>Политика</Link>
      </div>
      <div className={styles.infoRow}>
        <a href={escortUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>Эскорт</a>
        <a href={geliosUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>Гелиос</a>
      </div>

      <nav className={styles.mobileNav} aria-label="Нижняя навигация">
        <Link to="/" className={styles.navItem}>
          <span className={styles.navIcon}>Home</span>
          <span className={styles.navText}>Главная</span>
        </Link>
        <Link to="/catalog" className={styles.navItem}>
          <span className={styles.navIcon}>Cat</span>
          <span className={styles.navText}>Каталог</span>
        </Link>
        <Link to="/favorites" className={styles.navItem}>
          <span className={styles.navIcon}>Fav</span>
          <span className={styles.navText}>Избран.</span>
          {favCount > 0 && <span className={styles.badge}>{favCount}</span>}
        </Link>
        <Link to="/cart" className={styles.navItem}>
          <span className={styles.navIcon}>Cart</span>
          <span className={styles.navText}>Корзина</span>
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </Link>
      </nav>
    </footer>
  )
}
