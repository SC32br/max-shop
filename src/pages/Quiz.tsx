import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { QUIZ_QUESTIONS, getQuizResult } from '@/config/quiz'
import { getProductById, type CatalogProduct } from '@/config/catalog'
import styles from './Quiz.module.css'

type Step = 'welcome' | number | 'result'

export function Quiz() {
  const [step, setStep] = useState<Step>('welcome')
  const [scores, setScores] = useState<Record<string, number>>({})
  const { add } = useCart()

  const currentQuestionIndex = typeof step === 'number' ? step : null
  const currentQuestion = currentQuestionIndex !== null ? QUIZ_QUESTIONS[currentQuestionIndex] : null

  const handleAnswer = (optionScores: Record<string, number>) => {
    setScores((prev) => {
      const next = { ...prev }
      for (const [id, value] of Object.entries(optionScores)) {
        next[id] = (next[id] ?? 0) + value
      }
      return next
    })
    if (currentQuestionIndex === QUIZ_QUESTIONS.length - 1) {
      setStep('result')
    } else {
      setStep((currentQuestionIndex ?? 0) + 1)
    }
  }

  const resultIds = step === 'result' ? getQuizResult(scores) : []
  const resultProducts = resultIds.map((id) => getProductById(id)).filter((x): x is CatalogProduct => x != null)

  if (step === 'welcome') {
    return (
      <main className={styles.main}>
        <h1 className={styles.title}>Подбери решение</h1>
        <p className={styles.intro}>
          Ответьте на 5 коротких вопросов — подберём подходящий вариант.
        </p>
        <button type="button" className={styles.primaryBtn} onClick={() => setStep(0)}>
          Начать
        </button>
        <Link to="/" className={styles.link}>
          На главную
        </Link>
      </main>
    )
  }

  if (step === 'result') {
    return (
      <main className={styles.main}>
        <h1 className={styles.title}>Рекомендуем</h1>
        <p className={styles.resultIntro}>
          По вашим ответам подойдут:
        </p>
        <ul className={styles.resultList}>
          {resultProducts.map((p) => (
            <li key={p.id} className={styles.resultItem}>
              <Link to={`/catalog/${p.id}`} className={styles.resultName}>
                {p.name}
              </Link>
              {p.priceFrom != null && (
                <span className={styles.resultPrice}>от {p.priceFrom.toLocaleString('ru-RU')} ₽</span>
              )}
              <div className={styles.resultActions}>
                <Link to={`/catalog/${p.id}`} className={styles.detailBtn}>
                  Подробнее
                </Link>
                {p.priceFrom != null && (
                  <button
                    type="button"
                    className={styles.cartBtn}
                    onClick={() => add(p.id, p.name, p.priceFrom!)}
                  >
                    В корзину
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
        {resultProducts.length === 0 && (
          <p className={styles.noResult}>Попробуйте пройти квиз ещё раз или посмотрите каталог.</p>
        )}
        <Link to="/catalog" className={styles.primaryBtn}>
          В каталог
        </Link>
        <Link to="/" className={styles.link}>
          На главную
        </Link>
      </main>
    )
  }

  if (!currentQuestion) return null

  return (
    <main className={styles.main}>
      <p className={styles.progress}>
        Вопрос {(currentQuestionIndex ?? 0) + 1} из {QUIZ_QUESTIONS.length}
      </p>
      <h2 className={styles.questionTitle}>{currentQuestion.title}</h2>
      <ul className={styles.options}>
        {currentQuestion.options.map((opt) => (
          <li key={opt.id}>
            <button
              type="button"
              className={styles.optionBtn}
              onClick={() => handleAnswer(opt.scores)}
            >
              {opt.label}
            </button>
          </li>
        ))}
      </ul>
      {(currentQuestionIndex ?? 0) > 0 && (
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => setStep((currentQuestionIndex ?? 0) - 1)}
        >
          Назад
        </button>
      )}
    </main>
  )
}
