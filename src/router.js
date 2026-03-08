/**
 * router.js
 * Central router: imports routes from modules and defines global routes.
 */

import { createRouter, createWebHistory } from 'vue-router'
import { isConfigured } from '@/AppService.js'
import NotFoundPage from '@/pages/NotFoundPage.vue'
import settingsRoutes from '@/modules/Settings/routes/index.js'
import authRoutes from '@/modules/Auth/routes/index.js'
import issueRoutes from '@/modules/Issue/routes/index.js'
import projectRoutes from '@/modules/Project/routes/index.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'Home', redirect: { name: 'IssueList' } },
    ...settingsRoutes,
    ...authRoutes,
    ...issueRoutes,
    ...projectRoutes,
    { path: '/:pathMatch(.*)', name: 'NotFound', component: NotFoundPage },
  ],
})

router.beforeEach((to, _from, next) => {
  if (to.meta.public) return next()
  if (!isConfigured()) {
    return next({ name: 'Settings' })
  }
  next()
})

export default router
