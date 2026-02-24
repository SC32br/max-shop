export interface QuizOption {
  id: string
  label: string
  scores: Record<string, number>
}

export interface QuizQuestion {
  id: string
  title: string
  options: QuizOption[]
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'scope',
    title: 'Где будете использовать?',
    options: [
      { id: 'pharma', label: 'Аптека / фармацевтика', scores: { 'thermoprinter-si': 2, 'thermoprinter-si-ver': 2, 'logger-thble': 1 } },
      { id: 'retail', label: 'Магазин / общепит', scores: { 'arnavi': 2, 'logger-thble': 1 } },
      { id: 'warehouse', label: 'Склад / логистика', scores: { 'logger-thble': 2, 'arnavi': 1 } },
      { id: 'other', label: 'Другое', scores: { 'logger-thble': 1, 'arnavi': 1 } },
    ],
  },
  {
    id: 'docs',
    title: 'Нужна официальная документация (поверка, реестр СИ)?',
    options: [
      { id: 'yes', label: 'Да', scores: { 'thermoprinter-si': 2, 'thermoprinter-si-ver': 2, 'logger-thble': 1 } },
      { id: 'no', label: 'Нет', scores: { 'arnavi': 2, 'logger-thble': 1 } },
    ],
  },
  {
    id: 'print',
    title: 'Нужна печать чеков на месте?',
    options: [
      { id: 'yes', label: 'Да', scores: { 'arnavi': 2, 'thermoprinter-si': 1, 'thermoprinter-si-ver': 1 } },
      { id: 'no', label: 'Нет', scores: { 'logger-thble': 1, 'arnavi': 1 } },
    ],
  },
  {
    id: 'temp',
    title: 'Какой диапазон температур?',
    options: [
      { id: 'wide', label: 'Широкий (-40…+50 °C)', scores: { 'logger-thble': 2, 'thermoprinter-si': 1, 'thermoprinter-si-ver': 1 } },
      { id: 'normal', label: 'Холодильник, комната', scores: { 'arnavi': 2, 'logger-thble': 1 } },
    ],
  },
  {
    id: 'have_logger',
    title: 'Уже есть логгеры?',
    options: [
      { id: 'yes', label: 'Да, докупить или поверку', scores: { 'logger-thble': 2, 'thermoprinter-si-ver': 1 } },
      { id: 'no', label: 'Нет', scores: { 'arnavi': 1, 'thermoprinter-si': 1, 'logger-thble': 1 } },
    ],
  },
]

export const QUIZ_PRODUCT_IDS = ['logger-thble', 'arnavi', 'thermoprinter-si', 'thermoprinter-si-ver'] as const

export function getQuizResult(productScores: Record<string, number>): string[] {
  const ids = ['logger-thble', 'arnavi', 'thermoprinter-si', 'thermoprinter-si-ver']
  const sorted = ids
    .filter((id) => (productScores[id] ?? 0) > 0)
    .sort((a, b) => (productScores[b] ?? 0) - (productScores[a] ?? 0))
  return sorted.slice(0, 2)
}
