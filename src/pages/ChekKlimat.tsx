import { useRef, useEffect, useState } from 'react'
import { getBotUrl } from '@/config/platform'
import styles from './ChekKlimat.module.css'

export function ChekKlimat() {
  const escortUrl = getBotUrl('escort')
  const section1 = useRef<HTMLElement>(null)
  const section2 = useRef<HTMLElement>(null)
  const section3 = useRef<HTMLElement>(null)
  const [v1, setV1] = useState(false)
  const [v2, setV2] = useState(false)
  const [v3, setV3] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.target === section1.current) setV1(e.isIntersecting)
          if (e.target === section2.current) setV2(e.isIntersecting)
          if (e.target === section3.current) setV3(e.isIntersecting)
        })
      },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.2 }
    )
    if (section1.current) obs.observe(section1.current)
    if (section2.current) obs.observe(section2.current)
    if (section3.current) obs.observe(section3.current)
    return () => obs.disconnect()
  }, [])

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>ЧекКлимат</h1>
      <p className={styles.lead}>
        Конвертер данных Эскорт в удобный формат для отчётности и проверок.
      </p>

      <section ref={section1} className={`${styles.block} ${v1 ? styles.visible : ''}`}>
        <h2 className={styles.blockTitle}>Проблема</h2>
        <p className={styles.blockText}>
          Данные с логгеров приходят в сыром виде. Нужна удобная документация для контролирующих органов и внутреннего учёта.
        </p>
      </section>

      <section ref={section2} className={`${styles.block} ${v2 ? styles.visible : ''}`}>
        <h2 className={styles.blockTitle}>Процесс</h2>
        <p className={styles.blockText}>
          Загрузите файл в бота — получите готовый отчёт или документ в нужном формате. Без ручной обработки таблиц.
        </p>
      </section>

      <section ref={section3} className={`${styles.block} ${v3 ? styles.visible : ''}`}>
        <h2 className={styles.blockTitle}>Результат</h2>
        <p className={styles.blockText}>
          Экономия времени, прозрачная документация по температуре и условиям хранения. Всё под контролем.
        </p>
      </section>

      <a href={escortUrl} target="_blank" rel="noopener noreferrer" className={styles.cta}>
        В бот
      </a>
    </main>
  )
}
