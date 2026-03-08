/**
 * api.js
 * Axios instance for Redmine API. Base URL /redmine (Vite proxy).
 * Interceptor adds X-Redmine-API-Key from SettingsService.
 */

import axios from 'axios'

const api = axios.create({
  baseURL: '/redmine',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const apiKey = getApiKey()
  if (apiKey) {
    config.headers['X-Redmine-API-Key'] = apiKey
  }
  return config
})

function getApiKey() {
  try {
    return localStorage.getItem('redmine_api_key') || ''
  } catch {
    return ''
  }
}

export default api
