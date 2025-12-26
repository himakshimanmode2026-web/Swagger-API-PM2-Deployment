export interface User {
  id: string
  email: string
  name: string
}

export const AUTH_STORAGE_KEY = "auth_user"

export function login(email: string, password: string): User | null {
  // Simple validation for demo purposes
  if (email && password.length >= 6) {
    const user: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name: email.split("@")[0],
    }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    return user
  }
  return null
}

export function signup(name: string, email: string, password: string): User | null {
  // Simple validation for demo purposes
  if (name && email && password.length >= 6) {
    const user: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name,
    }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    return user
  }
  return null
}

export function logout(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem(AUTH_STORAGE_KEY)
  return stored ? JSON.parse(stored) : null
}
