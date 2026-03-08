/**
 * ProjectService.js
 * GET /projects.json, GET /projects/:id.json
 */

import api from '@/api.js'

/**
 * @param {{ limit?: number, offset?: number }} params
 */
export async function fetchProjects(params = {}) {
  const { data } = await api.get('/projects.json', { params })
  return data
}

/**
 * @param {number|string} id
 */
export async function fetchProject(id) {
  const { data } = await api.get(`/projects/${id}.json`)
  return data.project
}
