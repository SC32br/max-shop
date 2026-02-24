/**
 * Catalog config: categories and products for the shop.
 * Image keys refer to files in public/images/products/ (e.g. "product-eskort-thble-2234.png").
 */

export const CATEGORY_IDS = {
  logger: 'logger',
  arnavi: 'arnavi',
  thermoprinterSi: 'thermoprinter-si',
  thermoprinterSiVer: 'thermoprinter-si-ver',
  chekklimat: 'chekklimat',
  subscription: 'subscription',
} as const

export type CategoryId = (typeof CATEGORY_IDS)[keyof typeof CATEGORY_IDS]

export interface CatalogProduct {
  id: string
  name: string
  /** Price from (lowest variant) in RUB; undefined for no-price items like ChekKlimat */
  priceFrom?: number
  categoryId: CategoryId
  /** Keys for files in public/images/products/ */
  imageIds: string[]
  /** Rutube embed URL (e.g. https://rutube.ru/video/embed/...) */
  videoUrl?: string
  tags: string[]
  /** Optional short description */
  description?: string
}

export const CATEGORIES: { id: CategoryId; name: string }[] = [
  { id: CATEGORY_IDS.logger, name: 'Логгер температуры Эскорт TH-BLE' },
  { id: CATEGORY_IDS.arnavi, name: 'Термописец ARNAVI BTS v.5' },
  { id: CATEGORY_IDS.thermoprinterSi, name: 'Термописец СИ' },
  { id: CATEGORY_IDS.thermoprinterSiVer, name: 'Термописец СИ поверенный' },
  { id: CATEGORY_IDS.chekklimat, name: 'ЧекКлимат' },
  { id: CATEGORY_IDS.subscription, name: 'Абонентское обслуживание' },
]

export const CATALOG: CatalogProduct[] = [
  {
    id: 'logger-thble',
    name: 'Логгер температуры Эскорт TH-BLE',
    priceFrom: 7500,
    categoryId: CATEGORY_IDS.logger,
    imageIds: ['product-logger-thble-connect.gif', 'product-eskort-thble-2234.png', 'product-eskort-thble-2231.png', 'product-metrologiya-verification.jpg', 'product-eskort-with-verification.jpg'],
    videoUrl: undefined,
    tags: ['логгер', 'эскорт', 'th-ble', 'датчик', 'поверка', 'температура'],
    description: 'Датчик без поверки 7 500 ₽; поверка 2 500 ₽; с поверкой 10 000 ₽.',
  },
  {
    id: 'arnavi',
    name: 'Термописец (Термочек) ARNAVI BTS v.5',
    priceFrom: 11500,
    categoryId: CATEGORY_IDS.arnavi,
    imageIds: ['product-arnavi-thermoprinter-main.png', 'product-thermocheck-sample.png', 'product-kit-1-sensor.png', 'product-kit-2-sensors.png', 'product-kit-1-sensor-printer.png'],
    videoUrl: 'https://rutube.ru/video/embed/570283471933912da8a93194ac8d30c0/',
    tags: ['термописец', 'арнави', 'принтер', 'датчик', 'комплект'],
    description: 'Комплекты от 11 500 ₽ (модуль + 1 датчик) до 21 000 ₽ (модуль + 2 датчика + принтер). Абонентское 600 ₽/мес.',
  },
  {
    id: 'thermoprinter-si',
    name: 'Термописец СИ (Эскорт TH-BLE)',
    priceFrom: 14500,
    categoryId: CATEGORY_IDS.thermoprinterSi,
    imageIds: ['product-thermoprinter-si-main.png', 'product-kit-si-1-sensor.png', 'product-kit-si-2-sensors.png', 'product-kit-si-printer.png'],
    videoUrl: 'https://rutube.ru/video/embed/d809805bc4af577428d483c99104e97d/',
    tags: ['термописец', 'СИ', 'поверка', 'реезр', 'принтер', 'датчик'],
    description: 'Комплекты с поверкой от 14 500 ₽ до 27 000 ₽.',
  },
  {
    id: 'thermoprinter-si-ver',
    name: 'Термописец СИ поверенный',
    priceFrom: 17000,
    categoryId: CATEGORY_IDS.thermoprinterSiVer,
    imageIds: ['product-thermoprinter-si-main.png', 'product-kit-si-1-sensor.png', 'product-kit-si-2-sensors.png', 'product-kit-si-printer.png'],
    videoUrl: 'https://rutube.ru/video/embed/d809805bc4af577428d483c99104e97d/',
    tags: ['термописец', 'СИ', 'с поверкой', 'поверенный', 'принтер'],
    description: 'Комплекты от 17 000 ₽ до 32 000 ₽. Абонентское 600 ₽/мес.',
  },
  {
    id: 'chekklimat',
    name: 'ЧекКлимат',
    priceFrom: undefined,
    categoryId: CATEGORY_IDS.chekklimat,
    imageIds: [],
    tags: ['чекклимат', 'конвертер', 'эскорт', 'документация'],
    description: 'Конвертер Эскорт — оставьте заявку или перейдите в бот.',
  },
  {
    id: 'subscription',
    name: 'Абонентское обслуживание',
    priceFrom: 600,
    categoryId: CATEGORY_IDS.subscription,
    imageIds: [],
    tags: ['абонентское', '600', 'месяц', 'SIM', 'сервер'],
    description: '600 ₽/мес. SIM, сервер и поддержка.',
  },
]

/** All unique tag strings for search/filter chips */
export const ALL_TAGS: string[] = Array.from(
  new Set(CATALOG.flatMap((p) => p.tags))
).sort()

/** Get product by id */
export function getProductById(id: string): CatalogProduct | undefined {
  return CATALOG.find((p) => p.id === id)
}

/** Resolve image path for a key (file in public/images/products/) */
export function getProductImagePath(imageKey: string): string {
  return `${import.meta.env.BASE_URL}images/products/${imageKey}`
}
