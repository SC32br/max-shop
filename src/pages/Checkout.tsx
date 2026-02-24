import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { useUserName } from '@/hooks/useUserName'
import styles from './Checkout.module.css'

const API_ORDER_URL = '/api/send-order'

export function Checkout() {
  const navigate = useNavigate()
  const { items, clear } = useCart()
  const userNameFromPlatform = useUserName()
  const [phone, setPhone] = useState('+7')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const total = items.reduce((s, i) => s + i.price * i.qty, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!consent) {
      setError('Необходимо согласие на обработку персональных данных.')
      return
    }
    const phoneTrim = phone.replace(/\s/g, '')
    if (!phoneTrim || phoneTrim.length < 11) {
      setError('Укажите корректный телефон.')
      return
    }
    setSubmitting(true)
    try {
      const cart = items.map((i) => ({ name: i.name, price: i.price, qty: i.qty }))
      const user = {
        first_name: name.trim() || userNameFromPlatform || 'Гость',
        last_name: '',
        username: '',
      }
      const res = await fetch(API_ORDER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phoneTrim, address: address.trim(), cart, user }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data?.error || 'Ошибка отправки заказа.')
        setSubmitting(false)
        return
      }
      clear()
      navigate('/checkout/success')
    } catch {
      setError('Ошибка сети. Попробуйте позже.')
    }
    setSubmitting(false)
  }

  if (items.length === 0 && !submitting) {
    return (
      <main className={styles.main}>
        <h1 className={styles.title}>Оформление заказа</h1>
        <p className={styles.empty}>Корзина пуста.</p>
        <Link to="/cart">В корзину</Link>
      </main>
    )
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Оформление заказа</h1>
      <p className={styles.total}>Итого: {total.toLocaleString('ru-RU')} ₽</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Телефон *
          <input
            type="tel"
            className={styles.input}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 900 123 45 67"
            required
          />
        </label>
        <label className={styles.label}>
          Имя {!userNameFromPlatform && '(если не из профиля)'}
          <input
            type="text"
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={userNameFromPlatform || 'Ваше имя'}
          />
        </label>
        <label className={styles.label}>
          Адрес / комментарий
          <input
            type="text"
            className={styles.input}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Необязательно"
          />
        </label>
        <label className={styles.checkbox}>
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            Я даю согласие на{' '}
            <Link to="/privacy" className={styles.privacyLink}>
              обработку персональных данных
            </Link>{' '}
            (152-ФЗ).
          </span>
        </label>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.submit} disabled={submitting}>
          {submitting ? 'Отправка…' : 'Отправить заявку'}
        </button>
      </form>

      <Link to="/cart" className={styles.backLink}>
        ← В корзину
      </Link>
    </main>
  )
}
