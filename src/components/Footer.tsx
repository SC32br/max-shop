import { Link } from 'react-router-dom'
import { getBotUrl } from '@/config/platform'
import { PHONE_TEL, PHONE_DISPLAY } from '@/config/constants'
import styles from './Footer.module.css'

export function Footer() {
  const escortUrl = getBotUrl('escort')
  const geliosUrl = getBotUrl('gelios')

  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <a href={PHONE_TEL} className={styles.phone}>
          {PHONE_DISPLAY}
        </a>
      </div>
      <div className={styles.row}>
        <a href={escortUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          ЧекКлимат (Конвертер Эскорт)
        </a>
        <a href={geliosUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          Конвертер Гелиос
        </a>
      </div>
      <div className={styles.row}>
        <Link to="/privacy" className={styles.link}>
          Политика конфиденциальности
        </Link>
      </div>
    </footer>
  )
}
