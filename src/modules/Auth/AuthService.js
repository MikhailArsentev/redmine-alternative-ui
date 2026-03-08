/**
 * AuthService.js
 * Verify API key via Redmine GET /users/current.json
 */

import api from '@/api.js'

/**
 * Fetch current user (validates API key)
 * @returns {Promise<{ user: object }>}
 */
export async function getCurrentUser() {
  const { data } = await api.get('/users/current.json')
  return data
}
