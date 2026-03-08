/**
 * AppService.js
 * Global utilities: error handling, notifications, Redmine domain.
 */

const STORAGE_KEY_DOMAIN = 'redmine_domain'

/**
 * Домен Redmine из localStorage (настройки). Использовать везде, где нужен базовый URL Redmine.
 * @returns {string} URL без завершающего слэша, например https://red.gis.gov.ru
 */
export function getRedmineDomain() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DOMAIN) || ''
    return raw.trim().replace(/\/+$/, '')
  } catch {
    return ''
  }
}

/**
 * Собирает абсолютный URL для Redmine (картинки, вложения и т.п.)
 * @param {string} path - путь вида /attachments/123/download
 * @returns {string}
 */
export function resolveRedmineUrl(path) {
  const domain = getRedmineDomain()
  if (!domain) return path
  const p = (path || '').trim()
  if (p.startsWith('http://') || p.startsWith('https://')) return p
  const slash = p.startsWith('/') ? '' : '/'
  return `${domain}${slash}${p}`
}

/**
 * В HTML-строке заменяет у всех <img> относительные src на абсолютные через getRedmineDomain().
 * @param {string} html
 * @returns {string}
 */
export function rewriteDescriptionImages(html) {
  if (!html || typeof html !== 'string') return html
  const domain = getRedmineDomain()
  if (!domain) return html
  return html.replace(/<img([^>]*)\s+src=["']([^"']+)["']/gi, (match, attrs, src) => {
    const absoluteSrc = (src.startsWith('http://') || src.startsWith('https://')) ? src : resolveRedmineUrl(src)
    return `<img${attrs} src="${absoluteSrc}"`
  })
}

/**
 * Normalize API error for display
 * @param {unknown} err - Error from axios or other
 * @returns {{ message: string, status?: number }}
 */
export function normalizeApiError(err) {
  if (err?.response) {
    const status = err.response.status
    const data = err.response.data
    let message = data?.error_description || data?.errors?.[0] || data?.message || err.message || `Ошибка ${status}`
    if (Array.isArray(data?.errors)) {
      message = data.errors.join(', ')
    }
    return { message: String(message), status }
  }
  return { message: err?.message || 'Неизвестная ошибка' }
}

/**
 * Check if settings (domain + api key) are configured
 * @returns {boolean}
 */
export function isConfigured() {
  try {
    const domain = localStorage.getItem(STORAGE_KEY_DOMAIN)
    const apiKey = localStorage.getItem('redmine_api_key')
    return Boolean(domain && apiKey)
  } catch {
    return false
  }
}
