/**
 * Downloads media files from reference shop to public/images/ and public/images/products/.
 * Run from MAX_APP: node scripts/download-media.js
 * Requires Node 18+ (fetch) or install node-fetch.
 */

import https from 'node:https'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const BASE = 'https://web.tk646.ru/wp-content/uploads'

const ENTRIES = [
  { url: `${BASE}/2025/07/gftg0wdufx1r0_9xrxonq_d28ae17e662d4e358d5b34cfa7411caf.jpg`, out: 'public/images/background-main.jpg' },
  { url: `${BASE}/2025/06/logotip-sk-2020-scaled.png`, out: 'public/images/logo-old-shop.png' },
  { url: `${BASE}/2025/07/th-ble_podklyuchenie_k_datchiku.gif`, out: 'public/images/products/product-logger-thble-connect.gif' },
  { url: `${BASE}/2025/07/eskort-th-ble_2234.png`, out: 'public/images/products/product-eskort-thble-2234.png' },
  { url: `${BASE}/2025/07/eskort-th-ble_2231.png`, out: 'public/images/products/product-eskort-thble-2231.png' },
  { url: `${BASE}/2025/06/metrologiya-3.jpg`, out: 'public/images/products/product-metrologiya-verification.jpg' },
  { url: `${BASE}/2025/07/eskortrst.jpg`, out: 'public/images/products/product-eskort-with-verification.jpg' },
  { url: `${BASE}/2025/07/sfg_2295-kopiya.png`, out: 'public/images/products/product-arnavi-thermoprinter-main.png' },
  { url: `${BASE}/2025/07/chek.png`, out: 'public/images/products/product-thermocheck-sample.png' },
  { url: `${BASE}/2025/07/sfg_2261-kopiya.png`, out: 'public/images/products/product-kit-1-sensor.png' },
  { url: `${BASE}/2025/07/sfg_2287-kopiya.png`, out: 'public/images/products/product-kit-2-sensors.png' },
  { url: `${BASE}/2025/07/sfg_2276-kopiya.png`, out: 'public/images/products/product-kit-1-sensor-printer.png' },
  { url: `${BASE}/2025/07/sfg_2327-kopiya.png`, out: 'public/images/products/product-thermoprinter-si-main.png' },
  { url: `${BASE}/2025/07/sfg_2310-kopiya.png`, out: 'public/images/products/product-kit-si-1-sensor.png' },
  { url: `${BASE}/2025/07/sfg_2323-kopiya.png`, out: 'public/images/products/product-kit-si-2-sensors.png' },
  { url: `${BASE}/2025/08/sfg_2314-kopiya-e1754298100956.png`, out: 'public/images/products/product-kit-si-printer.png' },
]

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        const loc = res.headers.location
        if (loc) return get(loc).then(resolve).catch(reject)
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`))
        return
      }
      const chunks = []
      res.on('data', (c) => chunks.push(c))
      res.on('end', () => resolve(Buffer.concat(chunks)))
      res.on('error', reject)
    }).on('error', reject)
  })
}

async function main() {
  for (const { url, out } of ENTRIES) {
    const filePath = path.join(ROOT, out)
    fs.mkdirSync(path.dirname(filePath), { recursive: true })
    try {
      const buf = await get(url)
      fs.writeFileSync(filePath, buf)
      console.log('OK', out)
    } catch (e) {
      console.error('FAIL', out, e.message)
    }
  }
}

main()
