import { useAuth } from '@/composables/useAuth'
export default defineNuxtRouteMiddleware((to, from) => {
  const { authState } = useAuth()

  // If not authenticated, redirect to home
  if (!authState.value.isAuthenticated) {
    return navigateTo('/')
  }
})