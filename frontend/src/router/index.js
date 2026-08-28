import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../services/auth.js'

// 评分工具整体挂载在 /art 前缀下（nginx 转发），路由使用相对根路径
const routes = [
  { path: '/', component: () => import('../views/HomeView.vue'), meta: { auth: true } },
  { path: '/admin', component: () => import('../views/AdminView.vue'), meta: { auth: true, admin: true } },
  { path: '/upload', component: () => import('../views/UploadView.vue'), meta: { auth: true, admin: true } },
  { path: '/change-password', component: () => import('../views/ChangePasswordView.vue'), meta: { auth: true } },
  { path: '/login', component: () => import('../views/LoginView.vue'), meta: { guest: true } },
  { path: '/register', component: () => import('../views/RegisterView.vue'), meta: { guest: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHistory('/art/'), routes })
router.beforeEach((to) => {
  if (to.meta.auth && !auth.user) return '/login'
  if (to.meta.admin && auth.user?.role !== 'admin') return '/'
  if (to.meta.guest && auth.user) return auth.user.role === 'admin' ? '/admin' : '/'
})

export default router
