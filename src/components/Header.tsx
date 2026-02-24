import { Link } from 'react-router-dom'
import { useTheme } from '@/context/ThemeContext'
import styles from './Header.module.css'
import logoUrl from '../../logo.png'

export function Header() {
  const { colorScheme, toggle } = useTheme()

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoWrap}>
        <img
          src={logoUrl}
          alt="НейроСинк"
          className={styles.logo}
        />
      </Link>
      <nav className={styles.nav} aria-label="Основные действия">
        <Link to="/catalog" className={styles.navLink}>
          Каталог
        </Link>
        <button
          type="button"
          className={styles.themeToggle}
          onClick={toggle}
          title={colorScheme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
          aria-label="Переключить тему"
        >
          {colorScheme === 'light' ? 'Dark' : 'Light'}
        </button>
      </nav>
    </header>
  )
}
