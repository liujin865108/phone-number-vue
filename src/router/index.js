// src/router/index.js 完整代码（复制即用）
import Vue from 'vue'
import Router from 'vue-router'


Vue.use(Router)

// 路由守卫
const router = new Router({
  routes: [
    {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomePage.vue'),
    meta: { title: '全平台订单清洗工具' } // 自定义title
    },
    {
      path: '*',
      redirect: '/'
    }
  ]
})

// 登录验证
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title;
  }
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('token')
    if (!token) {
      next('/login')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router