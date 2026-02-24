import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export function NotFound() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Страница не найдена</h1>
      <p className={styles.text}>Такой страницы нет. Проверьте адрес или перейдите на главную.</p>
      <Link to="/" className={styles.link}>
        На главную
      </Link>
    </main>
  )
}
