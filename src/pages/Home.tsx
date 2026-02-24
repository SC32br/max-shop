import { Link } from 'react-router-dom'
import { useUserName } from '@/hooks/useUserName'
import { useInView } from '@/hooks/useInView'
import { CATALOG, CATEGORY_IDS } from '@/config/catalog'
import styles from './Home.module.css'

export function Home() {
  const userName = useUserName()
  const { ref: heroRef, inView: heroInView } = useInView({ rootMargin: '0px', threshold: 0.2 })
  const greeting = userName ? `Привет, ${userName}!` : 'Добро пожаловать!'

  const loggerProduct = CATALOG.find((p) => p.categoryId === CATEGORY_IDS.logger)
  const chekklimatProduct = CATALOG.find((p) => p.categoryId === CATEGORY_IDS.chekklimat)
  const otherCategories = CATALOG.filter(
    (p) => p.id !== loggerProduct?.id && p.id !== chekklimatProduct?.id
  )

  return (
    <main className={styles.main}>
      <div className={styles.hero} ref={heroRef}>
        <h1
          className={`${styles.title} ${heroInView ? styles.titleVisible : ''}`}
          style={{ animation: 'none' }}
        >
          НейроСинк
        </h1>
        <p className={`${styles.subtitle} ${heroInView ? styles.subtitleVisible : ''}`}>
          Климат под контролем. Факт — в чеке.
        </p>
        <p className={`${styles.greeting} ${heroInView ? styles.greetingVisible : ''}`}>
          {greeting}
        </p>
      </div>

      <section className={styles.bento}>
        <Link
          to={loggerProduct ? `/catalog/${loggerProduct.id}` : '/catalog'}
          className={`${styles.bentoCard} ${styles.bentoCardLarge}`}
        >
          <span className={styles.bentoLabel}>Логгер TH-BLE</span>
          <span className={styles.bentoDesc}>Датчики и поверка</span>
        </Link>
        <Link to="/chekklimat" className={`${styles.bentoCard} ${styles.bentoCardWide}`}>
          <span className={styles.bentoLabel}>ЧекКлимат</span>
          <span className={styles.bentoDesc}>Конвертер Эскорт</span>
        </Link>
        {otherCategories.slice(0, 4).map((p) => (
          <Link
            key={p.id}
            to={`/catalog/${p.id}`}
            className={styles.bentoCard}
          >
            <span className={styles.bentoLabel}>{p.name}</span>
            {p.priceFrom != null && (
              <span className={styles.bentoPrice}>от {p.priceFrom.toLocaleString('ru-RU')} ₽</span>
            )}
          </Link>
        ))}
      </section>

      <nav className={styles.actions}>
        <Link to="/quiz" className={styles.primaryBtn}>
          Подбери решение
        </Link>
        <Link to="/catalog" className={styles.secondaryBtn}>
          Каталог
        </Link>
      </nav>
    </main>
  )
}
