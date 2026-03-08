import IssueListPage from '../pages/IssueListPage.vue'
import IssueDetailPage from '../pages/IssueDetailPage.vue'
import IssueKanbanPage from '../pages/IssueKanbanPage.vue'

export default [
  { path: '/issues', name: 'IssueList', component: IssueListPage },
  { path: '/issues/kanban', name: 'IssueKanban', component: IssueKanbanPage },
  { path: '/issues/:id', name: 'IssueDetail', component: IssueDetailPage, props: true },
]
