/**
 * Platform detection and bot/contact config for Telegram vs MAX.
 */

export type Platform = 'telegram' | 'max' | 'browser'

export interface BotsConfig {
  escort: string   // ЧекКлимат / Конвертер Эскорт
  gelios: string   // Конвертер Гелиос
}

export interface AppConfig {
  platform: Platform
  phone: string
  bots: BotsConfig
}

const PHONE = '+7 900 692 9990'

const botsTelegram: BotsConfig = {
  escort: 'https://t.me/csv_to_pdf_bot',
  gelios: 'https://t.me/converter_Gelios_bot',
}

const botsMax: BotsConfig = {
  escort: 'id3257002100_bot',
  gelios: 'id3257002100_1_bot',
}

function detectPlatform(): Platform {
  if (typeof window === 'undefined') return 'browser'
  const tg = (window as unknown as { Telegram?: { WebApp?: unknown } }).Telegram?.WebApp
  if (tg) return 'telegram'
  // MAX: check URL or user agent / init data when MAX Bridge is available
  const u = window.location.href || ''
  if (u.includes('max.') || u.includes('mcp-kv') || (window as unknown as { __MAX__?: boolean }).__MAX__) {
    return 'max'
  }
  return 'browser'
}

export function getConfig(): AppConfig {
  const platform = detectPlatform()
  return {
    platform,
    phone: PHONE,
    bots: platform === 'max' ? botsMax : botsTelegram,
  }
}

export function getBotUrl(botKey: keyof BotsConfig, config?: AppConfig): string {
  const c = config ?? getConfig()
  const id = c.bots[botKey]
  if (c.platform === 'telegram') return id
  if (c.platform === 'max') {
    return `https://max.ru/im?sel=${encodeURIComponent(id)}`
  }
  return id.startsWith('http') ? id : `https://t.me/${id}`
}
