import { Link } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { useTheme } from '@/context/ThemeContext'
import { getBotUrl } from '@/config/platform'
import { PHONE_TEL, PHONE_DISPLAY } from '@/config/constants'
import styles from './Header.module.css'

export function Header() {
  const { count: cartCount } = useCart()
  const { count: favCount } = useFavorites()
  const { colorScheme, toggle } = useTheme()

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoWrap}>
        <img
          src={`${import.meta.env.BASE_URL}images/logo-old-shop.png`}
          alt="НейроСинк"
          className={styles.logo}
        />
      </Link>
      <nav className={styles.nav}>
        <a href={PHONE_TEL} className={styles.phone}>
          {PHONE_DISPLAY}
        </a>
        <Link to="/catalog" className={styles.navLink}>
          Каталог
        </Link>
        <Link to="/favorites" className={styles.iconBtn} title="Избранное">
          <span className={styles.iconLabel}>Избр.</span>
          {favCount > 0 && <span className={styles.badge}>{favCount}</span>}
        </Link>
        <Link to="/cart" className={styles.iconBtn} title="Корзина">
          <span className={styles.iconLabel}>Корз.</span>
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </Link>
        <button
          type="button"
          className={styles.themeToggle}
          onClick={toggle}
          title={colorScheme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
          aria-label="Переключить тему"
        >
          {colorScheme === 'light' ? 'Тёмн.' : 'Светл.'}
        </button>
      </nav>
    </header>
  )
}

export function HeaderBotLink() {
  const escortUrl = getBotUrl('escort')
  return (
    <a href={escortUrl} target="_blank" rel="noopener noreferrer" className={styles.botLink}>
      Написать в бот
    </a>
  )
}
