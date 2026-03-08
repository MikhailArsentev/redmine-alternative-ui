import LoginPage from '../pages/LoginPage.vue'

export default [
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
    meta: { public: true },
  },
]
