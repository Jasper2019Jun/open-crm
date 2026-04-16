import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/store/modules/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layout/index.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页', icon: 'HomeOutlined' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const whiteList = ['/login']

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const token = userStore.token

  if (token) {
    if (to.path === '/login') {
      next('/')
    } else {
      if (!userStore.userInfo.id) {
        try {
          await userStore.getUserInfo()
          const accessRoutes = generateRoutes(userStore.userInfo.menus)
          accessRoutes.forEach(route => {
            router.addRoute('Layout', route)
          })
          next({ ...to, replace: true })
        } catch (error) {
          await userStore.logout()
          next('/login')
        }
      } else {
        next()
      }
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next('/login')
    }
  }
})

function generateRoutes(menus) {
  const routes = []
  const componentMap = {
    'dashboard/index': () => import('@/views/dashboard/index.vue'),
    'customer/list': () => import('@/views/customer/list.vue'),
    'customer/follow': () => import('@/views/customer/follow.vue'),
    'sales/opportunity': () => import('@/views/sales/opportunity.vue'),
    'sales/contract': () => import('@/views/sales/contract.vue'),
    'system/user': () => import('@/views/system/user.vue'),
    'system/role': () => import('@/views/system/role.vue'),
    'system/menu': () => import('@/views/system/menu.vue')
  }

  menus.forEach(menu => {
    if (menu.children && menu.children.length > 0) {
      menu.children.forEach(child => {
        if (child.menuType === 'menu' && child.component) {
          const route = {
            path: child.path.replace('/', ''),
            name: child.menuName,
            component: componentMap[child.component] || (() => import('@/views/empty/index.vue')),
            meta: { 
              title: child.menuName, 
              icon: child.icon,
              parentId: menu.id
            }
          }
          routes.push(route)
        }
      })
    } else if (menu.menuType === 'menu' && menu.component) {
      const route = {
        path: menu.path.replace('/', ''),
        name: menu.menuName,
        component: componentMap[menu.component] || (() => import('@/views/empty/index.vue')),
        meta: { 
          title: menu.menuName, 
          icon: menu.icon
        }
      }
      routes.push(route)
    }
  })

  return routes
}

export default router
