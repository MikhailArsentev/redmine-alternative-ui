/**
 * IssueService.js
 * CRUD for issues + lookups: statuses, trackers, priorities.
 */

import api from '@/api.js'

let statusesCache = null
let trackersCache = null
let prioritiesCache = null

export async function fetchStatuses() {
  if (statusesCache) return statusesCache
  const { data } = await api.get('/issue_statuses.json')
  statusesCache = data.issue_statuses || []
  return statusesCache
}

export async function fetchTrackers() {
  if (trackersCache) return trackersCache
  const { data } = await api.get('/trackers.json')
  trackersCache = data.trackers || []
  return trackersCache
}

export async function fetchPriorities() {
  if (prioritiesCache) return prioritiesCache
  const { data } = await api.get('/enumerations/issue_priorities.json')
  prioritiesCache = data.issue_priorities || []
  return prioritiesCache
}

/**
 * Список задач из всех проектов. Серверная пагинация и сортировка.
 * @param {{
 *   offset?: number
 *   limit?: number
 *   status_id?: string
 *   tracker_id?: string
 *   assigned_to_id?: string
 *   project_id?: string
 *   sort?: string  // например: id:desc, updated_on:desc, subject:asc
 * }} params
 */
export async function fetchIssues(params = {}) {
  const { data } = await api.get('/issues.json', { params })
  return data
}

/**
 * @param {number|string} id
 * @param {{ include?: string }} opts
 */
export async function fetchIssue(id, opts = {}) {
  const include = ['journals', 'attachments'].join(',')
  const { data } = await api.get(`/issues/${id}.json`, {
    params: { include: opts.include ?? include },
  })
  return data.issue
}

/**
 * @param {object} payload - { issue: { project_id, subject, description?, status_id?, tracker_id?, priority_id?, assigned_to_id? } }
 */
export async function createIssue(payload) {
  const { data } = await api.post('/issues.json', payload)
  return data.issue
}

/**
 * @param {number|string} id
 * @param {object} payload - { issue: { subject?, description?, status_id?, ... } }
 */
export async function updateIssue(id, payload) {
  const { data } = await api.put(`/issues/${id}.json`, payload)
  return data.issue
}

/**
 * @param {number|string} id
 */
export async function deleteIssue(id) {
  await api.delete(`/issues/${id}.json`)
}
