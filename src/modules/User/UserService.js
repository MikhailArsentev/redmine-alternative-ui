/**
 * UserService.js
 * Доступ к /users.json отключён — запросы к списку пользователей не выполняются.
 * GET /users/:id.json и отображение имени исполнителя в карточке оставлены (данные приходят в объекте issue).
 */

/**
 * Список пользователей не запрашивается (нет доступа к /users.json).
 * @returns {{ users: [] }}
 */
export async function fetchUsers() {
  return { users: [] }
}

/**
 * Данные по одному пользователю не запрашиваются (нет доступа к /users/:id.json).
 * @param {number|string} _id
 * @returns {Promise<null>}
 */
export async function fetchUser(_id) {
  return null
}
