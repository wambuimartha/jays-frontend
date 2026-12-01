import { useAuthStore } from '@/stores/auth'

export async function setupRouterGuards(router) {
  router.beforeEach(async (to, from, next) => {
    const authStore = useAuthStore()

    // Initialize auth if token is present
    if (authStore.token && !authStore.initialized) {
      await authStore.fetchMe()
    }

    const isAuthenticated = authStore.isAuthenticated
    const user = authStore.user

    // If page is for unauthenticated guests only (login)
    if (to.meta.guestOnly && isAuthenticated) {
      if (user.role === 'staff') {
        return next('/admin')
      }
      if (user.role === 'host') {
        if (user.access_level === 'applicant') {
          return next('/host/application/status')
        }
        return next('/host')
      }
      return next('/')
    }

    // If route requires auth
    if (to.meta.requiresAuth) {
      if (!isAuthenticated) {
        return next({
          path: '/login',
          query: { redirect: to.fullPath },
        })
      }

      // Check role
      if (to.meta.role && user.role !== to.meta.role) {
        if (user.role === 'staff') return next('/admin')
        if (user.role === 'host') return next('/host')
        return next('/')
      }

      // Check host access level
      if (user.role === 'host') {
        if (to.meta.requiresApproved && !['approved', 'active'].includes(user.access_level)) {
          return next('/host/application/status')
        }
        if (to.meta.requiresActive && (user.access_level !== 'active' || user.status !== 'active')) {
          return next('/host/agreements')
        }
      }
    }

    next()
  })
}
