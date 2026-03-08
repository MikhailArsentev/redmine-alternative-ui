import ProjectListPage from '../pages/ProjectListPage.vue'
import ProjectDetailPage from '../pages/ProjectDetailPage.vue'

export default [
  { path: '/projects', name: 'ProjectList', component: ProjectListPage },
  { path: '/projects/:id', name: 'ProjectDetail', component: ProjectDetailPage, props: true },
]
