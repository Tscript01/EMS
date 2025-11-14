// /middleware/auth.js
import { jwtDecode } from 'jwt-decode'

export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie('auth_token')

  if (!token.value) {
    if (to.path !== '/') return navigateTo('/')
    return
  }

  try {
    const decoded = jwtDecode(token.value)
    const currentTime = Date.now() / 1000

    if (decoded.exp && decoded.exp < currentTime) {
      console.warn('Token expired')
      token.value = null
      if (to.path !== '/') return navigateTo('/')
      return
    }

    if (to.path === '/') {
      return navigateTo('/mindasboard')
    }

  } catch (err) {
    console.error('Invalid token:', err)
    token.value = null
    if (to.path !== '/') return navigateTo('/')
  }
})
