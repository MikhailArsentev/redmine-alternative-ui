/**
 * SettingsService.js
 * Storage for Redmine domain and API key in localStorage.
 */

const STORAGE_KEY_DOMAIN = 'redmine_domain'
const STORAGE_KEY_API_KEY = 'redmine_api_key'

export function getDomain() {
  try {
    return localStorage.getItem(STORAGE_KEY_DOMAIN) || ''
  } catch {
    return ''
  }
}

export function setDomain(value) {
  try {
    localStorage.setItem(STORAGE_KEY_DOMAIN, String(value || '').trim())
  } catch {
    //
  }
}

export function getApiKey() {
  try {
    return localStorage.getItem(STORAGE_KEY_API_KEY) || ''
  } catch {
    return ''
  }
}

export function setApiKey(value) {
  try {
    localStorage.setItem(STORAGE_KEY_API_KEY, String(value || ''))
  } catch {
    //
  }
}

export function clearSettings() {
  try {
    localStorage.removeItem(STORAGE_KEY_DOMAIN)
    localStorage.removeItem(STORAGE_KEY_API_KEY)
  } catch {
    //
  }
}
