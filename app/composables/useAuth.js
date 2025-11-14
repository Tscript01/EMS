import { useState } from '#app'

export const useAuth = () => {
  const user = useState('user', () => null)

  const fetchUser = async () => {
    try {
      const res = await $fetch('/api/auth/me', { credentials: 'include' })
      user.value = res.user
    } catch {
      user.value = null
    }
  }

  const logout = async () => {
    await $fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    user.value = null
  }

  return { user, fetchUser, logout }
}
