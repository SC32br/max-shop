import { PHONE_DISPLAY, PHONE_TEL } from '@/config/constants'
import styles from './Privacy.module.css'

export function Privacy() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Политика конфиденциальности</h1>
      <p className={styles.updated}>Дата размещения: 2025 г.</p>
      <section className={styles.section}>
        <h2 className={styles.h2}>1. Общие положения</h2>
        <p>
          Настоящая политика определяет порядок обработки персональных данных пользователей
          мини-приложения НейроСинк (далее — сервис) в соответствии с Федеральным законом
          от 27.07.2006 № 152-ФЗ «О персональных данных».
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.h2}>2. Какие данные мы обрабатываем</h2>
        <p>
          При оформлении заказа мы получаем: номер телефона, имя (при указании), адрес доставки
          или комментарий. Данные передаются только для связи по заказу и не передаются третьим
          лицам в маркетинговых целях.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.h2}>3. Согласие на обработку</h2>
        <p>
          Отправляя заявку, вы даёте согласие на обработку указанных персональных данных в целях
          исполнения заказа и связи с вами. Согласие может быть отозвано путём обращения
          по контактам, указанным ниже.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.h2}>4. Контакты</h2>
        <p>
          По вопросам обработки персональных данных: <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
        </p>
      </section>
    </main>
  )
}
